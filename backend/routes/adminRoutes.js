const express = require("express");
const crypto = require("crypto");
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
const { rateLimit } = require("express-rate-limit");
const { Admin, AdminSession, AdminAudit } = require("../models/admin");
const User = require("../models/user");

const router = express.Router();
const COOKIE = "lts_admin_session";
const TTL = 8 * 60 * 60 * 1000;
const dummyHash = "$2b$12$OzMgoPYeR30b5X8G/4j1nejDRqQa6ZbtfoqUrH2Xr5F5zbz3pkuUG";
const cookieOptions = () => ({
  httpOnly: true, secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "strict", path: "/api/admin",
});
const digest = token => crypto.createHash("sha256").update(token).digest("hex");
const isToken = token => typeof token === "string" && /^[a-f0-9]{64}$/.test(token);
const safeAdmin = admin => ({ id: admin._id, fullName: admin.fullName, email: admin.email });
const customerFields = "_id fullName email mobileNumber accountStatus isEmailVerified createdAt";
const unauthorized = res => res.status(401).json({ success: false, message: "Admin authentication required." });
const invalid = (res, message) => res.status(400).json({ success: false, message });

router.use((req, res, next) => {
  res.set("Cache-Control", "no-store");
  // Require the configured browser origin on every state-changing request.
  if (!["GET", "HEAD", "OPTIONS"].includes(req.method)) {
    const origin = process.env.FRONTEND_URL || "http://localhost:5173";
    if (req.get("origin") !== origin) {
      return res.status(403).json({ success: false, message: "Request origin is not allowed." });
    }
    if (!req.is("application/json")) return invalid(res, "JSON request required.");
  }
  next();
});

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, limit: 5,
  standardHeaders: "draft-7", legacyHeaders: false,
  message: { success: false, message: "Too many login attempts. Try again later." },
});
const accountLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, limit: 5,
  standardHeaders: "draft-7", legacyHeaders: false,
  keyGenerator: req => "admin:" + (typeof req.body?.email === "string" ? digest(req.body.email.trim().toLowerCase()) : "invalid"),
  message: { success: false, message: "Too many login attempts. Try again later." },
});
const adminLimiter = rateLimit({
  windowMs: 60 * 1000, limit: 120,
  standardHeaders: "draft-7", legacyHeaders: false,
  keyGenerator: req => String(req.admin._id),
  message: { success: false, message: "Too many requests. Please try again." },
});

async function requireAdmin(req, res, next) {
  try {
    const token = req.cookies?.[COOKIE];
    if (!isToken(token)) return unauthorized(res);
    const session = await AdminSession.findOne({ digest: digest(token), expiresAt: { $gt: new Date() } });
    if (!session) return unauthorized(res);
    const admin = await Admin.findOne({ _id: session.admin, active: true });
    if (!admin) return unauthorized(res);
    req.admin = admin;
    req.adminSession = session;
    next();
  } catch (error) { next(error); }
}

router.post("/login", loginLimiter, accountLimiter, async (req, res, next) => {
  try {
    const { email, password } = req.body || {};
    if (typeof email !== "string" || email.length > 254 || typeof password !== "string" ||
        !password || Buffer.byteLength(password, "utf8") > 72) return invalid(res, "Enter a valid email and password.");
    const admin = await Admin.findOne({ email: email.trim().toLowerCase() }).select("+passwordHash");
    const matches = await bcrypt.compare(password, admin?.passwordHash || dummyHash);
    if (!admin || !admin.active || !matches) {
      return res.status(401).json({ success: false, message: "Invalid admin email or password." });
    }
    const previous = req.cookies?.[COOKIE];
    if (isToken(previous)) await AdminSession.deleteOne({ digest: digest(previous) });
    const token = crypto.randomBytes(32).toString("hex");
    await AdminSession.create({ admin: admin._id, digest: digest(token), expiresAt: new Date(Date.now() + TTL) });
    res.cookie(COOKIE, token, { ...cookieOptions(), maxAge: TTL });
    res.json({ success: true, admin: safeAdmin(admin) });
  } catch (error) { next(error); }
});

router.post("/logout", async (req, res, next) => {
  try {
    const token = req.cookies?.[COOKIE];
    if (isToken(token)) await AdminSession.deleteOne({ digest: digest(token) });
    res.clearCookie(COOKIE, cookieOptions());
    res.json({ success: true });
  } catch (error) { next(error); }
});

