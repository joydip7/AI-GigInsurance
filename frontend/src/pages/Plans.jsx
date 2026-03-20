import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Loader2, CheckCircle } from 'lucide-react';

export default function Plans() {
  const navigate = useNavigate();
  const [selectedPlan, setSelectedPlan] = useState('Standard');
  const [formData, setFormData] = useState({ fullName: '', phone: '', city: 'Mumbai', platform: 'Zomato' });
  const [loading, setLoading] = useState(false);
  const [aiResult, setAiResult] = useState(null);

  const plans = [
    { name: 'Basic', price: 20, coverage: 300, desc: 'Best for low-risk areas' },
    { name: 'Standard', price: 30, coverage: 500, desc: 'Recommended for daily riders' },
    { name: 'Premium', price: 50, coverage: 800, desc: 'Best for high-risk workers' }
  ];

  const handleSimulateAndSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // 1. Simulate AI Risk
      const riskRes = await fetch('http://localhost:5000/api/simulate-risk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ city: formData.city, platform: formData.platform })
      });
      const riskData = await riskRes.json();
      
      const selectedCoverage = plans.find(p => p.name === selectedPlan).coverage;

      // 2. Signup User
      const signupRes = await fetch('http://localhost:5000/api/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: formData.fullName,
          phone: formData.phone,
          city: formData.city,
          platform: formData.platform,
          plan: selectedPlan,
          pricePerWeek: riskData.recommendedPrice || plans.find(p=>p.name===selectedPlan).price,
          dailyCoverage: selectedCoverage
        })
      });
      const signupData = await signupRes.json();
      
      setAiResult(riskData);
      
      localStorage.setItem('gigshield_user', JSON.stringify(signupData.user || {phone: formData.phone}));
      
      setTimeout(() => navigate('/dashboard'), 3000);
      
    } catch (err) {
      console.error(err);
      alert("Registration failed. Make sure backend is running.");
      setLoading(false);
    }
  };

  return (
    <div className="fade-in">
      <nav className="navbar">
        <div className="logo cursor-pointer" onClick={() => navigate('/')}>
          <Shield size={24} className="text-primary" />
          GigShield AI
        </div>
      </nav>

      <div className="container mt-6 mb-6">
        <h2 className="text-center mb-6">Choose Your Protection</h2>
        
        {loading && !aiResult && (
          <div className="card text-center flex flex-col items-center gap-4 py-8" style={{paddingTop: '3rem', paddingBottom: '3rem'}}>
            <Loader2 size={48} className="text-primary animate-spin" style={{animation: 'spin 1s linear infinite'}}/>
            <h3 className="mt-4">Analyzing your area risk...</h3>
            <p>Our AI is calculating the best premium for your location based on historical data.</p>
          </div>
        )}

        {aiResult && (
          <div className="card text-center flex flex-col gap-4 py-8 fade-in border-success" style={{paddingTop: '3rem', paddingBottom: '3rem'}}>
            <CheckCircle size={48} className="text-success mx-auto mb-2" />
            <h3 className="text-success">You are now protected!</h3>
            <div className="flex justify-center flex-wrap gap-4 mt-4 text-left">
               <div className="bg-gray-50 p-4 rounded-md shadow-sm border" style={{minWidth: '200px'}}>
                 <p className="mb-2"><strong>🌧️ Rain Risk:</strong> {aiResult.rainRisk}</p>
                 <p className="mb-2"><strong>☀️ Heat Risk:</strong> {aiResult.heatRisk}</p>
                 <p><strong>💨 AQI Risk:</strong> {aiResult.aqiRisk}</p>
               </div>
               <div className="bg-blue-50 p-4 rounded-md border border-blue-200" style={{minWidth: '200px'}}>
                 <h4 className="text-primary mb-2 font-bold">Your Personalized Protection Price</h4>
                 <p className="text-2xl font-bold">₹{aiResult.recommendedPrice}/week</p>
                 <p className="text-xs text-muted mt-2 font-semibold">Based on real-time weather & risk data</p>
               </div>
            </div>
            <p className="mt-6 font-bold text-gray-500">Redirecting to your dashboard...</p>
          </div>
        )}

        {!loading && !aiResult && (
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1 flex flex-col gap-4">
              {plans.map(p => (
                <div 
                  key={p.name} 
                  className={`card cursor-pointer transition-all ${selectedPlan === p.name ? 'selected-card shadow-lg' : ''}`}
                  onClick={() => setSelectedPlan(p.name)}
                  style={{
                    border: selectedPlan === p.name ? '2px solid var(--color-primary)' : '1px solid #eee',
                    transform: selectedPlan === p.name ? 'scale(1.02)' : 'none'
                  }}
                >
                  <div className="flex justify-between items-center mb-1">
                    <h3 className="font-bold">{p.name} Plan</h3>
                    <span className="text-xl font-bold text-primary">₹{p.price}/wk</span>
                  </div>
                  <p className="text-xs text-muted mb-2 font-semibold">{p.desc}</p>
                  <p className="text-sm font-medium">Covers ₹{p.coverage}/day income loss</p>
                </div>
              ))}
            </div>

            <div className="flex-1 card shadow-md">
              <h3 className="mb-4">Worker Details</h3>
              <form onSubmit={handleSimulateAndSignup}>
                <div className="input-group">
                  <label>Full Name</label>
                  <input required className="input-field" value={formData.fullName} onChange={e=>setFormData({...formData, fullName: e.target.value})} placeholder="Rahul Kumar" />
                </div>
                <div className="input-group">
                  <label>Phone Number</label>
                  <input required className="input-field" type="tel" value={formData.phone} onChange={e=>setFormData({...formData, phone: e.target.value})} placeholder="9876543210" />
                </div>
                <div className="input-group">
                  <label>City / Area</label>
                  <select className="input-field" value={formData.city} onChange={e=>setFormData({...formData, city: e.target.value})}>
                    <option>Mumbai</option>
                    <option>Delhi</option>
                    <option>Bangalore</option>
                    <option>Chennai</option>
                  </select>
                </div>
                <div className="input-group">
                  <label>Delivery Platform</label>
                  <select className="input-field" value={formData.platform} onChange={e=>setFormData({...formData, platform: e.target.value})}>
                    <option>Zomato</option>
                    <option>Swiggy</option>
                    <option>Zepto</option>
                    <option>Blinkit</option>
                  </select>
                </div>
                <button type="submit" className="btn btn-primary mt-6 w-full text-lg shadow-md">
                  Get Protected Now
                </button>
              </form>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes spin { 100% { transform: rotate(360deg); } }
        .cursor-pointer { cursor: pointer; }
        .bg-gray-50 { background-color: #f9fafb; }
        .bg-blue-50 { background-color: #eff6ff; }
        .border-blue-200 { border-color: #bfdbfe; }
        .p-4 { padding: 1.5rem; }
        .rounded-md { border-radius: 0.5rem; }
        .mx-auto { margin-left: auto; margin-right: auto; }
        .flex-wrap { flex-wrap: wrap; }
        @media (min-width: 768px) {
          .md\\:flex-row { flex-direction: row; }
          .flex-1 { flex: 1 1 0%; }
        }
      `}</style>
    </div>
  );
}
