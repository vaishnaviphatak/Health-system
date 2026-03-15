const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Report = require('../models/Report');

// @route   GET api/reports
// @desc    Get all reports
router.get('/', auth, async (req, res) => {
  try {
    const reports = await Report.find().populate('patient', ['name']).sort({ createdAt: -1 });
    res.json(reports);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST api/reports
// @desc    Create report
router.post('/', auth, async (req, res) => {
  const { patient, type, content, findings, recommendations } = req.body;
  try {
    const newReport = new Report({
      patient, type, content, findings, recommendations,
      doctor: req.user.id
    });
    const report = await newReport.save();
    res.json(report);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
