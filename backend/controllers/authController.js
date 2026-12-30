
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const User = require("../models/user");
const TokenRevocation = require("../models/tokenRevocation");
const PasswordResetToken = require("../models/passwordResetToken");
const {
  EmailDeliveryUnavailableError,
  sendPasswordResetEmail,
  verifyEmailDelivery,
} = require("../services/emailService");
const {
  AUTH_COOKIE_NAME,
  getAuthCookieOptions,
  getJwtAudience,
  getJwtIssuer,
  getPasswordResetFrontendUrl,
} = require("../config/auth");
const { getTokenDigest } = require("../middleware/authMiddleware");
const { isValidProfilePicture } = require("../utils/profilePicture");

// Used for nonexistent identifiers so those requests still perform a bcrypt
// comparison and are less distinguishable by response timing.
const DUMMY_PASSWORD_HASH =
  "$2b$12$OzMgoPYeR30b5X8G/4j1nejDRqQa6ZbtfoqUrH2Xr5F5zbz3pkuUG";

const INVALID_CREDENTIALS_MESSAGE = "Invalid email/mobile number or password";

const safeUser = (user) => ({
  id: user._id,
  fullName: user.fullName,
  email: user.email,
  mobileNumber: user.mobileNumber,
  accountStatus: user.accountStatus,
  isEmailVerified: user.isEmailVerified,
  profilePicture: user.profilePicture || null,
});

const login = async (req, res, next) => {
  try {
    const { identifier, password } = req.body;
    const normalizedIdentifier = identifier.trim();
    const isEmail = normalizedIdentifier.includes("@");
    const lookup = isEmail
      ? { email: normalizedIdentifier.toLowerCase() }
      : { mobileNumber: normalizedIdentifier };

    // passwordHash is select:false in the schema and must be explicitly selected.
    const user = await User.findOne(lookup).select("+passwordHash");
    const passwordHash = user?.passwordHash || DUMMY_PASSWORD_HASH;
    const passwordMatches = await bcrypt.compare(password, passwordHash);

    // Keep invalid credentials and inactive accounts indistinguishable.
    if (!user || !passwordMatches || user.accountStatus !== "active") {
      return res.status(401).json({
        success: false,
        message: INVALID_CREDENTIALS_MESSAGE,
      });
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is missing");
    }

    const expiresIn = process.env.JWT_EXPIRES_IN || "1d";
    const token = jwt.sign(
      {
        sub: user._id.toString(),
        sv: user.sessionVersion,
      },
      process.env.JWT_SECRET,
      {
        algorithm: "HS256",
        audience: getJwtAudience(),
        expiresIn,
        issuer: getJwtIssuer(),
      }
    );

    res.cookie(
      AUTH_COOKIE_NAME,
      token,
      getAuthCookieOptions()
    );

    return res.status(200).json({
      success: true,
      message: "Login successful",
      user: safeUser(user),
    });
  } catch (error) {
    next(error);
  }
};

const register = async (req, res, next) => {
  try {
    const {
      fullName,
      email,
      mobileNumber,
      password,
    } = req.body;

    const normalizedEmail = email.trim().toLowerCase();

    // Check whether account already exists
    const existingUser = await User.exists({
      $or: [
        { email: normalizedEmail },
        { mobileNumber },
      ],
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message:
          "An account with this email or mobile number already exists.",
      });
    }

    // Hash password securely
    const passwordHash = await bcrypt.hash(password, 12);

    // Create customer account
    const user = await User.create({
      fullName,
      email: normalizedEmail,
      mobileNumber,
      passwordHash,
      accountStatus: "active",
      isEmailVerified: false,
      termsAcceptedAt: new Date(),
    });

    // Return safe customer details
    return res.status(201).json({
      success: true,
      message: "Account created successfully",
      user: safeUser(user),
    });
  } catch (error) {
    // Handle duplicate registration at database level
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message:
          "An account with this email or mobile number already exists.",
      });
    }

    next(error);
  }
};

const getMe = (req, res) => {
  res.set("Cache-Control", "no-store");

  return res.status(200).json({
    success: true,
    user: safeUser(req.user),
  });
};

const updateProfilePicture = async (req, res, next) => {
  try {
    const picture = req.body?.profilePicture;

    if (!req.is("application/json") ||
        (picture !== null && !isValidProfilePicture(picture))) {
      return res.status(400).json({
        success: false,
        message: "Please select a valid profile photo.",
      });
    }

    // Never accept a customer ID or other account fields from the request.
    const user = await User.findOneAndUpdate(
      { _id: req.user._id, accountStatus: "active" },
      { $set: { profilePicture: picture } },
      { returnDocument: "after", runValidators: true }
    );

    if (!user) {
      return res.status(401).json({ success: false, message: "Authentication required" });
    }

    return res.status(200).json({
      success: true,
      message: picture === null ? "Profile photo removed" : "Profile photo updated",
      user: safeUser(user),
    });
  } catch (error) {
    return next(error);
  }
};

