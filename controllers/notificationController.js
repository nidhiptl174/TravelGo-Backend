const Notification = require("../models/Notification");
const User = require("../models/User");

// Get notifications for a user (either personal or global null userId)
exports.getNotifications = async (req, res) => {
    try {
        const { email } = req.query; // Assume email is passed for identification

        // Find user to get ID if needed
        const user = await User.findOne({ email: email?.toLowerCase() });

        const filter = {
            $or: [
                { userId: user?._id },
                { userEmail: email?.toLowerCase() },
                { userId: null }, // Global notifications
            ],
        };

        const notifications = await Notification.find(filter).sort({ createdAt: -1 }).limit(20);
        res.json(notifications);
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

// Mark as read
exports.markAsRead = async (req, res) => {
    try {
        const { id } = req.params;
        await Notification.findByIdAndUpdate(id, { isRead: true });
        res.json({ message: "Notification marked as read" });
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

// Internal helper to create notification
exports.createInternalNotification = async ({ userId, userEmail, title, message, type }) => {
    try {
        const notification = new Notification({
            userId,
            userEmail: userEmail?.toLowerCase(),
            title,
            message,
            type,
        });
        await notification.save();
        console.log(`Notification created: ${title}`);
    } catch (error) {
        console.error("Error creating internal notification:", error);
    }
};
