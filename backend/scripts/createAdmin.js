// Run locally from the backend directory: node scripts/createAdmin.js
// No public registration route and no default or committed credentials.
const path = require("node:path");
require("dotenv").config();
const readline = require("node:readline/promises");
const { Writable } = require("node:stream");
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const { Admin } = require("../models/admin");
const { getPasswordValidationError } = require("../utils/passwordPolicy");

async function main() {
  if (!process.stdin.isTTY || !process.stdout.isTTY) throw new Error("Interactive terminal required.");
  let hidden = false;
  const output = new Writable({ write(chunk, encoding, callback) {
    if (!hidden) process.stdout.write(chunk, encoding);
    callback();
  } });
  output.isTTY = true;
  output.columns = process.stdout.columns || 80;
  const rl = readline.createInterface({ input: process.stdin, output, terminal: true });
  rl.on("SIGINT", () => { rl.close(); process.exit(130); });
  let fullName, email, password, confirmation;
  try {
    fullName = (await rl.question("Admin full name: ")).trim();
    email = (await rl.question("Admin email: ")).trim().toLowerCase();
    const secret = async prompt => {
      process.stdout.write(prompt);
      hidden = true;
      try { return await rl.question(""); }
      finally { hidden = false; process.stdout.write("\n"); }
    };
    password = await secret("Admin password (hidden): ");
    confirmation = await secret("Confirm password (hidden): ");
  } finally { rl.close(); }
  if (fullName.length < 2 || fullName.length > 100 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Invalid name or email.");
  const error = getPasswordValidationError(password);
  if (error) throw new Error(error);
  if (password !== confirmation) throw new Error("Passwords do not match.");
  await connectDB();
  await Admin.init();
  if (await Admin.exists({ email })) throw new Error("Admin already exists. No account was changed.");
  await Admin.create({ fullName, email, passwordHash: await bcrypt.hash(password, 12) });
  console.log("Admin account created successfully.");
}
main().catch(error => { console.error("Admin creation failed:", error.code === 11000 ? "Admin already exists." : error instanceof mongoose.Error ? "Database operation failed." : error.message === "MONGODB_URI is missing" ? "MongoDB configuration missing." : /^(Invalid name|Password|Interactive|Admin already)/.test(error.message) ? error.message : "Check database connection and input."); process.exitCode = 1; }).finally(() => mongoose.disconnect());
