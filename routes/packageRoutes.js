const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");

const {
  createPackage,
  getPackages,
  getPackageById,   // ✅ ADD THIS
  deletePackage,
} = require("../controllers/packageController");

router.post("/", upload.array("images"), createPackage);
router.get("/", getPackages);
router.get("/:id", getPackageById);   // ✅ ADD THIS
router.delete("/:id", deletePackage);

module.exports = router;