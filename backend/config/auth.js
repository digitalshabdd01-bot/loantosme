const AUTH_COOKIE_NAME = "auth_token";

const getJwtIssuer = () =>
  process.env.JWT_ISSUER || "loan-to-sme-api";

const getJwtAudience = () =>
  process.env.JWT_AUDIENCE || "loan-to-sme-client";

const getAuthCookieOptions = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  path: "/",
});

const getPasswordResetFrontendUrl = () =>
  process.env.FRONTEND_URL ||
  "http://localhost:5173";

module.exports = {
  AUTH_COOKIE_NAME,
  getAuthCookieOptions,
  getJwtAudience,
  getJwtIssuer,
  getPasswordResetFrontendUrl,
};
