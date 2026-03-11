const express = require("express");
const router = express.Router();
const {
    createOffer,
    getOffers,
    validatePromoCode,
    deleteOffer
} = require("../controllers/offerController");

// Create a new offer
router.post("/", createOffer);

// Get all offers
router.get("/", getOffers);

// Validate promo code
router.get("/validate/:code", validatePromoCode);

// Delete an offer
router.delete("/:id", deleteOffer);

module.exports = router;
