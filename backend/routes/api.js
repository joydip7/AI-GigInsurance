const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const User = require('../models/User');
const Claim = require('../models/Claim');
const { spawn } = require('child_process');
const path = require('path');

// Simulate Risk & Get Pricing (Calls Python AI Script)
router.post('/simulate-risk', (req, res) => {
  const { city, platform } = req.body;
  if (!city || !platform) return res.status(400).json({ error: "Missing city or platform" });

  const scriptPath = path.join(__dirname, '../ai/riskPredictor.py');
  const pythonProcess = spawn('python', [scriptPath, city, platform]);

  let dataString = '';

  pythonProcess.stdout.on('data', (data) => {
    dataString += data.toString();
  });

  pythonProcess.stderr.on('data', (data) => {
    console.error(`AI Script Error: ${data}`);
  });

  pythonProcess.on('close', (code) => {
    if (code !== 0) {
      // Fallback if Python script fails
      return res.json({
         rainRisk: "High", heatRisk: "Low", aqiRisk: "Medium", recommendedPrice: 35
      });
    }
    try {
      const result = JSON.parse(dataString);
      res.json(result);
    } catch (e) {
      res.json({ rainRisk: "High", heatRisk: "Medium", aqiRisk: "Medium", recommendedPrice: 35 });
    }
  });
});

let mockUser = null;
let mockEarnings = 0;

// User Signup & Plan Selection
router.post('/signup', async (req, res) => {
  const { fullName, phone, city, platform, plan, pricePerWeek, dailyCoverage } = req.body;
  
  try {
    if (mongoose.connection.readyState !== 1) throw new Error("DB Offline");
    
    let user = await User.findOne({ phone });
    if (!user) {
      user = new User({ fullName, phone, city, platform, plan, pricePerWeek, dailyCoverage });
      await user.save();
    }
    res.status(201).json({ message: "User registered successfully", user });
  } catch (error) {
    // Graceful Mock Fallback
    mockUser = { _id: "mock_id_123", fullName, phone, city, platform, plan, pricePerWeek, dailyCoverage, earningsProtected: 0 };
    res.status(201).json({ message: "Mock User registered", user: mockUser });
  }
});

// Fetch user by phone
router.get('/user/:phone', async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) throw new Error("DB Offline");
    const user = await User.findOne({ phone: req.params.phone });
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json(user);
  } catch (error) {
    if (mockUser && mockUser.phone === req.params.phone) return res.json(mockUser);
    res.json({ fullName: "Demo Worker", plan: "Standard", dailyCoverage: 500, earningsProtected: mockEarnings });
  }
});

// Trigger a claim
router.post('/trigger-claim', async (req, res) => {
  const { userId, disruptionType } = req.body;
  try {
    if (mongoose.connection.readyState !== 1) throw new Error("DB Offline");
    
    const user = await User.findById(userId);
    if (!user) throw new Error("Not found");

    const newClaim = new Claim({ userId, disruptionType, amount: user.dailyCoverage });
    await newClaim.save();

    user.earningsProtected += user.dailyCoverage;
    await user.save();

    res.status(200).json({ 
      message: `Claim for ${disruptionType} triggered successfully!`, 
      claim: newClaim,
      newEarnings: user.earningsProtected
    });
  } catch (error) {
    // Mock Fallback Claim
    const coverage = mockUser ? mockUser.dailyCoverage : 500;
    mockEarnings += coverage;
    if (mockUser) mockUser.earningsProtected = mockEarnings;

    res.status(200).json({
      message: `Mock claim triggered`,
      claim: { disruptionType, amount: coverage, triggerDate: new Date().toISOString() },
      newEarnings: mockEarnings
    });
  }
});

module.exports = router;
