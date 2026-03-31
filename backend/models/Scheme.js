const mongoose = require('mongoose');

const schemeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  eligibilityRules: { type: Object, required: true }, // JSON representing rules (e.g. { maxSalary: 500000, occupation: 'student' })
  benefitAmount: { type: String }, // String to support ranges or specific text like '₹5,00,000'
  state: { type: String, default: 'central' }, // 'central' or state name
  category: { type: String, enum: ['education', 'startup', 'housing', 'tax', 'agriculture', 'health', 'other'], default: 'other' },
  requiredDocuments: [{ type: String }],
  applyLink: { type: String },
  budgetYear: { type: String, required: true }, // e.g., '2024-2025'
  isNewScheme: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Scheme', schemeSchema);
