const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const { 
  addToWishlist, 
  removeFromWishlist, 
  getWishlist 
} = require("../controllers/userController");

const router = express.Router();

router.get("/wishlist", protect, getWishlist);
router.post("/wishlist/:id", protect, addToWishlist);
router.delete("/wishlist/:id", protect, removeFromWishlist);

module.exports = router;
