import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Shield, Loader2, CheckCircle2, Search, Bell } from 'lucide-react';

const PLANS = [
  { id: 'basic', name: 'Basic', price: 49, features: ['Theft Coverage', 'Standard App Access', 'AI Risk Forecasting'] },
  { id: 'standard', name: 'Standard', price: 89, features: ['Comprehensive Damage', 'Priority AI Support', 'Basic Weather Alerts'], recommended: true, reasons: ['You work 6-8 PM peak hours', 'Zone has high rain risk', 'Past disruptions detected'] },
  { id: 'premium', name: 'Premium', price: 149, features: ['Total Global Coverage', 'Real-time Environment Guard', 'Instant Claim Payouts'] },
];

export default function Policy() {
  const { dispatch } = useAppContext();
  const navigate = useNavigate();
  const [processing, setProcessing] = useState(false);

  const handleBuy = (plan) => {
    setProcessing(true);
    setTimeout(() => {
      dispatch({
        type: 'BUY_POLICY',
        payload: {
          type: plan.name,
          coverage: plan.id === 'basic' ? 1500 : plan.id === 'standard' ? 3500 : 7000,
          premium: plan.price,
          start: new Date().toISOString(),
          expiry: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
        }
      });
      setProcessing(false);
      navigate('/dashboard');
    }, 2500);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
      
      {/* Header Area */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
         <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', flex: 1 }}>
            <h2 className="text-xl font-bold">Suraksha</h2>
            <div style={{ background: '#FFFFFF', padding: '0.5rem 1rem', borderRadius: 'var(--radius-pill)', display: 'flex', alignItems: 'center', gap: '0.5rem', width: '300px' }}>
               <Search size={16} color="var(--text-secondary)" />
               <input type="text" placeholder="Search policies..." style={{ border: 'none', background: 'transparent', outline: 'none', flex: 1, fontSize: '0.875rem' }} />
            </div>
         </div>
         <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: 500 }}>
            <span style={{ color: 'var(--accent-black)', fontWeight: 600 }}>Policies</span>
            <span>Analytics</span>
            <span>Support</span>
            <button style={{ background: '#FFFFFF', borderRadius: '50%', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
               <Bell size={16} color="var(--text-primary)" />
            </button>
         </div>
      </header>

      {/* Main Content */}
      <div style={{ marginTop: '1rem' }}>
         <h2 className="text-3xl font-bold" style={{ marginBottom: '0.5rem' }}>Coverage & Tiers</h2>
         <p className="text-gray-500" style={{ maxWidth: '600px', marginBottom: '3rem' }}>Intelligent protection tailored to your environmental context. Switch between plans instantly with AI-driven adjustments.</p>

         {/* Plan Cards */}
         <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
            {PLANS.map(plan => (
               <div key={plan.id} className={plan.recommended ? "card-white blue-card" : "card-white"} style={{ display: 'flex', flexDirection: 'column', position: 'relative' }}>
                  {plan.recommended && (
                     <div style={{ position: 'absolute', top: 0, right: '2rem', background: 'var(--accent-black)', color: '#fff', fontSize: '0.65rem', fontWeight: 700, padding: '0.25rem 0.75rem', borderBottomLeftRadius: '8px', borderBottomRightRadius: '8px', letterSpacing: '0.1em' }}>
                        RECOMMENDED
                     </div>
                  )}
                  
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: plan.recommended ? '#FFFFFF' : '#F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                     <Shield size={20} color={plan.recommended ? "var(--accent-blue-dark)" : "var(--text-primary)"} />
                  </div>

                  <h3 className="text-xl font-bold" style={{ marginBottom: '0.25rem' }}>{plan.name}</h3>
                  <div style={{ marginBottom: '2rem' }}>
                     <span className="text-3xl font-bold">₹{plan.price}</span>
                     <span className="text-sm font-medium text-gray-500"> /month</span>
                  </div>

                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1, marginBottom: '2rem' }}>
                     {plan.features.map((f, i) => (
                        <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.875rem' }}>
                           <CheckCircle2 size={16} color={plan.recommended ? "var(--accent-black)" : "var(--accent-blue-dark)"} />
                           {f}
                        </li>
                     ))}
                  </ul>

                  {plan.reasons && (
                     <div style={{ background: 'rgba(255,255,255,0.4)', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', border: '1px solid rgba(255,255,255,0.6)' }}>
                        <div className="text-xs font-bold mb-2" style={{ color: 'var(--accent-black)' }}>Recommended because:</div>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                           {plan.reasons.map((r, i) => (
                              <li key={i} className="text-xs font-medium" style={{ color: 'var(--accent-black)', display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                                 <span style={{ color: 'var(--safe)' }}>✔</span> {r}
                              </li>
                           ))}
                        </ul>
                     </div>
                  )}

                  <button 
                     className={plan.recommended ? "btn-black" : "btn-outline"} 
                     style={{ width: '100%', justifyContent: 'center', border: plan.recommended ? 'none' : 'none', background: plan.recommended ? 'var(--accent-black)' : '#F1F5F9' }}
                     onClick={() => handleBuy(plan)}
                  >
                     {plan.recommended ? 'Upgrade Now' : `Select ${plan.name}`}
                  </button>
               </div>
            ))}
         </div>

         {/* Bottom AI Section */}
         <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '1.5rem' }}>
            
            {/* AI Rate & Simulation */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
               <div className="card-white" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
                  <div style={{ position: 'relative', width: '140px', height: '140px', borderRadius: '50%', background: 'conic-gradient(#E2E8F0 25%, #E2E8F0 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                     {/* Mock Donut representation since standard CSS can't do inner shadow conic perfectly easily */}
                     <div style={{ width: '120px', height: '120px', background: '#FFFFFF', borderRadius: '50%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: 'inset 0 4px 10px rgba(0,0,0,0.05)' }}>
                        <span className="text-xs font-semibold text-gray-500" style={{ letterSpacing: '0.05em' }}>TOTAL PREMIUM</span>
                        <span className="text-3xl font-bold">₹75</span>
                     </div>
                  </div>
                  <h3 className="text-lg font-bold" style={{ marginBottom: '0.5rem' }}>AI-Optimized Rate</h3>
                  <div className="text-xs font-semibold" style={{ background: '#F1F5F9', color: '#334155', padding: '0.4rem 0.8rem', borderRadius: 'var(--radius-pill)', marginTop: '0.5rem', marginBottom: '1rem' }}>
                     Price updated 2 hours ago | Next update in: 4 hrs
                  </div>
                  <p className="text-xs text-gray-500">Your premium is dynamically recalculated based on localized risk signals and your behavior.</p>
               </div>

               <div className="card-white" style={{ background: '#FFF7ED', border: '1px solid #FFEDD5', display: 'flex', flexDirection: 'column' }}>
                  <h3 className="text-md font-bold" style={{ marginBottom: '1rem', color: '#9A3412', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    🔮 Risk-based Simulation
                  </h3>
                  <p className="text-sm text-gray-700" style={{ marginBottom: '1rem' }}>
                    If <strong>Heavy Rain</strong> occurs tomorrow between 4 PM - 9 PM:
                  </p>
                  <div style={{ background: '#FFFFFF', padding: '0.75rem 1rem', borderRadius: '8px', borderLeft: '4px solid #F59E0B' }}>
                    <div className="text-sm font-bold" style={{ color: '#D97706' }}>→ You get ₹300 coverage automatically</div>
                  </div>
               </div>
            </div>

            {/* AI Breakdown */}
            <div className="card-white" style={{ display: 'flex', flexDirection: 'column' }}>
               <h3 className="text-lg font-bold" style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>📊 AI Pricing Breakdown</h3>
               
               <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                     <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ background: '#F1F5F9', width: '32px', height: '32px', borderRadius: '50%' }}></div>
                        <div>
                           <div className="font-semibold text-sm">Base Price</div>
                           <div className="text-xs text-gray-500">FIXED TIER MINIMUM</div>
                        </div>
                     </div>
                     <span className="font-bold">₹50</span>
                  </div>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                     <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ background: '#FEE2E2', width: '32px', height: '32px', borderRadius: '50%', color: '#EF4444', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px' }}>●</div>
                        <div>
                           <div className="font-semibold text-sm">Weather Risk</div>
                           <div className="text-xs text-gray-500">MONSOON ALERT ACTIVE</div>
                        </div>
                     </div>
                     <span className="font-bold" style={{ color: '#EF4444' }}>+₹20</span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                     <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ background: '#FEE2E2', width: '32px', height: '32px', borderRadius: '50%', color: '#EF4444', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px' }}>📍</div>
                        <div>
                           <div className="font-semibold text-sm">Area Risk</div>
                           <div className="text-xs text-gray-500">URBAN TRAFFIC DENSITY</div>
                        </div>
                     </div>
                     <span className="font-bold" style={{ color: '#EF4444' }}>+₹15</span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                     <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ background: '#DBEAFE', width: '32px', height: '32px', borderRadius: '50%', color: 'var(--accent-blue-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px' }}>🔒</div>
                        <div>
                           <div className="font-semibold text-sm">Safe Zone Discount</div>
                           <div className="text-xs text-gray-500">PARKED IN VERIFIED ZONE</div>
                        </div>
                     </div>
                     <span className="font-bold" style={{ color: 'var(--accent-blue-dark)' }}>-₹10</span>
                  </div>
               </div>

               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #E2E8F0', paddingTop: '1.5rem', marginTop: '1rem' }}>
                  <span className="font-bold text-lg">Final Premium</span>
                  <div style={{ textAlign: 'right' }}>
                     <div className="text-2xl font-bold" style={{ color: 'var(--accent-blue-dark)' }}>₹75</div>
                     <div className="text-xs text-gray-500">Adjusted 2 hours ago</div>
                  </div>
               </div>
            </div>

         </div>
      </div>

      {processing && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(248, 250, 252, 0.8)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
           <div className="card-white" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '350px' }}>
              <Loader2 size={48} color="var(--accent-black)" style={{ animation: 'spin 2s linear infinite', marginBottom: '1.5rem' }} />
              <h3 className="text-xl font-bold">Processing Order</h3>
              <p className="text-sm text-gray-500" style={{ marginTop: '0.5rem' }}>Updating transparent blocks...</p>
           </div>
        </div>
      )}
    </div>
  );
}
