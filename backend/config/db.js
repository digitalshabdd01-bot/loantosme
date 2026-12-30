
const mongoose = require("mongoose");

const connectDB = async () => {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is missing");
  }

  const connection = await mongoose.connect(
    process.env.MONGODB_URI,
    {
      dbName: "loan_to_sme",
      serverSelectionTimeoutMS: 10000,
    }
  );

  console.log("MongoDB connected successfully");
  console.log(`Database: ${connection.connection.name}`);
};

module.exports = connectDB;
