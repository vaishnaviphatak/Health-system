const mongoose = require('mongoose');

const ReportSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
  type: { type: String, required: true }, // e.g., 'Blood Test', 'X-Ray'
  content: { type: String },
  findings: { type: String },
  recommendations: { type: String },
  status: { type: String, enum: ['Draft', 'Final'], default: 'Draft' },
  doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Report', ReportSchema);
