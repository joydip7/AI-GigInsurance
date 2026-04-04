import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Bell, Search, CloudRain, ShieldCheck, MapIcon, MessageCircle, AlertTriangle, Zap, CheckCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function Dashboard() {
  const { state, dispatch, processClaim } = useAppContext();
  const navigate = useNavigate();
  const user = state.user || { name: 'Rajan' };
  const [loading, setLoading] = React.useState(false);

  const handleSimulate = async (type) => {
    setLoading(true);
    
    // Simulate Backend API delay
    await new Promise(r => setTimeout(r, 1000));
    
    const calculatedPayout = type === 'Rain' ? 300 : type === 'Heat' ? 200 : 150;

    dispatch({ 
      type: 'TRIGGER_ALERT', 
      payload: { 
        type: type, 
        message: type === 'Demand Drop' ? `Low Demand Detected in Koramangala` : `Severe ${type} Detected in Koramangala`, 
        estimatedPayout: calculatedPayout 
      } 
    });
    
    processClaim({ event: type, payout: calculatedPayout });
    setLoading(false);
  };

  const barData = [
    { name: 'Mon', actual: 400, expected: 500 },
    { name: 'Tue', actual: 600, expected: 650 },
    { name: 'Wed', actual: 450, expected: 450 },
    { name: 'Thu', actual: 700, expected: 600 },
    { name: 'Fri', actual: 800, expected: 850 },
    { name: 'Sat', actual: 950, expected: 900 },
    { name: 'Sun', actual: 850, expected: 800 },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      
      {/* Header Area */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
           <h2 className="text-3xl font-bold">Hello, {user.name}!</h2>
           <p className="text-sm text-gray-500 mt-1">All your policy and payout updates in one place.</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
           <div style={{ background: '#FFFFFF', padding: '0.6rem 1rem', borderRadius: 'var(--radius-pill)', display: 'flex', alignItems: 'center', gap: '0.5rem', width: '280px', boxShadow: 'var(--shadow-sm)' }}>
              <Search size={16} color="var(--text-secondary)" />
              <input type="text" placeholder="Search payouts, zones..." style={{ border: 'none', background: 'transparent', outline: 'none', flex: 1, fontSize: '0.875rem' }} />
           </div>
           <button style={{ position: 'relative', background: '#FFFFFF', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-sm)' }}>
             <Bell size={18} color="var(--text-primary)" />
             <span style={{ position: 'absolute', top: '8px', right: '10px', width: '6px', height: '6px', background: 'var(--critical)', borderRadius: '50%' }}></span>
           </button>
           <img src="https://i.pravatar.cc/100?u=a042581f4e29026704d" alt="Profile" style={{ width: '40px', height: '40px', borderRadius: '50%', boxShadow: 'var(--shadow-sm)' }} />
        </div>
      </header>

      {/* AI STATUS STRIP */}
      <div style={{ background: '#FFFBEB', border: '1px solid #FEF3C7', padding: '0.75rem 1.5rem', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#B45309' }}>
           <Zap size={16} fill="currentColor" />
           <span className="text-sm font-bold">AI Monitoring Active</span>
        </div>
        <div className="text-xs text-gray-500 font-medium">Last scan: 10 sec ago • Tracking: Weather + Traffic + Demand</div>
      </div>

      {/* Main Grid Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.8fr) minmax(0, 1.2fr)', gap: '1.5rem' }}>
        
        {/* LEFT COLUMN */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
           
           {/* BIG BLUE EARNINGS CARD */}
           <div className="card-white blue-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', transition: 'all 0.5s ease', transform: state.claimPipeline === 'PAID' ? 'scale(1.02)' : 'scale(1)' }}>
              <div className="text-xs font-semibold" style={{ color: 'var(--accent-black)', opacity: 0.8, marginBottom: '0.5rem' }}>Today's Earnings</div>
              <div className="text-5xl font-bold" style={{ color: 'var(--accent-black)', marginBottom: '0.25rem' }}>₹{state.wallet.toLocaleString()}</div>
              <div className="text-sm font-medium" style={{ color: 'var(--accent-black)', opacity: 0.8, marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                 Expected today: ₹750 
                 {state.wallet > 480 && <span style={{ background: 'rgba(255,255,255,0.4)', padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.65rem', fontWeight: 700, animation: 'pulse 1s infinite' }}>Protected: ₹{state.wallet - 480} 🛡</span>}
              </div>
              
              <div style={{ marginBottom: '0.5rem' }}>
                 <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.4)', borderRadius: 'var(--radius-pill)', overflow: 'hidden' }}>
                    <div style={{ width: `${Math.min((state.wallet / 750) * 100, 100)}%`, height: '100%', background: 'var(--accent-black)', borderRadius: 'var(--radius-pill)', transition: 'width 1s ease' }}></div>
                 </div>
              </div>
              <div className="text-xs font-medium" style={{ color: 'var(--accent-black)', opacity: 0.7, marginBottom: '2rem' }}>
                 {Math.round((state.wallet / 750) * 100)}% of daily target • <span style={{ opacity: 0.5 }}>{state.wallet >= 750 ? 'Target Reached 🎯' : `₹${750 - state.wallet} shortfall`}</span>
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                 <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                    <button style={{ width: '40px', height: '40px', background: 'var(--accent-black)', color: '#fff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                       <span style={{ fontSize: '1rem', fontWeight: 600 }}>II</span>
                    </button>
                    <span style={{ fontSize: '0.65rem', color: 'var(--accent-black)', opacity: 0.8, fontWeight: 600 }}>Pause</span>
                 </div>
                 <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                    <button onClick={() => navigate('/policy')} style={{ width: '40px', height: '40px', background: 'var(--accent-black)', color: '#fff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                       <ShieldCheck size={18} />
                    </button>
                    <span style={{ fontSize: '0.65rem', color: 'var(--accent-black)', opacity: 0.8, fontWeight: 600 }}>Policy</span>
                 </div>
                 <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                    <button onClick={() => navigate('/map')} style={{ width: '40px', height: '40px', background: 'var(--accent-black)', color: '#fff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                       <MapIcon size={18} />
                    </button>
                    <span style={{ fontSize: '0.65rem', color: 'var(--accent-black)', opacity: 0.8, fontWeight: 600 }}>Zone Map</span>
                 </div>
                 <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                    <button style={{ width: '40px', height: '40px', background: 'var(--accent-black)', color: '#fff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                       <MessageCircle size={18} />
                    </button>
                    <span style={{ fontSize: '0.65rem', color: 'var(--accent-black)', opacity: 0.8, fontWeight: 600 }}>WhatsApp</span>
                 </div>
              </div>
           </div>

           {/* ALERT BANNER */}
           {state.activeAlert && (
           <div className="card-white" style={{ background: state.claimPipeline === 'PAID' ? '#F0FDF4' : '#FFF1F2', border: state.claimPipeline === 'PAID' ? '1px solid #BBF7D0' : '1px solid #FECDD3', padding: '1rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', transition: 'all 0.5s ease' }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                 <div style={{ width: '32px', height: '32px', background: '#FFFFFF', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-sm)' }}>
                    <CloudRain size={16} color={state.claimPipeline === 'PAID' ? "var(--safe)" : "var(--accent-blue-dark)"} />
                 </div>
                 <div>
                    <h4 className="font-bold text-sm" style={{ color: state.claimPipeline === 'PAID' ? '#166534' : '#9F1239' }}>
                       {state.activeAlert.type === 'Rain' ? '🌧 Severe Rain' : state.activeAlert.type === 'Heat' ? '🔥 Extreme Heat' : '📉 Unusual Demand Drop'} Detected (LIVE)
                    </h4>
                    <div className="text-xs mt-1" style={{ color: state.claimPipeline === 'PAID' ? '#15803D' : '#BE123C', fontWeight: 500 }}>
                       Severity: HIGH • Est. loss: ₹{state.activeAlert.estimatedPayout}
                    </div>
                    
                    <div className="text-xs font-bold mt-2" style={{ color: state.claimPipeline === 'PAID' ? '#16A34A' : '#E11D48', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                       {state.claimPipeline === 'VERIFYING' && <span>⚡ Claim Initiated...</span>}
                       {state.claimPipeline === 'PROCESSING' && <span>⚡ Claim Initiated<br/><span style={{ opacity: 0.8 }}>AI Verifying...</span></span>}
                       {state.claimPipeline === 'PAID' && <span>✔ Claim Approved<br/>+₹{state.activeAlert.estimatedPayout} credited to wallet</span>}
                    </div>
                 </div>
              </div>
              {state.claimPipeline !== 'PAID' && <span style={{ fontSize: '0.65rem', fontWeight: 700, color: '#E11D48', border: '1px solid #E11D48', padding: '0.2rem 0.6rem', borderRadius: '4px', letterSpacing: '0.05em', animation: 'pulse 1s infinite' }}>LIVE</span>}
           </div>
           )}

           {/* LINKED PLATFORMS */}
           <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', padding: '0 0.5rem' }}>
                 <h3 className="font-bold text-sm">Linked Platforms</h3>
                 <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent-blue-dark)', cursor: 'pointer' }}>+ Add platform</span>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
                 <div className="card-white" style={{ padding: '1.25rem', boxShadow: '0 4px 15px rgba(0,0,0,0.02)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                       <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: '#F97316', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 'bold' }}>S</div>
                       <span style={{ color: 'var(--text-secondary)' }}>...</span>
                    </div>
                    <div className="text-xs text-gray-500 font-medium">Swiggy</div>
                    <div className="text-lg font-bold">₹2,100</div>
                    <div className="text-xs text-gray-400 mt-1">Last: ₹500/hr</div>
                 </div>
                 
                 <div className="card-white" style={{ padding: '1.25rem', boxShadow: '0 4px 15px rgba(0,0,0,0.02)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                       <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: '#EF4444', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 'bold' }}>Z</div>
                       <span style={{ color: 'var(--text-secondary)' }}>...</span>
                    </div>
                    <div className="text-xs text-gray-500 font-medium">Zomato</div>
                    <div className="text-lg font-bold">₹1,680</div>
                    <div className="text-xs text-gray-400 mt-1">Last: ₹390/hr</div>
                 </div>

                 <div className="card-white" style={{ padding: '1.25rem', boxShadow: '0 4px 15px rgba(0,0,0,0.02)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                       <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: '#8B5CF6', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 'bold' }}>Z</div>
                       <span style={{ color: 'var(--text-secondary)' }}>...</span>
                    </div>
                    <div className="text-xs text-gray-500 font-medium">Zepto</div>
                    <div className="text-lg font-bold">₹840</div>
                    <div className="text-xs text-gray-400 mt-1">Last: ₹180/hr</div>
                 </div>
              </div>
           </div>

           {/* CLAIM ENGINE WIDGET */}
           <div className="card-white" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
              <h3 className="font-bold text-sm" style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                 <Zap size={16} color="var(--accent-black)" /> Claim Engine Pipeline
              </h3>
              
              {!state.claimPipeline ? (
                 <div className="text-sm text-gray-500 font-medium" style={{ background: '#F8FAFC', padding: '1rem', borderRadius: '8px', textAlign: 'center' }}>
                    ✔ No active disruptions in your zone. AI is standing by.
                 </div>
              ) : (
                 <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                       <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: '#22C55E', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <CheckCircle size={14} color="#fff" />
                       </div>
                       <span className="text-sm font-bold">Disruption Detected</span>
                    </div>
                    <div style={{ width: '2px', height: '16px', background: '#E2E8F0', marginLeft: '11px' }}></div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                       <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: state.claimPipeline === 'VERIFYING' ? '#F59E0B' : '#22C55E', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          {state.claimPipeline === 'VERIFYING' ? <span style={{ width: '8px', height: '8px', background: '#fff', borderRadius: '50%', animation: 'pulse 1s infinite' }}></span> : <CheckCircle size={14} color="#fff" />}
                       </div>
                       <span className="text-sm font-bold">{state.claimPipeline === 'VERIFYING' ? 'AI Verifying (Location + Weather)' : 'AI Verified'}</span>
                    </div>
                    <div style={{ width: '2px', height: '16px', background: '#E2E8F0', marginLeft: '11px' }}></div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                       <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: state.claimPipeline === 'PAID' ? '#22C55E' : '#E2E8F0', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.3s' }}>
                          {state.claimPipeline === 'PAID' && <CheckCircle size={14} color="#fff" />}
                       </div>
                       <span className="text-sm font-bold" style={{ color: state.claimPipeline === 'PAID' ? '#000' : '#94A3B8' }}>{state.claimPipeline === 'PAID' ? 'Payout Credited to Wallet' : 'Processing Payout'}</span>
                    </div>
                 </div>
              )}
           </div>
           
        </div>

        {/* RIGHT COLUMN */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
           
           {/* INLINE DEMO BUTTONS */}
           <div className="card-white" style={{ padding: '1.5rem', background: 'linear-gradient(135deg, var(--accent-black) 0%, var(--accent-blue-dark) 100%)', color: '#fff', boxShadow: '0 10px 30px rgba(11, 19, 43, 0.15)', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: '-10%', right: '-10%', width: '150px', height: '150px', background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 70%)', borderRadius: '50%' }}></div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', position: 'relative' }}>
                 <div style={{ background: 'rgba(255,255,255,0.2)', padding: '0.4rem', borderRadius: '50%' }}>
                    <Zap size={16} color="#fff" fill="#fff" />
                 </div>
                 <h3 className="font-bold text-sm" style={{ color: '#fff', letterSpacing: '0.05em' }}>LIVE SIMULATION</h3>
              </div>
              <p className="text-xs mb-4" style={{ color: 'rgba(255,255,255,0.7)', lineHeight: '1.5', position: 'relative' }}>Trigger a dummy parametric disruption in your area to watch the AI process the contract autonomously.</p>
              
              {loading ? (
                 <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#fff', fontSize: '0.875rem', fontWeight: 600, padding: '1.25rem 0' }}>
                    <span style={{ width: '16px', height: '16px', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></span>
                    Synchronizing with Oracle...
                 </div>
              ) : (
                 <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', position: 'relative' }}>
                    <button className="sim-btn" onClick={() => handleSimulate('Rain')} style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)', color: '#fff', padding: '0.6rem 1rem', borderRadius: 'var(--radius-pill)', fontSize: '0.75rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem', border: '1px solid rgba(255,255,255,0.2)', cursor: 'pointer' }}>
                       🌧 Severe Rain
                    </button>
                    <button className="sim-btn" onClick={() => handleSimulate('Heat')} style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)', color: '#fff', padding: '0.6rem 1rem', borderRadius: 'var(--radius-pill)', fontSize: '0.75rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem', border: '1px solid rgba(255,255,255,0.2)', cursor: 'pointer' }}>
                       🔥 Extreme Heat
                    </button>
                    <button className="sim-btn" onClick={() => handleSimulate('Demand Drop')} style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)', color: '#fff', padding: '0.6rem 1rem', borderRadius: 'var(--radius-pill)', fontSize: '0.75rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem', border: '1px solid rgba(255,255,255,0.2)', cursor: 'pointer' }}>
                       📉 Demand Drop
                    </button>
                  </div>
              )}

              {state.claims.length > 0 && !loading && (
                 <button onClick={() => handleSimulate(state.claims[0].event)} style={{ marginTop: '1rem', background: 'transparent', color: '#A5B4FC', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.75rem', fontWeight: 600, border: 'none', cursor: 'pointer', padding: 0 }}>
                    🎬 Replay Last Event
                 </button>
              )}
           </div>

           {/* ZONE SAFETY */}
           <div className="card-white" style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                 <div>
                    <h3 className="font-bold text-sm mb-1">Zone Safety</h3>
                    <p className="text-xs text-gray-500">Koramangala, Bengaluru</p>
                 </div>
                 <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', cursor: 'pointer' }}>Full map {'>'}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1rem', marginBottom: '1rem' }}>
                 <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: '#FBBF24' }}></div>
                 <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: '#FBBF24' }}></div>
                 <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: '#FBBF24' }}></div>
                 <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: '#E2E8F0' }}></div>
                 <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: '#E2E8F0' }}></div>
                 <span className="text-xs font-bold ml-2">3/5</span>
              </div>
              <div style={{ background: '#FEF9C3', color: '#854D0E', padding: '0.4rem 0.75rem', borderRadius: 'var(--radius-pill)', fontSize: '0.65rem', fontWeight: 700, display: 'inline-block' }}>
                 Moderate risk today
              </div>
           </div>

           {/* STATISTICS CHART */}
           <div className="card-white" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                 <h3 className="font-bold text-sm">Statistics</h3>
                 <div style={{ display: 'flex', background: '#F1F5F9', borderRadius: 'var(--radius-pill)', padding: '0.2rem' }}>
                    <button style={{ background: 'var(--accent-black)', color: '#fff', padding: '0.3rem 0.8rem', borderRadius: 'var(--radius-pill)', fontSize: '0.65rem', fontWeight: 600 }}>Weekly</button>
                    <button style={{ background: 'transparent', color: 'var(--text-secondary)', padding: '0.3rem 0.8rem', borderRadius: 'var(--radius-pill)', fontSize: '0.65rem', fontWeight: 600 }}>Monthly</button>
                 </div>
              </div>
              
              <div style={{ height: '200px', width: '100%', marginBottom: '1rem' }}>
                 <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={barData} barGap={2}>
                       <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748B' }} dy={10} />
                       <Tooltip cursor={{fill: '#F8FAFC'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: 'var(--shadow-card)' }} />
                       <Bar dataKey="actual" fill="var(--accent-black)" radius={[4, 4, 0, 0]} barSize={10} />
                       <Bar dataKey="expected" fill="var(--accent-blue-dark)" radius={[4, 4, 0, 0]} barSize={10} opacity={0.6} />
                    </BarChart>
                 </ResponsiveContainer>
              </div>

              <div style={{ display: 'flex', gap: '1rem', fontSize: '0.65rem', color: 'var(--text-secondary)', justifyContent: 'center' }}>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-black)' }}></span> Actual
                 </div>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-blue-dark)', opacity: 0.6 }}></span> Expected
                 </div>
              </div>

              <div style={{ marginTop: '2rem', borderTop: '1px solid #F1F5F9', paddingTop: '1.5rem' }}>
                 <div className="text-xs text-gray-500 font-medium mb-1">Total earnings this week</div>
                 <div className="text-3xl font-bold" style={{ marginBottom: '1rem' }}>₹4,930</div>

                 <div style={{ display: 'flex', gap: '1rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', flex: 1, border: '1px solid #E2E8F0', padding: '0.75rem', borderRadius: '12px' }}>
                       <span style={{ color: 'var(--accent-blue-dark)', fontSize: '0.65rem', fontWeight: 600 }}>✔ Insured</span>
                       <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span className="font-bold text-sm">₹4,930</span>
                          <span style={{ color: 'var(--text-secondary)' }}>↑</span>
                       </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', flex: 1, background: '#FFF1F2', padding: '0.75rem', borderRadius: '12px' }}>
                       <span style={{ color: '#E11D48', fontSize: '0.65rem', fontWeight: 600 }}>$ Premium</span>
                       <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span className="font-bold text-sm">₹580</span>
                          <span style={{ color: 'var(--text-secondary)' }}>↓</span>
                       </div>
                    </div>
                 </div>
              </div>
           </div>

        </div>

      </div>
    </div>
  );
}
