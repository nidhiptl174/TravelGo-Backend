const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: false, // If null, it's a global notification for everyone
        },
        title: {
            type: String,
            required: true,
        },
        message: {
            type: String,
            required: true,
        },
        type: {
            type: String,
            enum: ["offer", "review", "system", "booking"],
            default: "system",
        },
        isRead: {
            type: Boolean,
            default: false,
        },
        userEmail: {
            type: String, // To target specific users easily if needed
            required: false,
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Notification", notificationSchema);
