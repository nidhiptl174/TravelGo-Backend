const express = require("express");
const router = express.Router();
const { addFlight, getFlights, deleteFlight } = require("../controllers/flightController");

router.post("/", addFlight);
router.get("/", getFlights);
router.delete("/:id", deleteFlight);

module.exports = router;
