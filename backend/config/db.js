
const mongoose = require("mongoose");

const connectDB = async () => {
  if (!process.env.MONGODB_URI) {
    throw new Error(
      "MONGODB_URI is missing. Set the environment key to MONGODB_URI (not MONGODB_URL)."
    );
  }

  console.log("Connecting to MongoDB...");
  const connection = await mongoose.connect(
    process.env.MONGODB_URI,
    {
      dbName: "loan_to_sme",
      serverSelectionTimeoutMS: 10000,
    }
  );

  console.log("MongoDB connection successful");
  console.log(`Database: ${connection.connection.name}`);
};

module.exports = connectDB;
