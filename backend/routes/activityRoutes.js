const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Activity = require('../models/Activity');

// @route   POST api/activities
// @desc    Add new activity
router.post('/', auth, async (req, res) => {
    try {
        const { name, co2, category } = req.body;
        const newActivity = new Activity({
            user: req.user.id,
            name, co2, category
        });
        const activity = await newActivity.save();
        res.json(activity);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// @route   GET api/activities
// @desc    Get all activities for logged in user
router.get('/', auth, async (req, res) => {
    try {
        const activities = await Activity.find({ user: req.user.id }).sort({ date: -1 });
        res.json(activities);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

module.exports = router;
