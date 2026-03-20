# 🚀 AI-Powered Parametric Insurance for Gig Workers

---

## 💡 Problem Statement

India’s gig workers (Swiggy, Zomato, Zepto, etc.) face unpredictable income loss due to external disruptions like heavy rain, extreme heat, pollution, and sudden area restrictions.

These disruptions can reduce their earnings by **20–30%**, and currently, there is **no proper income protection system** for them.

---

## 👤 Persona

We focus on:

**Food Delivery Partner (Swiggy/Zomato) in Urban Areas**

### Scenario:
- Works 8–10 hours daily  
- Earns ₹500–₹800/day  
- Income depends heavily on weather & area accessibility  

### Problem Example:
- Heavy rain → fewer orders → ₹0 earnings for the day  

---

## ⚙️ Solution Overview

We propose an **AI-powered parametric insurance platform** that:

- Monitors real-time environmental conditions  
- Automatically detects disruptions  
- Triggers claims without user intervention  
- Provides instant payout for income loss  

⚠️ **Important:**  
We only insure **LOSS OF INCOME** (not health, accidents, or vehicle damage)

---

## 🔄 Workflow


---

## 💸 Weekly Premium Model

$$
\text{Weekly Premium} = \text{Base Price} + (\text{Risk Score} \times \text{Factor})
$$

- Base Price = ₹20  
- Risk Score = 0 to 1  
- Factor = ₹30  

---

## ⚡ Parametric Triggers

- Rainfall > 50mm  
- Temperature > 40°C  
- AQI > 300  
- Area access blocked  

---

## 💸 Payout Calculation

$$
\text{Payout} = \text{Average Daily Income} \times \text{Affected Days}
$$

---

## 🤖 AI Integration

- Risk prediction based on location & environment  
- Dynamic premium calculation  
- Fraud detection using anomaly patterns  

---

## 🔐 Fraud Prevention

- Location validation  
- Duplicate claim prevention  
- Time-based validation  
- AI anomaly detection  

---

## 🛡️ Adversarial Defense & Anti-Spoofing Strategy

In response to the simulated “Market Crash” scenario involving GPS spoofing fraud, our platform introduces a multi-layered AI-driven defense system to differentiate genuine claims from malicious attacks.

---

### 🎯 1. The Differentiation (Real vs Fake Worker)

We do not rely on GPS alone. Instead, we use **multi-signal verification**:

- 📍 **Location Consistency Check**  
  Compare real-time GPS with historical movement patterns  

- 🚶 **Movement Behavior Analysis**  
  Genuine workers show continuous movement  
  Fraudsters often show static or unrealistic jumps  

- 📡 **Network Signal Validation**  
  Check if device is connected to realistic mobile towers / IP region  

- 📱 **Device Fingerprinting**  
  Detect emulator usage or spoofing apps  

- 🌦️ **Environmental Correlation**  
  If user claims heavy rain → verify with real weather API  

👉 Final Decision = AI confidence score combining all signals  

---

### 📊 2. The Data (Beyond GPS)

To detect coordinated fraud rings, we analyze:

- 📍 GPS coordinates (baseline)
- 📶 Network metadata (IP address, latency patterns)
- 📱 Device ID & device type
- ⏱️ Time patterns (claims timing anomalies)
- 🧭 Speed & direction patterns
- 🌍 Historical user behavior
- 📡 Cell tower triangulation (simulated)
- 🌦️ External data (weather, AQI)

---

### 🔍 Fraud Pattern Detection (Group Attack)

To detect syndicates:

- 🚨 Multiple users claiming from SAME location  
- 🚨 Same time claim bursts  
- 🚨 Identical movement patterns  
- 🚨 Repeated triggers from same region  

👉 These patterns are flagged as **high-risk clusters**

---

### ⚖️ 3. The UX Balance (Fairness for Real Users)

We ensure genuine workers are NOT penalized:

- ✅ **Soft Flagging System**  
  Suspicious claims are marked “Under Review” instead of rejected  

- ⏳ **Grace Buffer**  
  Temporary network drops are tolerated  

- 🔁 **Retry Mechanism**  
  User can re-verify location  

- 🧠 **Confidence Thresholds**  
  Only high-risk anomalies are blocked  

---

### 🧠 AI Decision Engine

We use a scoring system:

$$
\text{Fraud Score} = w_1(GPS) + w_2(Behavior) + w_3(Network) + w_4(Device)
$$

- Score < 0.5 → Approved  
- Score 0.5–0.8 → Flagged  
- Score > 0.8 → Blocked  

---

### 🔐 Final Defense Strategy

Our system ensures:

- ❌ No reliance on single GPS signal  
- ✅ Multi-layer validation  
- 🤖 AI-based anomaly detection  
- ⚡ Real-time fraud detection  
- ⚖️ Fair experience for honest workers  

---

### 🚀 Outcome

This architecture makes the platform:

- 🛡️ Resistant to GPS spoofing attacks  
- 🔍 Capable of detecting fraud rings  
- ⚡ Fast and automated  
- 👤 Fair to genuine users  

---


## 🖥️ Application Screenshots

### 🏠 Home Page
![Home Page](HomePage.png)

---

### 🔐 User Login
![Login](UserLogin.png)

---

### 📊 Dashboard View 1
![Dashboard 1](Dashboard1.png)

---

### 📊 Dashboard View 2
![Dashboard 2](Dashboard2.png)

---

### 💳 Plan Selection
![Plan](Plan.png)

---

## 🛠️ Built With

Frontend:
- React (Vite)
- HTML, CSS, JavaScript

Backend:
- Node.js
- Express.js

Database:
- MongoDB / Local Storage

APIs:
- Weather API (mock)
- AQI data (simulated)

Tools:
- GitHub
- VS Code
- Postman

---

## 🎥 Demo Video

https://drive.google.com/file/d/1cdLowsY9laXVdMGRLs-4RrSkr8GsFgXS/view?usp=drive_link

---

## 🚧 Challenges

- Designing automated claim system  
- Creating fair pricing model  
- Preventing fraud  
- Simulating real-time data  

---

## 🏆 Achievements

- Built zero-touch insurance system  
- Implemented AI-based pricing  
- Designed real-world solution  

---

## 📚 Learnings

- Parametric insurance  
- AI in fintech  
- Full-stack development  

---

## 🔮 Future Scope

- Real API integration  
- Mobile app  
- Real payment gateway  
- Advanced AI models  

---

## ✨ Conclusion

A smart, automated insurance system that protects gig workers from income loss due to real-world disruptions.
