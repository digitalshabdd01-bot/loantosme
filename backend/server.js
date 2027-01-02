
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const helmet = require("helmet");
const cookieParser = require("cookie-parser");
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const User = require("./models/user");

// Load environment variables
dotenv.config();

const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");
const { Admin, AdminSession, AdminAudit } = require("./models/admin");

// Initialize Express
const app = express();

const PORT = Number(process.env.PORT || 5000);

const FRONTEND_URL =
  process.env.FRONTEND_URL || "http://localhost:5173";

// Security middleware
app.use(helmet());

// CORS configuration
app.use(
  cors({
    origin: FRONTEND_URL,
    credentials: true,
  })
);

// Body parser
app.use(express.json({ limit: "100kb" }));

app.use(
  express.urlencoded({
    extended: false,
    limit: "100kb",
  })
);

// Cookie parser
app.use(cookieParser());

// Home API
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Loan to SME Backend API",
  });
});

// Health check API
app.get("/api/health", (req, res) => {
  const connected =
    mongoose.connection.readyState === 1;

  res.status(connected ? 200 : 503).json({
    success: connected,
    message: "Backend server is running",
    database: connected
      ? "Connected"
      : "Disconnected",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found",
  });
});

// Global error handler
app.use((err, req, res, next) => {
  const status = err.status === 400
    ? 400
    : err.status === 413
    ? 413
    : 500;

  res.status(status).json({
    success: false,
    message:
      status === 400
        ? "Invalid request data"
        : status === 413
        ? "Request data is too large"
        : "Internal server error",
  });
});

// Connect database and start server
const startServer = async () => {
  try {
    await connectDB();
    await User.init();
    await Promise.all([Admin.init(), AdminSession.init(), AdminAudit.init()]);

    app.listen(PORT, "127.0.0.1", () => {
      console.log(
        `Backend server running on port ${PORT}`
      );
      console.log(
        `API URL: http://127.0.0.1:${PORT}`
      );
    });
  } catch (error) {
    console.error(
      "Server startup failed:",
      error.name
    );
    process.exit(1);
  }
};

startServer();
