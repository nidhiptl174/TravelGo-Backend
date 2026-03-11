const express = require("express");
const multer = require("multer");
const path = require("path");

const hotelController = require("../controllers/hotelController");

const router = express.Router();

// 🔥 Multer Storage Config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage: storage });

// 🔥 ROUTES
router.post("/", upload.array("images"), hotelController.createHotel);
router.get("/", hotelController.getAllHotels);
router.get("/:id", hotelController.getHotelById);
router.delete("/:id", hotelController.deleteHotel);

module.exports = router;
