const mongoose = require("mongoose");

const tokenRevocationSchema = new mongoose.Schema(
  {
    tokenDigest: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },

    expiresAt: {
      type: Date,
      required: true,
      index: { expireAfterSeconds: 0 },
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("TokenRevocation", tokenRevocationSchema);
