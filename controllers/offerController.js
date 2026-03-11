const Offer = require("../models/Offer");
const { createInternalNotification } = require("./notificationController");

// Create a new offer
exports.createOffer = async (req, res) => {
    try {
        const { title, promoCode, discountType, discountValue, minBookingAmount, startDate, expiryDate, maxUsageCount, category, description } = req.body;

        // Check if promo code already exists
        const existingOffer = await Offer.findOne({ promoCode: promoCode.toUpperCase() });
        if (existingOffer) {
            return res.status(400).json({ message: "Promo code already exists" });
        }

        const offer = new Offer({
            title,
            promoCode: promoCode.toUpperCase(),
            discountType: discountType || "percentage",
            discountValue: Number(discountValue),
            minBookingAmount: minBookingAmount ? Number(minBookingAmount) : 0,
            startDate,
            expiryDate,
            maxUsageCount: maxUsageCount ? Number(maxUsageCount) : undefined,
            category,
            description
        });

        const savedOffer = await offer.save();

        // 🔥 Create Global Notification for New Offer
        await createInternalNotification({
            title: "🎁 New Exclusive Offer!",
            message: `${savedOffer.title} is now live! Use code ${savedOffer.promoCode} to save big.`,
            type: "offer"
        });

        res.status(201).json({ message: "Offer created successfully", offer: savedOffer });
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

// Get all offers
exports.getOffers = async (req, res) => {
    try {
        const offers = await Offer.find().sort({ createdAt: -1 });
        res.json(offers);
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

// Get single offer by code (for booking validation)
exports.validatePromoCode = async (req, res) => {
    try {
        const { code } = req.params;
        const offer = await Offer.findOne({ promoCode: code.toUpperCase(), isActive: true });

        if (!offer) {
            return res.status(404).json({ message: "Invalid or inactive promo code" });
        }

        const now = new Date();
        if (now < new Date(offer.startDate) || now > new Date(offer.expiryDate)) {
            return res.status(400).json({ message: "Promo code is expired or not yet valid" });
        }

        if (offer.maxUsageCount && offer.currentUsageCount >= offer.maxUsageCount) {
            return res.status(400).json({ message: "Promo code usage limit reached" });
        }

        res.json(offer);
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

// Delete an offer
exports.deleteOffer = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedOffer = await Offer.findByIdAndDelete(id);
        if (!deletedOffer) {
            return res.status(404).json({ message: "Offer not found" });
        }
        res.json({ message: "Offer deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

// Increment usage count when user books
exports.incrementUsageCount = async (promoCode) => {
    try {
        await Offer.findOneAndUpdate(
            { promoCode: promoCode.toUpperCase() },
            { $inc: { currentUsageCount: 1 } }
        );
    } catch (error) {
        console.error("Failed to increment offer usage count:", error);
    }
};
