const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");

// @route   POST api/contact
// @desc    Submit a contact form
router.post("/", async (req, res) => {
    try {
        const { name, email, phone, subject, message } = req.body;

        const newContact = new Contact({
            name,
            email,
            phone,
            subject,
            message
        });

        await newContact.save();
        res.status(201).json({ message: "Message sent successfully" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server Error" });
    }
});

// @route   GET api/contact
// @desc    Get all contact messages (Admin only)
router.get("/", async (req, res) => {
    try {
        const messages = await Contact.find().sort({ createdAt: -1 });
        res.json(messages);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server Error" });
    }
});

module.exports = router;
