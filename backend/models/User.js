const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  phone: { type: String, required: true, unique: true },
  city: { type: String, required: true },
  platform: { type: String, required: true }, // Swiggy, Zomato, etc.
  plan: { 
    type: String, 
    enum: ['Basic', 'Standard', 'Premium'], 
    default: 'Standard' 
  },
  pricePerWeek: { type: Number, required: true },
  dailyCoverage: { type: Number, required: true },
  earningsProtected: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
