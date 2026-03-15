const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Patient = require('../models/Patient');
const Report = require('../models/Report');

// @route   GET api/analytics/stats
// @desc    Get dashboard stats
router.get('/stats', auth, async (req, res) => {
  try {
    const totalPatients = await Patient.countDocuments();
    const totalReports = await Report.countDocuments();
    
    // Recent activity (mix of patients and reports)
    const recentPatients = await Patient.find().sort({ createdAt: -1 }).limit(5);
    
    res.json({
      totalPatients,
      totalReports,
      recentActivity: recentPatients
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
