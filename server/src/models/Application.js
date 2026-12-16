const mongoose = require('mongoose');

const STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected'];

const applicationSchema = new mongoose.Schema(
  {
    company: { type: String, required: [true, 'Company is required'], trim: true, maxlength: [100, 'Company must be at most 100 characters'] },
    role: { type: String, required: [true, 'Role is required'], trim: true, maxlength: [100, 'Role must be at most 100 characters'] },
    status: { type: String, enum: { values: STATUSES, message: 'Status must be one of: ' + STATUSES.join(', ') }, default: 'Applied' },
    appliedDate: { type: Date, default: Date.now },
    location: { type: String, trim: true, maxlength: 100, default: '' },
    link: {
      type: String, trim: true, default: '',
      validate: { validator: (v) => !v || /^https?:\/\/\S+$/i.test(v), message: 'Link must start with http:// or https://' },
    },
    notes: { type: String, trim: true, maxlength: [1000, 'Notes must be at most 1000 characters'], default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Application', applicationSchema);
module.exports.STATUSES = STATUSES;
