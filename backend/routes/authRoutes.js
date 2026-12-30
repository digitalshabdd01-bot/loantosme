
const express = require("express");
const { body, validationResult } = require("express-validator");
const { rateLimit } = require("express-rate-limit");
const {
  forgotPassword,
  getMe,
  login,
  logout,
  register,
  resetPassword,
  updateProfilePicture,
} = require("../controllers/authController");
const { authMiddleware } = require("../middleware/authMiddleware");
const { getPasswordValidationError } = require("../utils/passwordPolicy");

const router = express.Router();



// Limit registration attempts
const registerLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many registration attempts. Try again later.",
  },
});

// Limit login attempts to reduce credential-guessing attempts
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many login attempts. Try again later.",
  },
});

const forgotPasswordIpLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many password reset requests. Try again later.",
  },
});

const forgotPasswordAccountLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 3,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  keyGenerator: (req) => {
    const email = typeof req.body?.email === "string"
      ? req.body.email.trim().toLowerCase()
      : "invalid-email";

    return `account:${email}`;
  },
  message: {
    success: false,
    message: "Too many password reset requests. Try again later.",
  },
});

// Login form validation
const loginValidation = [
  body("identifier")
    .isString()
    .bail()
    .trim()
    .isLength({ min: 1, max: 254 })
    .bail()
    .custom((value) => {
      const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      const isMobileNumber = /^[6-9]\d{9}$/.test(value);

      if (!isEmail && !isMobileNumber) {
        throw new Error(
          "Please enter a valid email address or 10-digit Indian mobile number"
        );
      }

      return true;
    }),

  body("password")
    .isString()
    .bail()
    .isLength({ min: 1, max: 72 })
    .withMessage("Please enter a valid password"),
];

// Registration form validation
const registerValidation = [
  body("fullName")
    .isString()
    .bail()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage("Please enter a valid full name"),

  body("email")
    .isString()
    .bail()
    .trim()
    .isLength({ max: 254 })
    .bail()
    .isEmail()
    .withMessage("Please enter a valid email address"),

  body("mobileNumber")
    .isString()
    .bail()
    .trim()
    .matches(/^[6-9]\d{9}$/)
    .withMessage("Please enter a valid 10-digit Indian mobile number"),

  body("password")
    .isString()
    .bail()
    .custom((value) => {
      const error = getPasswordValidationError(value);

      if (error) {
        throw new Error(error);
      }

      return true;
    }),

  body("confirmPassword")
    .isString()
    .bail()
    .custom((value, { req }) => {
      if (value !== req.body.password) {
        throw new Error("Passwords do not match");
      }

      return true;
    }),

  body("termsAccepted").custom((value) => {
    if (value !== true) {
      throw new Error("Please accept the Terms and Conditions");
    }

    return true;
  }),
];

const forgotPasswordValidation = [
  body("email")
    .isString()
    .bail()
    .trim()
    .toLowerCase()
    .isLength({ min: 3, max: 254 })
    .bail()
    .isEmail()
    .withMessage("Please enter a valid email address"),
];

const resetPasswordValidation = [
  body("token")
    .isString()
    .bail()
    .matches(/^[A-Za-z0-9_-]{43}$/)
    .withMessage("Please enter a valid password reset token"),

  body("password")
    .isString()
    .bail()
    .custom((value) => {
      const error = getPasswordValidationError(value);

      if (error) {
        throw new Error(error);
      }

      return true;
    }),

  body("confirmPassword")
    .isString()
    .bail()
    .custom((value, { req }) => {
      if (value !== req.body.password) {
        throw new Error("Passwords do not match");
      }

      return true;
    }),
];

// Handle validation errors
const validateRequest = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Please correct the form errors",
      errors: errors.array({ onlyFirstError: true }).map((error) => ({
        field: error.path,
        message: error.msg,
      })),
    });
  }

  next();
};

const validateRequestOrigin = (req, res, next) => {
  const requestOrigin = req.get("origin");
  const allowedOrigin = process.env.FRONTEND_URL || "http://localhost:5173";

  if (requestOrigin && requestOrigin !== allowedOrigin) {
    return res.status(403).json({
      success: false,
      message: "Request origin is not allowed",
    });
  }

  next();
};

const noStoreResponse = (req, res, next) => {
  res.set("Cache-Control", "no-store");
  next();
};

// Registration API
router.post(
  "/register",
  registerLimiter,
  registerValidation,
  validateRequest,
  register
);

// Login API
router.post(
  "/login",
  noStoreResponse,
  loginLimiter,
  loginValidation,
  validateRequest,
  login
);

// Password recovery APIs.
router.post(
  "/forgot-password",
  noStoreResponse,
  forgotPasswordIpLimiter,
  forgotPasswordAccountLimiter,
  forgotPasswordValidation,
  validateRequest,
  forgotPassword
);

router.post(
  "/reset-password",
  noStoreResponse,
  resetPasswordValidation,
  validateRequest,
  resetPassword
);

const profilePictureLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { success: false, message: "Too many photo updates. Please try again later." },
});

// Only the authenticated customer can change or remove their own photo.
router.patch(
  "/profile-picture",
  noStoreResponse,
  validateRequestOrigin,
  authMiddleware,
  profilePictureLimiter,
  updateProfilePicture
);

// Return the currently authenticated customer.
router.get("/me", authMiddleware, getMe);

// Revoke only the current cookie-backed session and clear its cookie.
router.post("/logout", noStoreResponse, validateRequestOrigin, logout);

module.exports = router;
