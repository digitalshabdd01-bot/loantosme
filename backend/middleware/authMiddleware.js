const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const User = require("../models/user");
const TokenRevocation = require("../models/tokenRevocation");
const {
  AUTH_COOKIE_NAME,
  getJwtAudience,
  getJwtIssuer,
} = require("../config/auth");

const unauthorized = (res) =>
  res
    .set("Cache-Control", "no-store")
    .status(401)
    .json({
      success: false,
      message: "Authentication required",
    });

const getTokenDigest = (token) =>
  crypto.createHash("sha256").update(token).digest("hex");

const authMiddleware = async (req, res, next) => {
  res.set("Cache-Control", "no-store");

  const token = req.cookies?.[AUTH_COOKIE_NAME];

  if (!token || !process.env.JWT_SECRET) {
    return unauthorized(res);
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ["HS256"],
      issuer: getJwtIssuer(),
      audience: getJwtAudience(),
    });

    if (
      typeof decoded !== "object" ||
      typeof decoded.sub !== "string" ||
      !mongoose.isValidObjectId(decoded.sub)
    ) {
      return unauthorized(res);
    }

    const tokenDigest = getTokenDigest(token);
    const revokedToken = await TokenRevocation.exists({ tokenDigest });

    if (revokedToken) {
      return unauthorized(res);
    }

    const user = await User.findById(decoded.sub);
    const tokenIssuedAt = decoded.iat ? decoded.iat * 1000 : null;
    const sessionVersionMismatch =
      typeof decoded.sv === "number" &&
      decoded.sv !== user?.sessionVersion;
    const tokenIssuedBeforeReset =
      tokenIssuedAt &&
      user?.sessionsInvalidBefore &&
      tokenIssuedAt < user.sessionsInvalidBefore.getTime();

    if (
      !user ||
      user.accountStatus !== "active" ||
      user.isDeleted === true ||
      user.deletedAt ||
      sessionVersionMismatch ||
      tokenIssuedBeforeReset
    ) {
      return unauthorized(res);
    }

    req.user = user;
    req.authToken = token;
    req.authTokenDigest = tokenDigest;
    return next();
  } catch (error) {
    if (
      error.name === "JsonWebTokenError" ||
      error.name === "TokenExpiredError" ||
      error.name === "NotBeforeError"
    ) {
      return unauthorized(res);
    }

    return next(error);
  }
};

module.exports = {
  authMiddleware,
  getTokenDigest,
};
