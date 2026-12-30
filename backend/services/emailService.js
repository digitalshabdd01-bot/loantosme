const nodemailer = require("nodemailer");

class EmailDeliveryUnavailableError extends Error {
  constructor() {
    super("Password reset email delivery is unavailable");
    this.name = "EmailDeliveryUnavailableError";
    this.status = 503;
  }
}

const getSmtpConfig = () => {
  const isProduction = process.env.NODE_ENV === "production";
  const host = process.env.SMTP_HOST || "127.0.0.1";
  const port = Number(process.env.SMTP_PORT || 1025);
  const from = process.env.SMTP_FROM || "no-reply@loantosme.local";

  if (
    !Number.isInteger(port) ||
    port < 1 ||
    port > 65535 ||
    !from ||
    (isProduction &&
      (!process.env.SMTP_HOST ||
        !process.env.SMTP_FROM ||
        ["127.0.0.1", "localhost", "::1"].includes(host)))
  ) {
    throw new EmailDeliveryUnavailableError();
  }

  return {
    host,
    port,
    secure: process.env.SMTP_SECURE === "true",
    from,
    user: process.env.SMTP_USER,
    password: process.env.SMTP_PASSWORD,
  };
};

const createTransporter = () => {
  const config = getSmtpConfig();
  const auth = config.user && config.password
    ? { user: config.user, pass: config.password }
    : undefined;

  return {
    config,
    transporter: nodemailer.createTransport({
      host: config.host,
      port: config.port,
      secure: config.secure,
      auth,
      connectionTimeout: 3000,
      greetingTimeout: 3000,
      socketTimeout: 5000,
    }),
  };
};

const verifyEmailDelivery = async () => {
  try {
    const { transporter } = createTransporter();
    await transporter.verify();
  } catch (error) {
    if (error.name === "EmailDeliveryUnavailableError") {
      throw error;
    }

    throw new EmailDeliveryUnavailableError();
  }
};

const sendPasswordResetEmail = async ({ to, resetUrl }) => {
  try {
    const { config, transporter } = createTransporter();

    await transporter.sendMail({
      from: config.from,
      to,
      subject: "Reset your Loan to SME password",
      text: [
        "Loan to SME",
        "",
        "We received a request to reset your password.",
        `Reset your password: ${resetUrl}`,
        "This link expires in 15 minutes.",
        "If you did not request this change, you can safely ignore this email.",
      ].join("\n"),
      html: `
        <div style="background:#ffffff;color:#132238;font-family:Arial,sans-serif;line-height:1.6;margin:0;padding:24px">
          <div style="border:1px solid #e6ece9;border-radius:12px;margin:0 auto;max-width:560px;padding:32px">
            <div style="color:#087645;font-size:24px;font-weight:700;margin-bottom:20px">Loan to SME</div>
            <h1 style="color:#132238;font-size:24px;margin:0 0 16px">Reset your password</h1>
            <p>We received a request to reset your Loan to SME password.</p>
            <p style="margin:28px 0"><a href="${resetUrl}" style="background:#087645;border-radius:6px;color:#ffffff;display:inline-block;font-weight:700;padding:12px 22px;text-decoration:none">Reset Password</a></p>
            <p>This link expires in <strong>15 minutes</strong>.</p>
            <p style="color:#536273;font-size:14px">If you did not request a password reset, you can safely ignore this email. Your password will not change.</p>
          </div>
        </div>
      `,
    });
  } catch (error) {
    if (error.name === "EmailDeliveryUnavailableError") {
      throw error;
    }

    throw new EmailDeliveryUnavailableError();
  }
};

module.exports = {
  EmailDeliveryUnavailableError,
  sendPasswordResetEmail,
  verifyEmailDelivery,
};