router.use(requireAdmin, adminLimiter);
router.get("/me", (req, res) => res.json({ success: true, admin: safeAdmin(req.admin) }));

router.get("/dashboard", async (req, res, next) => {
  try {
    const monthStart = new Date();
    monthStart.setUTCDate(1);
    monthStart.setUTCHours(0, 0, 0, 0);
    const [total, active, inactive, newThisMonth, recent, trend] = await Promise.all([
      User.countDocuments(), User.countDocuments({ accountStatus: "active" }),
      User.countDocuments({ accountStatus: "inactive" }), User.countDocuments({ createdAt: { $gte: monthStart } }),
      User.find().select(customerFields).sort({ createdAt: -1, _id: -1 }).limit(6).lean(),
      User.aggregate([
        { $match: { createdAt: { $gte: new Date(Date.UTC(monthStart.getUTCFullYear(), monthStart.getUTCMonth() - 5, 1)) } } },
        { $group: { _id: { $dateToString: { format: "%Y-%m", date: "$createdAt" } }, count: { $sum: 1 } } },
        { $sort: { _id: 1 } },
      ]),
    ]);
    const months = Array.from({ length: 6 }, (_, i) => {
      const key = new Date(Date.UTC(monthStart.getUTCFullYear(), monthStart.getUTCMonth() - 5 + i, 1)).toISOString().slice(0, 7);
      return { month: key, count: trend.find(item => item._id === key)?.count || 0 };
    });
    res.json({ success: true, stats: { total, active, inactive, newThisMonth }, recent, months });
  } catch (error) { next(error); }
});

router.get("/customers", async (req, res, next) => {
  try {
    const { search = "", status = "all", page = "1" } = req.query;
    if (typeof search !== "string" || search.length > 100 || !["all", "active", "inactive"].includes(status) ||
        typeof page !== "string" || !/^\d{1,5}$/.test(page) || Number(page) < 1) return invalid(res, "Invalid filters.");
    const query = {};
    if (status !== "all") query.accountStatus = status;
    if (search.trim()) {
      const escaped = search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      query.$or = ["fullName", "email", "mobileNumber"].map(field => ({ [field]: { $regex: escaped, $options: "i" } }));
      if (/^[a-f0-9]{24}$/i.test(search.trim())) query.$or.push({ _id: search.trim() });
    }
    const total = await User.countDocuments(query);
    const pageSize = 15;
    const pages = Math.max(1, Math.ceil(total / pageSize));
    const currentPage = Math.min(Number(page), pages);
    const customers = await User.find(query).select(customerFields).sort({ createdAt: -1, _id: -1 })
      .skip((currentPage - 1) * pageSize).limit(pageSize).lean();
    res.json({ success: true, customers, total, page: currentPage, pages });
  } catch (error) { next(error); }
});

router.patch("/customers/:id/status", async (req, res, next) => {
  if (!/^[a-f0-9]{24}$/i.test(req.params.id) || !["active", "inactive"].includes(req.body?.status)) {
    return invalid(res, "Invalid customer or account status.");
  }
  const session = await mongoose.startSession();
  try {
    const status = req.body.status;
    let customer;
    // The status change and its audit record either both commit or both roll back.
    await session.withTransaction(async () => {
      customer = await User.findById(req.params.id).select(customerFields).session(session);
      if (!customer || customer.accountStatus === status) return;
      customer = await User.findOneAndUpdate({ _id: customer._id, accountStatus: customer.accountStatus },
        { $set: { accountStatus: status, sessionsInvalidBefore: new Date() }, $inc: { sessionVersion: 1 } },
        { returnDocument: "after", session, runValidators: true }).select(customerFields);
      if (!customer) throw new Error("Concurrent account update");
      await AdminAudit.create([{ admin: req.admin._id, customer: customer._id, action: status === "active" ? "customer.activated" : "customer.deactivated" }], { session });
    });
    if (!customer) return res.status(404).json({ success: false, message: "Customer not found." });
    res.json({ success: true, customer });
  } catch (error) { next(error); } finally { await session.endSession(); }
});

router.get("/activity", async (req, res, next) => {
  try {
    const logs = await AdminAudit.find().select("admin customer action createdAt").sort({ createdAt: -1 }).limit(50)
      .populate("admin", "fullName").lean();
    res.json({ success: true, logs });
  } catch (error) { next(error); }
});

module.exports = router;
