const express = require('express');
const router = express.Router();
const foodPartnerModel = require('../models/Foodpartner.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

router.post('/register', async (req, res) => {
    try {
        const { name, contactName, email, password, phone, address } = req.body;

        const existingPartner = await foodPartnerModel.findOne({ email });
        if (existingPartner) {
            return res.status(400).json({ message: "Partner already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newPartner = new foodPartnerModel({
            name, contactName, email, password: hashedPassword, phone, address
        });

        await newPartner.save();
        res.status(201).json({ message: "Food Partner registered successfully", partner: newPartner });
    } catch (error) {
        res.status(500).json({ message: "Error registering partner", error: error.message });
    }
});

router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const partner = await foodPartnerModel.findOne({ email });

        if (!partner || !(await bcrypt.compare(password, partner.password))) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        const token = jwt.sign({ id: partner._id }, process.env.JWT_SECRET || "secret");
        res.cookie('token', token);

        res.status(200).json({ message: "Login successful", token, partner });
    } catch (error) {
        res.status(500).json({ message: "Error logging in", error: error.message });
    }
});

module.exports = router;