# Suraksha: AI-Powered Gig Protection

<p align="center">
  <b>Autonomous Protection. Zero Paperwork. Instant Payouts.</b>
</p>

## Overview
Suraksha is a next-generation parametric insurance platform explicitly tailored for the modern gig economy (food delivery partners, rapid commerce, and ride-share providers). By leveraging generative AI and parametric validation, Suraksha natively tracks external risks like severe weather disruption and instantly, autonomously processes payouts when gig workers are forced offline.

## Key Features
- ⚡ **Instant Parametric Auto-Claims**: Bypasses traditional insurance paperwork entirely. If environmental parameters (e.g., extreme rain) are met in the worker's zone, payouts trigger automatically.
- 🧠 **TrustKarma AI Engine**: Uses behavioral analytics and Google's Gemini SDK to review claim validity. Capable of detecting GPS spoofing, unfeasible velocity, and freezing suspicious system abusers.
- 🗺️ **Active Risk Mapping**: Real-time geographical dashboards for administrators to track gig worker density against active heavy precipitation vectors.
- 💳 **Seamless Platform Linking**: Integrations architected for API inclusion with major gig aggregators to parse real shift data effortlessly.

## Technology Stack
- **Framework**: [React 19](https://react.dev) running on [Vite](https://vitejs.dev/)
- **Data Visualization**: [Recharts](https://recharts.org/) for beautiful TrustScore history plots.
- **AI Core**: [Gemini 2.5 API](https://ai.google.dev/) for NLP-based fraud and anomaly detection logic.
- **Mapping**: [Leaflet](https://leafletjs.com/) and React-Leaflet.
- **Design System**: Vanilla CSS Variables matching strict dark-navy/light-blue premium aesthetics with [Lucide React](https://lucide.dev) iconography.

## Project Structure
\`\`\`text
suraksha/
├── src/
│   ├── assets/       # Static graphics
│   ├── context/      # React Context (AuthContext, AdminContext, AppContext)
│   ├── data/         # Offline parameterized mock zones for demo purposes
│   ├── pages/        # Core Views (Landing, Auth, Dashboard, TrustKarma, Admin Map)
│   ├── services/     # External integrations (Gemini AI Engine logic)
│   ├── App.jsx       # Root Application Router 
│   └── index.css     # Global CSS variables, soft-cards, and gradient systems
├── .env              # Local environment Configuration (Ignored)
└── vite.config.js    # Bundler config
\`\`\`

## Getting Started: Installation

1. **Clone the repository**
   \`\`\`bash
   git clone https://github.com/joydip7/AI-GigInsurance.git
   cd AI-GigInsurance
   \`\`\`

2. **Install Node Dependencies**
   Ensure you have Node.js v18+ running on your system.
   \`\`\`bash
   npm install
   \`\`\`

3. **Configure the Environment**
   Create a local \`.env\` file in the root directory. Add your Gemini API key to allow the TrustKarma AI Engine to validate algorithmic claims.
   \`\`\`env
   VITE_GEMINI_API_KEY=your_gemini_api_key_here
   VITE_APP_NAME=Suraksha
   \`\`\`

4. **Launch the Dev Server**
   \`\`\`bash
   npm run dev
   \`\`\`
   Navigate to \`http://localhost:5173\` in your browser to view the application.

---

## User Guide: How the Platform Operates

### 🛵 For Gig Economy Workers
1. **Onboarding & Synchronization**: Visit the minimal landing page and click **Login**. By securely tying your Suraksha profile to gig applications (Uber, Swiggy, Zomato), your API provides live shift activity.
2. **Reviewing TrustKarma**: Once inside the dashboard, navigate to the **TrustKarma AI Engine**. You'll visualize your persistent "Trust Score" built on activity metrics. High scores guarantee you sub-2 minute auto-payouts. 
3. **Automated Compensation**: If a disruption event—such as sudden extreme rain blocking food deliveries—is structurally detected in your active grid, the parametric engine will verify. Funds immediately hit your wallet without submitting forms or tickets. If erratic GPS jumping is identified, AI places a freeze on the instant payout.

### 🛡️ For Operations and Admins
1. **Global Overview**: As an admin, logging in reroutes you to the robust Operations center.
2. **System Health & Mapping**: Navigate to the **Map / Analytics Pages**. Track high-risk geographical points mapped directly atop live worker clusters in realtime.
3. **Fraud Audit Responses**: Admins have manual override authority for instances where workers' Trust scores fall dramatically fast, validating edge cases where the AI correctly flagged " impossible velocity ".
