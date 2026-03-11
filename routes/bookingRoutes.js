const express = require("express");
const router = express.Router();

const {
    createBooking,
    getAllBookings,
    getAllPayments,
    getBookingById,
    getBookingsByUser,
} = require("../controllers/bookingController");

// POST   /api/bookings           — create a booking
router.post("/", createBooking);

// GET    /api/bookings           — get all bookings (admin)
router.get("/", getAllBookings);

// GET    /api/bookings/payments  — get all payments (admin)
router.get("/payments/all", getAllPayments);

// GET    /api/bookings/:bookingId — get single booking by bookingId string
router.get("/:bookingId", getBookingById);

// GET    /api/bookings/user/:userId — get all bookings for a user
router.get("/user/:userId", getBookingsByUser);

module.exports = router;
