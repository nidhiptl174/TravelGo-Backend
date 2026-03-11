const mongoose = require("mongoose");

const flightSchema = new mongoose.Schema(
    {
        airline: { type: String, required: true },
        flightNo: { type: String, required: true },
        from: { type: String, required: true },
        to: { type: String, required: true },
        departure: { type: Date, required: true },
        arrival: { type: Date, required: true },
        seats: { type: Number, required: true },
        price: { type: Number, required: true },
        class: { type: String, default: "Economy" },
        status: { type: String, enum: ["Active", "Delayed", "Cancelled", "Scheduled"], default: "Active" },
        notes: { type: String },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Flight", flightSchema);
