// const express = require("express");
// const {
//   register,
//   login,
//   verifyOtp,
// } = require("../controllers/authController");

// const router = express.Router();

// router.post("/register", register);
// router.post("/login", login);
// router.post("/verify-otp", verifyOtp);

// module.exports = router;

const express = require("express");
const { signup, login, verifyOtp } = require("../controllers/authController");

const router = express.Router();

router.post("/user/signup", signup);
router.post("/login", login);
router.post("/verify-otp", verifyOtp);

module.exports = router;