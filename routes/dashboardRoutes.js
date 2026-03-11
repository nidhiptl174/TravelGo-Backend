const express = require("express");
const router = express.Router();
const { getDashboardStats, getUsers } = require("../controllers/dashboardController");

// GET    /api/dashboard/summary — get dashboard summary data
router.get("/summary", getDashboardStats);

// GET    /api/dashboard/users — get list of users
router.get("/users", getUsers);

module.exports = router;
