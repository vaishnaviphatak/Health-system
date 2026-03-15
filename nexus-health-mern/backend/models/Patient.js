const mongoose = require('mongoose');

const PatientSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  gender: { type: String, required: true },
  email: { type: String },
  phone: { type: String },
  bloodGroup: { type: String },
  address: { type: String },
  conditions: [String],
  criticalLevel: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Low' },
  assignedDoctor: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

module.exports = mongoose.model('Patient', PatientSchema);