const logout = async (req, res, next) => {
  res.set("Cache-Control", "no-store");

  const token = req.cookies?.[AUTH_COOKIE_NAME];

  if (!token) {
    res.clearCookie(AUTH_COOKIE_NAME, getAuthCookieOptions());
    return res.status(200).json({
      success: true,
      message: "Logout successful",
    });
  }

  let decoded;

  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ["HS256"],
      issuer: getJwtIssuer(),
      audience: getJwtAudience(),
    });
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      res.clearCookie(AUTH_COOKIE_NAME, getAuthCookieOptions());
      return res.status(200).json({
        success: true,
        message: "Logout successful",
      });
    }

    return res.status(401).json({
      success: false,
      message: "Authentication required",
    });
  }

  if (
    typeof decoded !== "object" ||
    typeof decoded.sub !== "string" ||
    !decoded.exp
  ) {
    return res.status(401).json({
      success: false,
      message: "Authentication required",
    });
  }

  try {
    await TokenRevocation.updateOne(
      { tokenDigest: getTokenDigest(token) },
      {
        $setOnInsert: {
          tokenDigest: getTokenDigest(token),
          expiresAt: new Date(decoded.exp * 1000),
        },
      },
      { upsert: true }
    );
  } catch (error) {
    return next(error);
  }

  res.clearCookie(AUTH_COOKIE_NAME, getAuthCookieOptions());

  return res.status(200).json({
    success: true,
    message: "Logout successful",
  });
};

const GENERIC_RESET_RESPONSE = {
  success: true,
  message:
    "If an eligible account exists, password reset instructions will be sent.",
};

const RESET_TOKEN_TTL_MS = 15 * 60 * 1000;

const forgotPassword = async (req, res, next) => {
  res.set("Cache-Control", "no-store");

  try {
    // Check delivery before account lookup so an unavailable mail service has
    // the same response for registered and unregistered email addresses.
    await verifyEmailDelivery();

    const normalizedEmail = req.body.email.trim().toLowerCase();
    const resetToken = crypto.randomBytes(32).toString("base64url");
    const tokenDigest = getTokenDigest(resetToken);
    const user = await User.findOne({
      email: normalizedEmail,
      accountStatus: "active",
    });

    if (user) {
      const now = new Date();
      const expiresAt = new Date(now.getTime() + RESET_TOKEN_TTL_MS);

      await PasswordResetToken.updateMany(
        {
          user: user._id,
          usedAt: null,
          expiresAt: { $gt: now },
        },
        { $set: { usedAt: now } }
      );

      await PasswordResetToken.create({
        user: user._id,
        tokenDigest,
        expiresAt,
      });

      const frontendUrl = getPasswordResetFrontendUrl().replace(/\/$/, "");
      const resetUrl = `${frontendUrl}/reset-password?token=${encodeURIComponent(resetToken)}`;

      await sendPasswordResetEmail({
        to: user.email,
        resetUrl,
      });
    }

    return res.status(200).json(GENERIC_RESET_RESPONSE);
  } catch (error) {
    if (error instanceof EmailDeliveryUnavailableError) {
      return res.status(503).json({
        success: false,
        message: "Password reset email delivery is currently unavailable.",
      });
    }

    return next(error);
  }
};

const resetPassword = async (req, res, next) => {
  res.set("Cache-Control", "no-store");

  const { token, password } = req.body;
  const tokenDigest = getTokenDigest(token);
  const now = new Date();
  const session = await mongoose.startSession();

  try {
    let resetCompleted = false;

    await session.withTransaction(async () => {
      const resetRecord = await PasswordResetToken.findOne({
        tokenDigest,
        usedAt: null,
        expiresAt: { $gt: now },
      }).session(session);

      if (!resetRecord) {
        return;
      }

      const passwordHash = await bcrypt.hash(password, 12);
      const consumed = await PasswordResetToken.updateOne(
        {
          _id: resetRecord._id,
          usedAt: null,
          expiresAt: { $gt: now },
        },
        { $set: { usedAt: now } },
        { session }
      );

      if (consumed.modifiedCount !== 1) {
        return;
      }

      const updatedUser = await User.updateOne(
        {
          _id: resetRecord.user,
          accountStatus: "active",
        },
        {
          $set: { passwordHash, sessionsInvalidBefore: now },
          $inc: { sessionVersion: 1 },
        },
        { session }
      );

      if (updatedUser.modifiedCount !== 1) {
        throw new Error("Password reset customer update failed");
      }

      resetCompleted = true;
    });

    if (!resetCompleted) {
      return res.status(400).json({
        success: false,
        message: "This password reset link is invalid or has expired.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Password reset successful. Please log in with your new password.",
    });
  } catch (error) {
    return next(error);
  } finally {
    await session.endSession();
  }
};

module.exports = {
  forgotPassword,
  getMe,
  login,
  logout,
  register,
  resetPassword,
  updateProfilePicture,
};
