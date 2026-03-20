import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, CloudRain, Sun, Wind, Ban, Info, Bell, IndianRupee, MapPin, Search, Calendar, CheckCircle } from 'lucide-react';

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [claims, setClaims] = useState([]);
  const [activeRisk, setActiveRisk] = useState(null);
  const [loadingAction, setLoadingAction] = useState(null);

  // Mock analytics data
  const analytics = {
    daysWorked: 4,
    daysAffected: claims.length,
    coverageRemaining: 5,
  };

  useEffect(() => {
    const saved = localStorage.getItem('gigshield_user');
    if (saved) {
      const parsed = JSON.parse(saved);
      // Fetch fresh user data
      fetch(`http://localhost:5000/api/user/${parsed.phone}`)
        .then(res => res.json())
        .then(data => {
            if(data.error) throw new Error();
            setUser(data);
        })
        .catch(() => setUser(parsed));
    } else {
      navigate('/plans');
    }
  }, [navigate]);

  const handleSimulate = async (type) => {
    // Claim only triggers if:
    // 1. External data confirms event
    // 2. User location matches
    // 3. No duplicate claim today
    if (claims.length >= 1) return alert('Daily claim limit reached for safety. Click Reset Demo.');
    
    // Allow simulation even if user is not fully registered in DB
    setLoadingAction(type);
    setActiveRisk(type);

    try {
      const res = await fetch('http://localhost:5000/api/trigger-claim', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user?._id || 'mock_id_123', disruptionType: type })
      });
      const data = await res.json();
      
      if (res.ok) {
        setUser(prev => ({ ...prev, earningsProtected: data.newEarnings }));
        setClaims(prev => [data.claim, ...prev]);
      } else {
        throw new Error("Backend non-ok response");
      }
    } catch(e) {
      console.error("Backend error, falling back to local simulation:", e);
      // Even if backend completely fails, simulate frontend success for the demo
      const coverage = user?.dailyCoverage || 500;
      const newEarnings = (user?.earningsProtected || 0) + coverage;
      setUser(prev => ({ ...prev, earningsProtected: newEarnings }));
      setClaims(prev => [{ disruptionType: type, amount: coverage, triggerDate: new Date() }, ...prev]);
    }
    setLoadingAction(null);
  };

  const getRiskColor = (type) => activeRisk === type ? 'var(--color-danger)' : 'var(--color-text-main)';
  const getRiskBg = (type) => activeRisk === type ? 'var(--color-danger-light)' : '#ffffff';

  if (!user) return <div className="p-8 text-center text-primary font-bold">Loading Dashboard...</div>;

  return (
    <div className="fade-in pb-8">
      {/* Navbar */}
      <nav className="navbar flex-col items-start gap-2" style={{position: 'sticky', top: 0, zIndex: 50, boxShadow: 'var(--shadow-sm)'}}>
        <div className="container flex justify-between items-center w-full pb-2">
            <div className="logo cursor-pointer" onClick={() => navigate('/')}>
            <Shield size={28} className="text-primary" /> 
            <span style={{color: 'var(--color-text-main)'}}>GigShield</span> <span className="text-primary">Dashboard</span>
            </div>
            <div className="flex gap-4 items-center">
            <span style={{color:'red', fontWeight: 'bold'}} className="animate-pulse hidden-mobile flex items-center gap-1">🔴 Live Monitoring Active</span>
            <button className="badge badge-primary cursor-pointer border-none px-3 py-1.5" onClick={() => window.location.reload()}>🔄 Reset Demo</button>
            <span className="font-bold hidden-mobile">{user.fullName || 'Worker'}</span>
            <button className="badge badge-danger cursor-pointer border-none px-4 py-2 hidden-mobile" onClick={() => {
                localStorage.clear();
                navigate('/');
            }}>Logout</button>
            </div>
        </div>
        <div className="container w-full text-center">
             <p className="text-sm text-primary font-semibold">Your income is protected in real-time by AI monitoring environmental risks.</p>
        </div>
      </nav>

      <div className="container mt-6">
        
        {/* Top Summary Cards (4 cols) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="card text-center flex flex-col items-center justify-center py-6">
            <h4 className="text-muted">Active Plan</h4>
            <h2 className="text-primary mt-2">{user.plan || 'Standard'}</h2>
            <p className="text-sm mt-1 text-muted">₹{user.dailyCoverage}/day covered</p>
          </div>
          
          <div className="card text-center relative overflow-hidden py-6" style={{boxShadow: '0 0 0 2px var(--color-success-light)'}}>
            <h4 className="text-muted">Earnings Protected</h4>
            <h2 className="text-success mt-2 flex items-center justify-center text-3xl font-bold">
               <IndianRupee size={28}/>{user.earningsProtected || 0}
            </h2>
            <p className="text-sm mt-1 text-muted">Total income saved.</p>
          </div>
          
          <div className="card text-center py-6 flex flex-col items-center justify-center" style={{border: '1px solid var(--color-danger-light)'}}>
            <h4 className="text-muted">Premium Paid (Weekly Cut)</h4>
            <h2 className="text-danger mt-2 flex items-center justify-center text-3xl font-bold">
               - <IndianRupee size={28}/>{user.pricePerWeek || 30}
            </h2>
            <div className="badge badge-success mt-4 inline-block text-sm px-3 py-1 border-none bg-green-50 text-success">Active & Deducted</div>
          </div>
          
          <div className="card text-center py-6">
            <h4 className="text-muted"><Calendar size={18} className="inline mr-1"/> Coverage Timer</h4>
            <h2 className="text-2xl font-bold mt-2">{analytics.coverageRemaining} Days Left</h2>
            <button className="btn btn-primary mt-3 py-2 text-sm">Renew Plan</button>
          </div>
        </div>

        {/* Risk Monitoring */}
        <h3 className="mb-4 flex items-center gap-2 text-xl"><Info size={24} className="text-primary"/> Live Area Risk Monitoring</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="card flex flex-col items-center gap-3 text-center py-6" style={{background: getRiskBg('Rain'), color: getRiskColor('Rain'), transition: 'all 0.3s'}}>
            <CloudRain size={40} />
            <h4 className="font-bold text-lg">Heavy Rain</h4>
            <span className="badge mt-2 px-4 py-1" style={{background: 'var(--color-bg)', color: getRiskColor('Rain'), border: '1px solid currentColor'}}>{activeRisk === 'Rain' ? 'HIGH RISK' : 'Normal'}</span>
          </div>
          <div className="card flex flex-col items-center gap-3 text-center py-6" style={{background: getRiskBg('Heat'), color: getRiskColor('Heat'), transition: 'all 0.3s'}}>
            <Sun size={40} />
            <h4 className="font-bold text-lg">Extreme Heat</h4>
            <span className="badge mt-2 px-4 py-1" style={{background: 'var(--color-bg)', color: getRiskColor('Heat'), border: '1px solid currentColor'}}>{activeRisk === 'Heat' ? 'HIGH RISK' : 'Normal'}</span>
          </div>
          <div className="card flex flex-col items-center gap-3 text-center py-6" style={{background: getRiskBg('Pollution'), color: getRiskColor('Pollution'), transition: 'all 0.3s'}}>
            <Wind size={40} />
            <h4 className="font-bold text-lg">High AQI</h4>
            <span className="badge mt-2 px-4 py-1" style={{background: 'var(--color-bg)', color: getRiskColor('Pollution'), border: '1px solid currentColor'}}>{activeRisk === 'Pollution' ? 'HIGH RISK' : 'Normal'}</span>
          </div>
          <div className="card flex flex-col items-center gap-3 text-center py-6" style={{background: getRiskBg('Curfew'), color: getRiskColor('Curfew'), transition: 'all 0.3s'}}>
            <Ban size={40} />
            <h4 className="font-bold text-lg">Curfew / Strike</h4>
            <span className="badge mt-2 px-4 py-1" style={{background: 'var(--color-bg)', color: getRiskColor('Curfew'), border: '1px solid currentColor'}}>{activeRisk === 'Curfew' ? 'HIGH RISK' : 'Normal'}</span>
          </div>
        </div>

        {/* Simulation Buttons - Full Width */}
        <div className="card mb-6 py-6" style={{background: 'var(--color-primary-light)', border: '1px solid var(--color-primary)'}}>
          <h3 className="mb-4 text-center text-primary text-xl font-bold">🎮 Try Live Simulation</h3>
          <p className="text-center text-sm text-primary mb-4 font-semibold">See how AI detects disruptions and pays automatically</p>
          <div className="flex flex-wrap gap-4 justify-center">
            {['Rain', 'Heat', 'Pollution', 'Curfew'].map(type => (
              <button 
                key={type}
                className="btn btn-primary shadow-md text-lg px-8 py-3" 
                style={{width: 'auto', background: activeRisk === type ? 'var(--color-danger)' : 'var(--color-primary)'}}
                onClick={() => handleSimulate(type)}
                disabled={loadingAction === type}
              >
                {loadingAction === type ? 'Sending Signal...' : `Simulate ${type}`}
              </button>
            ))}
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Column (Analytics, Fraud, Map) */}
          <div className="lg:col-span-1 flex flex-col gap-6">
             {/* Weekly Analytics - Enhanced */}
             <div className="card shadow-md border-0 bg-white">
               <h3 className="mb-4 text-lg font-bold flex items-center gap-2"><span className="text-primary">📈</span> Weekly Analytics</h3>
               
               <div className="flex justify-between items-center mb-2">
                 <span className="text-muted text-sm font-semibold">Days Worked</span>
                 <span className="font-bold text-lg text-gray-800">4 / 7</span>
               </div>
               <div className="w-full bg-gray-100 rounded-full h-2 mb-4">
                 <div className="bg-primary h-2 rounded-full" style={{width: '57%'}}></div>
               </div>

               <div className="flex justify-between items-center mb-2">
                 <span className="text-muted text-sm font-semibold">Days Affected</span>
                 <span className="font-bold text-lg" style={{color: claims.length > 0 ? 'var(--color-danger)' : 'var(--color-text-main)'}}>{claims.length}</span>
               </div>
               <div className="w-full bg-gray-100 rounded-full h-2 mb-4">
                 <div className="bg-danger h-2 rounded-full transition-all" style={{width: `${Math.min(claims.length * 20, 100)}%`}}></div>
               </div>

               <div className="flex justify-between items-center mb-2">
                 <span className="text-muted text-sm font-semibold">Claims Triggered</span>
                 <span className="font-bold text-lg text-success">{claims.length}</span>
               </div>
               <div className="w-full bg-gray-100 rounded-full h-2">
                 <div className="bg-success h-2 rounded-full transition-all" style={{width: `${Math.min(claims.length * 20, 100)}%`}}></div>
               </div>
             </div>

             {/* Fraud Detection - Enhanced */}
             <div className="card shadow-md border-0 bg-white">
               <h3 className="mb-4 text-lg font-bold flex items-center gap-2"><Search size={20} className="text-primary"/> AI Fraud Detection</h3>
               <div className="flex flex-col gap-3">
                 <div className="flex items-center gap-4 p-4 bg-green-50 rounded-xl border border-green-100 relative overflow-hidden">
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-success"></div>
                    <div className="bg-white p-2 rounded-full shadow-sm">
                      <CheckCircle className="text-success" size={24}/>
                    </div>
                    <div>
                        <h4 className="font-bold text-sm text-gray-800">GPS Validated</h4>
                        <p className="text-xs text-muted mt-0.5">Location matches active zone</p>
                    </div>
                 </div>
                 
                 <div className="flex items-center gap-4 p-4 bg-green-50 rounded-xl border border-green-100 relative overflow-hidden">
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-success"></div>
                    <div className="bg-white p-2 rounded-full shadow-sm">
                      <Shield className="text-success" size={24}/>
                    </div>
                    <div>
                        <h4 className="font-bold text-sm text-gray-800">Activity Normal</h4>
                        <p className="text-xs text-muted mt-0.5">No duplicate patterns detected</p>
                    </div>
                 </div>
               </div>
             </div>

             {/* Risk Map - Enhanced Animation */}
             <div className="card shadow-md border-0 p-0 flex flex-col overflow-hidden relative" style={{minHeight: '260px'}}>
               <div className="p-4 bg-white z-10 relative border-b border-gray-100">
                 <h3 className="text-lg font-bold flex items-center gap-2"><MapPin size={20} className="text-danger"/> Area Risk Map ({user.city})</h3>
                 <p className="text-xs font-bold mt-2" style={{color: activeRisk ? 'var(--color-danger)' : 'var(--color-success)'}}>📍 Current Zone: {activeRisk ? `High Risk (${activeRisk.toUpperCase()} Active)` : 'Safe Zone'}</p>
               </div>
               
               <div className="relative flex-1 bg-gray-100 overflow-hidden" style={{minHeight: '220px'}}>
                   <div style={{position: 'absolute', inset: 0, backgroundImage: 'url("https://www.transparenttextures.com/patterns/cubes.png"), linear-gradient(to bottom right, #f0fdf4, #eff6ff)', opacity: 0.8}}></div>
                   
                   <div className="radar-sweep"></div>
                   
                   <div className={`transition-all duration-500 absolute rounded-full ${activeRisk ? 'bg-danger animate-pulse opacity-40' : 'bg-success opacity-20'}`} style={{top: '20%', left: '30%', width: activeRisk ? '120px' : '90px', height: activeRisk ? '120px' : '90px', filter: 'blur(8px)'}}></div>
                   
                   <div className="absolute flex flex-col items-center" style={{top: '40%', left: '45%', transform: 'translate(-50%, -50%)', zIndex: 20}}>
                      <div className={`w-4 h-4 rounded-full border-2 border-white shadow-md ${activeRisk ? 'bg-danger animate-bounce' : 'bg-success'}`}></div>
                      <div className="mt-1 bg-white text-xs px-2 py-0.5 rounded shadow-sm font-bold text-gray-700">You</div>
                   </div>

                   <div className="absolute flex flex-col items-center" style={{top: '65%', left: '70%', transform: 'translate(-50%, -50%)', zIndex: 10}}>
                      <div className="w-3 h-3 rounded-full bg-danger border border-white shadow-sm opacity-80"></div>
                   </div>
                   
                   <div className="absolute bottom-3 right-3 bg-white-90 backdrop-blur p-2 rounded-lg shadow-md text-xs border border-gray-100 z-10">
                       <div className="flex items-center gap-2 mb-1.5"><span className="inline-block w-2.5 h-2.5 bg-danger rounded-full animate-pulse"></span> <span className="font-semibold">High Risk Zone</span></div>
                       <div className="flex items-center gap-2"><span className="inline-block w-2.5 h-2.5 bg-success rounded-full"></span> <span className="font-semibold">Safe Zone</span></div>
                   </div>
               </div>
             </div>
          </div>

          {/* Right Column (Claims & Insights) */}
          <div className="lg:col-span-2 flex flex-col gap-6">
             {/* Timeline / Claims */}
             <div className="card flex-1">
                <h3 className="mb-4 flex items-center gap-2 text-xl"><Shield size={24} className="text-success"/> Auto-Claim Timeline</h3>
                {claims.length === 0 ? (
                <div className="text-center text-muted py-12 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                    <CheckCircle size={48} className="mx-auto text-gray-300 mb-4"/>
                    <h4 className="text-lg">No disruptions detected today.</h4>
                    <p className="mt-2 text-sm">You're safe! Click a simulation button above to test the parametric claim trigger.</p>
                </div>
                ) : (
                <div className="flex flex-col gap-4">
                    {claims.map((claim, idx) => (
                    <div key={idx} className="border-l-4 border-success pl-5 py-4 fade-in shadow-sm relative bg-white border border-gray-100 rounded-r-lg">
                        <div className="flex justify-between items-center mb-1">
                        <h4 className="font-bold text-lg">{claim.disruptionType === 'Heat' ? '🌡️ Extreme Heat' : claim.disruptionType === 'Rain' ? '🌧️ Heavy Rain' : '😷 High Pollution'} Detected (AI Trigger)</h4>
                        <span className="text-success font-bold text-2xl">+₹{claim.amount}</span>
                        </div>
                        <p className="text-xs text-muted mb-3 font-semibold">Claim triggered automatically using verified weather data</p>
                        <div className="text-sm flex flex-wrap gap-3 items-center w-full mb-3">
                        <span className="badge badge-danger text-xs border-none py-1.5 px-3">1. Event Detected</span> <span className="text-muted text-lg">→</span> 
                        <span className="badge badge-primary text-xs border-none py-1.5 px-3">2. AI Validation</span> <span className="text-muted text-lg">→</span> 
                        <span className="badge badge-success text-xs border-none py-1.5 px-3">3. Claim Approved & Paid</span>
                        </div>
                        <div className="mt-1 bg-yellow-50 text-yellow-800 text-xs font-bold p-2.5 rounded-lg w-full" style={{background: '#fefce8', color: '#854d0e', border: '1px solid #fef08a'}}>💡 You earned 10x value from your plan!</div>
                        <div className="absolute right-4 bottom-4 text-xs text-muted font-mono">{new Date(claim.triggerDate).toLocaleTimeString()}</div>
                    </div>
                    ))}
                </div>
                )}
             </div>

             {/* AI Insights & Predictions */}
             <div className="card">
               <h3 className="mb-4 flex items-center gap-2 text-xl"><Bell size={24} className="text-primary"/> AI Predictions & Insights</h3>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div className="p-4 bg-blue-50 rounded-lg border border-blue-100" style={{minHeight: '120px'}}>
                   <h4 className="flex items-center gap-2 font-bold mb-2 text-primary"><Sun size={18}/> Tomorrow's Forecast</h4>
                   <p className="text-sm text-blue-800">
                     There is a <strong className="text-danger">65% chance</strong> of extreme heat in {user.city} between 2 PM and 5 PM. Your {user.plan} plan covers extreme heat conditions.
                   </p>
                 </div>
                 <div className="p-4 bg-gray-50 rounded-lg border border-gray-200" style={{minHeight: '120px'}}>
                   <h4 className="flex items-center gap-2 font-bold mb-2 text-muted"><IndianRupee size={18}/> ROI / Net Benefit</h4>
                   <p className="text-sm text-gray-600 mb-2">
                     You paid <strong className="text-danger">₹{user.pricePerWeek || 30}</strong> for your plan.
                   </p>
                   <p className="text-sm text-gray-600">
                     With <strong className="text-success">₹{user.earningsProtected || 0}</strong> in payouts, your net savings are <strong className="text-primary font-bold text-lg">₹{(user.earningsProtected || 0) - (user.pricePerWeek || 30)}</strong>!
                   </p>
                 </div>
               </div>
             </div>
          </div>

        </div>
      </div>

      <style>{`
        .grid { display: grid; }
        .grid-cols-1 { grid-template-columns: repeat(1, minmax(0, 1fr)); }
        .grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        @media (min-width: 768px) {
          .md\\:grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .md\\:grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
          .md\\:grid-cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
          .hidden-mobile { display: block; }
        }
        @media (min-width: 1024px) {
          .lg\\:grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
          .lg\\:grid-cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
          .lg\\:col-span-1 { grid-column: span 1 / span 1; }
          .lg\\:col-span-2 { grid-column: span 2 / span 2; }
        }
        @media (max-width: 767px) {
           .hidden-mobile { display: none; }
        }
        .container { max-width: 1400px; margin: 0 auto; padding: 0 1.5rem; }
        .inline-block { display: inline-block; }
        .bg-blue-50 { background-color: #eff6ff; }
        .bg-red-50 { background-color: #fef2f2; }
        .bg-white { background-color: #ffffff; }
        .bg-gray-50 { background-color: #f9fafb; }
        .bg-gray-100 { background-color: #f3f4f6; }
        .rounded-md { border-radius: 0.375rem; }
        .rounded-lg { border-radius: 0.5rem; }
        .rounded-r-lg { border-top-right-radius: 0.5rem; border-bottom-right-radius: 0.5rem; }
        .rounded-full { border-radius: 9999px; }
        .text-xs { font-size: 0.75rem; }
        .text-sm { font-size: 0.875rem; }
        .text-lg { font-size: 1.125rem; }
        .text-xl { font-size: 1.25rem; }
        .text-2xl { font-size: 1.5rem; }
        .text-3xl { font-size: 1.875rem; }
        .text-blue-800 { color: #1e40af; }
        .text-gray-600 { color: #4b5563; }
        .pl-5 { padding-left: 1.25rem; }
        .py-1\\.5 { padding-top: 0.375rem; padding-bottom: 0.375rem; }
        .py-3 { padding-top: 0.75rem; padding-bottom: 0.75rem; }
        .py-4 { padding-top: 1rem; padding-bottom: 1rem; }
        .py-6 { padding-top: 1.5rem; padding-bottom: 1.5rem; }
        .py-12 { padding-top: 3rem; padding-bottom: 3rem; }
        .px-3 { padding-left: 0.75rem; padding-right: 0.75rem; }
        .px-4 { padding-left: 1rem; padding-right: 1rem; }
        .px-8 { padding-left: 2rem; padding-right: 2rem; }
        .border-l-4 { border-left-width: 4px; border-left-style: solid;}
        .border-b { border-bottom-width: 1px; }
        .border-none { border: none; }
        .border-dashed { border-style: dashed; }
        .border-success { border-color: var(--color-success); border-left-color: var(--color-success); }
        .border { border-width: 1px; }
        .border-gray-100 { border-color: #f3f4f6; }
        .border-gray-200 { border-color: #e5e7eb; }
        .border-gray-300 { border-color: #d1d5db; }
        .border-blue-100 { border-color: #dbeafe; }
        .cursor-pointer { cursor: pointer; }
        .overflow-hidden { overflow: hidden; }
        .relative { position: relative; }
        .absolute { position: absolute; }
        .inset-0 { top: 0; right: 0; bottom: 0; left: 0; }
        .font-semibold { font-weight: 600; }
        .font-mono { font-family: monospace; }
        .flex-wrap { flex-wrap: wrap; }
        .max-w-xs { max-width: 20rem; }
        .w-full { width: 100%; }
        .bg-danger { background-color: var(--color-danger); }
        .bg-success { background-color: var(--color-success); }
        .opacity-20 { opacity: 0.2; }
        
        /* New Animated Enhancements */
        .bg-green-50 { background-color: #f0fdf4; }
        .border-green-100 { border-color: #dcfce7; }
        .text-gray-800 { color: #1f2937; }
        .text-gray-700 { color: #374151; }
        .shadow-md { box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06); }
        .rounded-xl { border-radius: 0.75rem; }
        .backdrop-blur { backdrop-filter: blur(4px); }
        .bg-white-90 { background-color: rgba(255,255,255,0.9); }
        .z-10 { z-index: 10; }
        .animate-pulse { animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
        .animate-bounce { animation: bounce 1s infinite; }
        .duration-500 { transition-duration: 500ms; }
        .flex-1 { flex: 1; }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: .5; }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(-30%); animation-timing-function: cubic-bezier(0.8,0,1,1); }
          50% { transform: none; animation-timing-function: cubic-bezier(0,0,0.2,1); }
        }
        
        .radar-sweep {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 200%;
          height: 200%;
          background: conic-gradient(from 0deg at 50% 50%, rgba(29, 78, 216, 0) 0deg, rgba(29, 78, 216, 0.05) 60deg, rgba(29, 78, 216, 0.3) 360deg);
          transform-origin: center center;
          animation: sweep 4s linear infinite;
          margin-top: -100%;
          margin-left: -100%;
          pointer-events: none;
        }
        @keyframes sweep {
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
