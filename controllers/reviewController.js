const Review = require("../models/Review");
const { createInternalNotification } = require("./notificationController");

// Create a new review (Public)
exports.createReview = async (req, res) => {
    try {
        const { userName, userEmail, packageName, rating, comment } = req.body;

        // Generate a random gradient class/color to match the frontend review style
        const grads = ["grad1", "grad2", "grad3", "grad4", "grad5", "grad6"];
        const randomGrad = grads[Math.floor(Math.random() * grads.length)];

        const review = new Review({
            userName,
            userEmail,
            packageName,
            rating,
            comment,
            status: "pending", // Admins must approve
            avatarGrad: randomGrad,
        });

        const savedReview = await review.save();
        res.status(201).json({ message: "Review submitted successfully and is pending approval.", review: savedReview });
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

// Get all reviews (Admin)
exports.getAllReviews = async (req, res) => {
    try {
        const reviews = await Review.find().sort({ createdAt: -1 });
        res.json(reviews);
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

// Get approved reviews (Public)
exports.getApprovedReviews = async (req, res) => {
    try {
        const reviews = await Review.find({ status: "approved" }).sort({ createdAt: -1 });
        res.json(reviews);
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

// Approve or Reject a review (Admin)
exports.updateReviewStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!["approved", "rejected", "pending"].includes(status)) {
            return res.status(400).json({ message: "Invalid status update" });
        }

        const updatedReview = await Review.findByIdAndUpdate(
            id,
            { status },
            { new: true }
        );

        if (!updatedReview) {
            return res.status(404).json({ message: "Review not found" });
        }

        // 🔥 Create Notification for User
        await createInternalNotification({
            userEmail: updatedReview.userEmail,
            title: status === "approved" ? "✅ Review Approved" : "❌ Review Rejected",
            message: status === "approved"
                ? `Your review for ${updatedReview.packageName} has been approved and is now live!`
                : `Your review for ${updatedReview.packageName} did not meet our community guidelines.`,
            type: "review"
        });

        res.json({ message: `Review marked as ${status}`, review: updatedReview });
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

// Delete a review (Admin)
exports.deleteReview = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedReview = await Review.findByIdAndDelete(id);
        if (!deletedReview) {
            return res.status(404).json({ message: "Review not found" });
        }
        res.json({ message: "Review deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};
