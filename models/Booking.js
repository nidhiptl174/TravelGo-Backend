const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
    {
        bookingId: { type: String, required: true, unique: true },
        bookingType: {
            type: String,
            enum: ["package", "train", "hotel", "flight"],
            default: "package"
        },

        // Package reference
        packageId: { type: mongoose.Schema.Types.ObjectId, ref: "Package" },
        packageName: { type: String },

        // Train reference
        trainId: { type: mongoose.Schema.Types.ObjectId, ref: "Train" },
        trainName: { type: String },
        classType: { type: String },
        flightNo: { type: String },
        from: { type: String },
        to: { type: String },

        // Hotel reference
        hotelId: { type: mongoose.Schema.Types.ObjectId, ref: "Hotel" },
        hotelName: { type: String },
        roomType: { type: String },
        checkIn: { type: String },
        checkOut: { type: String },
        nights: { type: Number },
        rooms: { type: Number },

        // Travel date & traveler count
        date: { type: String, required: true },
        adults: { type: Number, required: true },
        children: { type: Number, default: 0 },
        seniors: { type: Number, default: 0 },

        // Contact details
        contactDetails: {
            firstName: String,
            lastName: String,
            email: String,
            phone: String,
            address: String,
            city: String,
            state: String,
            pincode: String,
        },

        // Traveler details
        travelers: [
            {
                firstName: String,
                lastName: String,
                name: String,      // useful if single field name is sent
                age: Number,
                gender: String,
                berth: String,     // train specific
            },
        ],

        // Special requests
        specialRequests: String,

        // Payment
        paymentMethod: {
            type: String,
            enum: ["card", "upi", "netbanking", "wallet", "dummy"],
            required: true,
        },
        paymentStatus: {
            type: String,
            enum: ["pending", "paid", "failed"],
            default: "paid",    // simulated payment always succeeds
        },

        // Pricing
        totalAmount: { type: Number, required: true },

        // User (optional — if logged-in)
        userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Booking", bookingSchema);
