const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
    {
        userName: { type: String, required: true },
        userEmail: { type: String },
        packageName: { type: String, required: true },
        rating: { type: Number, required: true, min: 1, max: 5 },
        comment: { type: String, required: true },
        status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending" },
        avatarGrad: { type: String },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Review", reviewSchema);
