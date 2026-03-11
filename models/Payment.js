const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
    {
        transactionId: { type: String, required: true, unique: true },
        bookingId: { type: String, required: true },
        bookingType: { type: String, required: true },
        amount: { type: Number, required: true },
        paymentMethod: { type: String, required: true },
        paymentStatus: { type: String, default: "paid" },
        customerName: { type: String },
        customerEmail: { type: String },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Payment", paymentSchema);
