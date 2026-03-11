const Package = require("../models/Package");
const Hotel = require("../models/Hotel");
const Booking = require("../models/Booking");
const User = require("../models/User");
const Train = require("../models/Train");
const Contact = require("../models/Contact");

exports.getDashboardStats = async (req, res) => {
    try {
        const totalPackages = await Package.countDocuments();
        const totalHotels = await Hotel.countDocuments();
        const totalTrains = await Train.countDocuments();
        const totalBookings = await Booking.countDocuments();
        const totalUsers = await User.countDocuments({ role: "user" });

        // Calculate booking distribution
        const bookingsByType = {
            package: await Booking.countDocuments({ bookingType: "package" }),
            hotel: await Booking.countDocuments({ bookingType: "hotel" }),
            train: await Booking.countDocuments({ bookingType: "train" }),
            flight: await Booking.countDocuments({ bookingType: "flight" }),
        };

        // Calculate total revenue from all bookings
        const bookings = await Booking.find({ paymentStatus: "paid" });
        const totalRevenue = bookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0);

        // Calculate today's revenue and new bookings
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const todayBookings = await Booking.find({
            createdAt: { $gte: today },
            paymentStatus: "paid"
        });

        const todayRevenue = todayBookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0);
        const newBookingsCount = todayBookings.length;

        const totalMessages = await Contact.countDocuments();
        const newMessages = await Contact.countDocuments({ status: "new" });

        // Get 5 recent bookings
        const recentBookings = await Booking.find()
            .sort({ createdAt: -1 })
            .limit(5);

        // Get 5 recent messages
        const recentInquiries = await Contact.find()
            .sort({ createdAt: -1 })
            .limit(5);

        // Get some top destinations based on bookings
        const topDestinations = await Package.find().limit(5);

        res.status(200).json({
            stats: {
                totalPackages,
                totalHotels,
                totalTrains,
                totalBookings,
                totalUsers,
                totalRevenue,
                todayRevenue,
                newBookingsCount,
                bookingsByType,
                totalMessages,
                newMessages
            },
            recentBookings,
            recentInquiries,
            topDestinations
        });
    } catch (err) {
        console.error("Dashboard Stats Error:", err);
        res.status(500).json({ message: "Server Error", error: err.message });
    }
};

exports.getUsers = async (req, res) => {
    try {
        const users = await User.find({ role: "user" }).sort({ createdAt: -1 });
        res.status(200).json(users);
    } catch (err) {
        res.status(500).json({ message: "Server Error", error: err.message });
    }
};
