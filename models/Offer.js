const mongoose = require("mongoose");

const offerSchema = new mongoose.Schema(
    {
        title: { type: String, required: true },
        promoCode: { type: String, required: true, unique: true },
        discountType: { type: String, enum: ["percentage", "fixed"], default: "percentage" },
        discountValue: { type: Number, required: true },
        minBookingAmount: { type: Number, default: 0 },
        startDate: { type: Date, required: true },
        expiryDate: { type: Date, required: true },
        maxUsageCount: { type: Number },
        currentUsageCount: { type: Number, default: 0 },
        category: { type: String, default: "All Packages" },
        description: { type: String },
        isActive: { type: Boolean, default: true },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Offer", offerSchema);
