import React from 'react';
import { useAppContext } from '../context/AppContext';
import { CloudRain, CheckCircle2, Wallet, Search, Bell, AlertTriangle, Activity } from 'lucide-react';

export default function Claims() {
  const { state } = useAppContext();
  const balance = state.wallet || 12450.00;
  const user = state.user;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '1000px', margin: '0 auto', paddingBottom: '3rem' }}>
      
      {/* Header Area */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
         <div style={{ background: '#FFFFFF', padding: '0.75rem 1.5rem', borderRadius: 'var(--radius-pill)', display: 'flex', alignItems: 'center', gap: '0.75rem', width: '400px', boxShadow: 'var(--shadow-sm)' }}>
            <Search size={16} color="var(--text-secondary)" />
            <input type="text" placeholder="Search claims or transactions..." style={{ border: 'none', background: 'transparent', outline: 'none', flex: 1, fontSize: '0.875rem' }} />
         </div>
         <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <div style={{ position: 'relative' }}>
              <Bell size={20} color="var(--text-primary)" />
              <span style={{ position: 'absolute', top: '-2px', right: '-2px', width: '8px', height: '8px', background: 'var(--critical)', borderRadius: '50%' }}></span>
            </div>
            <img src="https://i.pravatar.cc/100?u=a042581f4e29026704d" alt="Profile" style={{ width: '36px', height: '36px', borderRadius: '50%' }} />
         </div>
      </header>

      {/* LIVE FEED TICKER */}
      <div style={{ background: '#111827', color: '#fff', padding: '0.75rem 1.5rem', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '1rem', overflow: 'hidden', whiteSpace: 'nowrap' }}>
         <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--critical)', color: '#fff', padding: '0.2rem 0.6rem', borderRadius: '4px', fontSize: '0.65rem', fontWeight: 'bold', letterSpacing: '0.05em', zIndex: 10 }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#fff', animation: 'pulse 1.5s infinite' }}></span> LIVE FEED
         </div>
         <div style={{ animation: 'scroll-left 25s linear infinite', display: 'flex', gap: '3rem', fontSize: '0.85rem' }}>
            <span><strong style={{ color: '#FCD34D' }}>Claim #GRD-102:</strong> ₹250 paid to Swiggy rider (Koramangala) - Rain Detected</span>
            <span><strong style={{ color: '#FCD34D' }}>AI Event:</strong> High traffic anomaly detected in Indiranagar</span>
            <span><strong style={{ color: '#FCD34D' }}>Claim #GRD-103:</strong> ₹180 paid to Zomato driver (HSR Layout) - Heatwave</span>
            <span><strong style={{ color: '#FCD34D' }}>System Alert:</strong> Weather API polling interval increased to 5s</span>
         </div>
         <style>
            {`
               @keyframes scroll-left {
                  0% { transform: translateX(100%); }
                  100% { transform: translateX(-100%); }
               }
            `}
         </style>
      </div>

      {/* Main Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '3rem', mt: '1rem', alignItems: 'flex-start' }}>
         
         <div style={{ paddingTop: '2rem' }}>
            <div className="text-xs font-semibold text-gray-500" style={{ letterSpacing: '0.1em', marginBottom: '1rem', textTransform: 'uppercase' }}>CLAIMS INTELLIGENCE</div>
            <h2 className="text-3xl font-bold" style={{ marginBottom: '1.5rem', fontSize: '3rem', lineHeight: 1.1 }}>Seamless Protection.</h2>
            <p className="text-gray-500" style={{ fontSize: '1.125rem', maxWidth: '450px' }}>
               Guardian Overlay automatically detects environmental disruptions. No paperwork, no delays—just immediate coverage when you need it most.
            </p>
         </div>

         {/* Available Balance Card */}
         <div className="card-white" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
               <div className="text-xs font-semibold text-gray-500" style={{ letterSpacing: '0.1em', textTransform: 'uppercase' }}>AVAILABLE BALANCE</div>
               <Wallet size={20} color="var(--accent-blue-dark)" />
            </div>
            
            <div className="text-3xl font-bold" style={{ marginBottom: '0.5rem', fontSize: '2.5rem' }}>₹{balance.toLocaleString('en-IN', {minimumFractionDigits: 2})}</div>
            <div className="text-xs text-gray-500" style={{ marginBottom: '2.5rem' }}>Ready for instant withdrawal</div>

            <button className="btn-black" style={{ width: '100%', justifyContent: 'center' }}>
               Withdraw Funds &rarr;
            </button>
         </div>

      </div>

      {/* Verification Timeline */}
      <div className="card-white" style={{ background: '#EBF0FF', border: 'none', boxShadow: 'none' }}>
         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
            <div>
               <h3 className="text-lg font-bold" style={{ color: 'var(--accent-blue-dark)', marginBottom: '0.25rem' }}>Active Event Verification</h3>
               <p className="text-xs" style={{ color: '#6384DB' }}>Event ID: #GRD-992-B • Heavy Precipitation (Mumbai Metro Area)</p>
            </div>
            <span style={{ background: '#C3D4FE', color: 'var(--text-primary)', padding: '0.5rem 1rem', borderRadius: 'var(--radius-pill)', fontSize: '0.75rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              ✨ AI ENGINE ACTIVE
            </span>
         </div>

         <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', marginTop: '1rem', padding: '0 2rem' }}>
            <div style={{ position: 'absolute', top: '16px', left: '4rem', right: '4rem', height: '2px', background: '#C3D4FE', zIndex: 0 }}></div>
            <div style={{ position: 'absolute', top: '16px', left: '4rem', width: '33%', height: '2px', background: 'var(--accent-black)', zIndex: 1 }}></div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', zIndex: 2 }}>
               <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--accent-black)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><CloudRain size={16}/></div>
               <div style={{ textAlign: 'center' }}>
                  <div className="text-sm font-semibold">Disruption Detected</div>
                  <div className="text-xs" style={{ color: '#6384DB' }}>10:42 AM IST</div>
               </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', zIndex: 2 }}>
               <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--accent-black)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Search size={16}/></div>
               <div style={{ textAlign: 'center' }}>
                  <div className="text-sm font-semibold">AI Verifying</div>
                  <div className="text-xs" style={{ color: '#6384DB' }}>Satellite Analysis</div>
               </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', zIndex: 2, opacity: 0.5 }}>
               <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#C3D4FE', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><CheckCircle2 size={16}/></div>
               <div style={{ textAlign: 'center' }}>
                  <div className="text-sm font-semibold">Approved</div>
                  <div className="text-xs" style={{ color: '#6384DB' }}>Pending Sync</div>
               </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', zIndex: 2, opacity: 0.5 }}>
               <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#C3D4FE', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Wallet size={16}/></div>
               <div style={{ textAlign: 'center' }}>
                  <div className="text-sm font-semibold">Paid</div>
                  <div className="text-xs" style={{ color: '#6384DB' }}>To Wallet</div>
               </div>
            </div>
         </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
         
         {/* Recent Automated Claims */}
         <div className="card-white" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
               <h3 className="text-lg font-bold">Recent Automated Claims</h3>
               <span className="text-sm font-semibold" style={{ color: 'var(--accent-blue-dark)' }}>View All</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
               {state.claims.length > 0 ? (
                 state.claims.map((claim, idx) => (
                   <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingBottom: '1rem', borderBottom: '1px solid #F1F5F9' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                         <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: '#DBEAFE', color: 'var(--accent-blue-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><CloudRain size={20}/></div>
                            <div>
                               <div className="font-semibold text-sm" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                  {claim.event} Disruption
                                  {claim.metrics && <span style={{ background: '#DCFCE7', color: '#166534', padding: '0.1rem 0.4rem', borderRadius: '4px', fontSize: '0.65rem', fontWeight: 'bold' }}>AI Verified ({claim.metrics.confidence})</span>}
                               </div>
                               <div className="text-xs text-gray-500">{new Date(claim.time).toLocaleString([], {month:'short', day:'numeric', hour:'2-digit', minute:'2-digit'})} • {user?.city || 'Bengaluru'}</div>
                            </div>
                         </div>
                         <div style={{ textAlign: 'right' }}>
                            <div className="font-bold text-sm" style={{ color: '#10B981' }}>+ ₹{claim.amount}</div>
                            <div className="text-xs font-semibold" style={{ color: '#16A34A', display: 'flex', alignItems: 'center', gap: '4px', justifyContent: 'flex-end' }}><span style={{ width: '6px', height: '6px', background: '#16A34A', borderRadius: '50%'}}></span> SETTLED</div>
                         </div>
                      </div>
                      
                      {/* AI Metic Explanation */}
                      {claim.metrics && (
                         <div style={{ marginLeft: '4rem', background: '#F8FAFC', border: '1px solid #E2E8F0', padding: '0.75rem', borderRadius: '8px', display: 'flex', gap: '1rem', alignItems: 'center', fontSize: '0.75rem' }}>
                            <Activity size={14} color="var(--text-secondary)" />
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                               <span style={{ fontWeight: 600, color: 'var(--accent-black)' }}>Reason: {claim.metrics.reason}</span>
                               <span style={{ color: 'var(--text-secondary)' }}>Processing Time: {claim.metrics.timeTake} • No human intervention required.</span>
                            </div>
                         </div>
                      )}
                   </div>
                 ))
               ) : (
                 <p className="text-sm text-gray-500 text-center">No recent claims.</p>
               )}
            </div>
         </div>

         {/* Transaction History */}
         <div className="card-white" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
               <h3 className="text-lg font-bold">Transaction History</h3>
               <button style={{ background: '#F1F5F9', border: 'none', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Search size={14} />
               </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                     <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#F1F5F9', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><CheckCircle2 size={16}/></div>
                     <div>
                        <div className="font-semibold text-sm">Premium Deduction</div>
                        <div className="text-xs text-gray-500">Weekly Overlay Subscription</div>
                     </div>
                  </div>
                  <div className="font-bold text-sm" style={{ color: 'var(--critical)' }}>- ₹1,200.00</div>
               </div>

               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                     <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#DBEAFE', color: 'var(--accent-blue-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>+</div>
                     <div>
                        <div className="font-semibold text-sm">Automated Credit</div>
                        <div className="text-xs text-gray-500">Rain Protection Event #442</div>
                     </div>
                  </div>
                  <div className="font-bold text-sm" style={{ color: '#16A34A' }}>+ ₹320.00</div>
               </div>
            </div>
         </div>

      </div>

    </div>
  );
}
