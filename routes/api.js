const express = require('express');
const router = express.Router();
const Performance = require('../models/Performance');

// DOOR 1: SAVE RESULTS (POST)
router.post('/save-results', async (req, res) => {
    try {
        const newResult = new Performance(req.body);
        const savedData = await newResult.save();

        res.status(201).json({
            message: "Success! Performance saved.",
            data: savedData
        });
    } catch (err) {
        res.status(500).json({
            error: "Failed to save data: " + err.message
        });
    }
});

// DOOR 2: GET RESULTS (GET)
router.get('/get-results', async (req, res) => {
    try {
        const allResults = await Performance.find().sort({ timestamp: -1 });

        res.json(allResults);
    } catch (err) {
        res.status(500).json({
            error: "Failed to fetch data: " + err.message
        });
    }
});

module.exports = router;