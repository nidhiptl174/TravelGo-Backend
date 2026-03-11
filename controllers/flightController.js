const Flight = require("../models/Flight");

// @desc    Add a new flight
// @route   POST /api/flights
exports.addFlight = async (req, res) => {
    try {
        console.log("Adding flight:", req.body);
        const flight = await Flight.create(req.body);
        res.status(201).json({ success: true, data: flight });
    } catch (error) {
        console.error("Add Flight Error:", error);
        res.status(400).json({ success: false, message: error.message });
    }
};

// @desc    Get all flights
// @route   GET /api/flights
exports.getFlights = async (req, res) => {
    try {
        const flights = await Flight.find().sort({ createdAt: -1 });
        res.status(200).json({ success: true, data: flights });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Delete a flight
// @route   DELETE /api/flights/:id
exports.deleteFlight = async (req, res) => {
    try {
        const flight = await Flight.findByIdAndDelete(req.params.id);
        if (!flight) {
            return res.status(404).json({ success: false, message: "Flight not found" });
        }
        res.status(200).json({ success: true, message: "Flight deleted successfully" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
