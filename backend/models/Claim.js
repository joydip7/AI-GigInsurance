const mongoose = require('mongoose');

const claimSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  disruptionType: { type: String, required: true }, // Rain, Heat, Pollution, Curfew
  amount: { type: Number, required: true },
  status: { type: String, enum: ['Pending', 'Approved', 'Paid'], default: 'Approved' },
  triggerDate: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Claim', claimSchema);
