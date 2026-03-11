// const mongoose = require("mongoose");

// const otpSchema = new mongoose.Schema(
//   {
//     email: String,
//     otp: String,
//     expiresAt: Date,
//   },
//   { timestamps: true }
// );

// module.exports = mongoose.model("Otp", otpSchema);

const mongoose = require("mongoose");

const otpSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
  },
  otp: {
    type: String,
    required: true,
  },
  expiresAt: {
    type: Date,
    required: true,
    expires: 0, // 🔥 Auto delete document when expiresAt time passes
  },
});

module.exports = mongoose.model("Otp", otpSchema);