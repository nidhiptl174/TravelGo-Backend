const mongoose = require("mongoose");

const packageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    location: String,
    price: Number,
    originalPrice: Number,
    days: String,
    category: String,
    type: String,
    description: String,
    highlights: [String],
    inclusions: [String],
    exclusions: [String],
    bestTime: String,
    groupSize: String,
    languages: String,
    amenities: [String],
    images: [String],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Package", packageSchema);