const express = require("express");
const router = express.Router();
const {
    createReview,
    getAllReviews,
    getApprovedReviews,
    updateReviewStatus,
    deleteReview
} = require("../controllers/reviewController");

// Public routes
router.post("/", createReview);
router.get("/approved", getApprovedReviews);

// Admin routes
router.get("/", getAllReviews);
router.put("/:id/status", updateReviewStatus);
router.delete("/:id", deleteReview);

module.exports = router;
