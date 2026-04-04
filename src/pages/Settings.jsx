import React from 'react';
import { Bell, CreditCard, Lock, Smartphone, Globe, CloudRain, MapPin } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const CITIES = [
  { name: 'Bengaluru', coords: [12.92, 77.62] },
  { name: 'Mumbai', coords: [19.0760, 72.8777] },
  { name: 'Delhi', coords: [28.6139, 77.2090] },
  { name: 'Hyderabad', coords: [17.3850, 78.4867] },
  { name: 'Chennai', coords: [13.0827, 80.2707] }
];

export default function Settings() {
  const { state, dispatch } = useAppContext();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '1000px', margin: '0 auto', paddingBottom: '3rem' }}>
      
      <header>
         <h2 className="text-3xl font-bold">Preferences</h2>
         <p className="text-gray-500 mt-1">Manage notifications, automation triggers, and account security.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 2fr)', gap: '2rem' }}>
         
         {/* SIDE NAV */}
         <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <button className="text-sm font-bold" style={{ textAlign: 'left', padding: '0.75rem 1rem', background: 'var(--accent-black)', color: '#fff', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
               <Bell size={16} /> Notifications & AI Alerts
            </button>
            <button className="text-sm font-medium" style={{ textAlign: 'left', padding: '0.75rem 1rem', background: 'transparent', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
               <CreditCard size={16} /> Automated Payouts
            </button>
            <button className="text-sm font-medium" style={{ textAlign: 'left', padding: '0.75rem 1rem', background: 'transparent', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
               <Lock size={16} /> Security & Privacy
            </button>
            <button className="text-sm font-medium" style={{ textAlign: 'left', padding: '0.75rem 1rem', background: 'transparent', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
               <Smartphone size={16} /> Connected APIs
            </button>
         </div>

         {/* CONTENT AREA */}
         <div className="card-white" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            
            {/* CITY SELECTOR */}
            <div>
               <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <MapPin size={18} color="var(--accent-blue-dark)" /> Primary Coverage Zone
               </h3>
               <div style={{ background: '#F8FAFC', padding: '1rem', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
                  <p className="text-sm text-gray-500 mb-3">Select the city where you operate. Your parametric policies and map logic will automatically sync.</p>
                  <select 
                     value={state.user?.city || 'Bengaluru'}
                     onChange={(e) => {
                       const selected = CITIES.find(c => c.name === e.target.value);
                       if (selected) {
                         dispatch({ type: 'SET_CITY', payload: { city: selected.name, coordinates: selected.coords } });
                       }
                     }}
                     style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '0.875rem', fontWeight: 600, outline: 'none' }}
                  >
                     {CITIES.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
                  </select>
               </div>
            </div>

            <div style={{ height: '1px', background: '#E2E8F0' }}></div>

            <div>
               <h3 className="text-lg font-bold mb-4">Algorithmic Push Alerts</h3>
               
               <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                     <div>
                        <div className="font-semibold text-sm">Pre-emptive Weather Alerts</div>
                        <div className="text-xs text-gray-500">Get notified 2 hours before a high-risk event impacts your zone.</div>
                     </div>
                     <div style={{ width: '40px', height: '24px', background: 'var(--accent-blue-dark)', borderRadius: '12px', position: 'relative' }}>
                        <div style={{ position: 'absolute', top: '2px', right: '2px', width: '20px', height: '20px', background: '#fff', borderRadius: '50%' }}></div>
                     </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                     <div>
                        <div className="font-semibold text-sm">Instant Payout Notifications</div>
                        <div className="text-xs text-gray-500">Receive SMS and Push when Suraksha triggers a payout.</div>
                     </div>
                     <div style={{ width: '40px', height: '24px', background: 'var(--accent-blue-dark)', borderRadius: '12px', position: 'relative' }}>
                        <div style={{ position: 'absolute', top: '2px', right: '2px', width: '20px', height: '20px', background: '#fff', borderRadius: '50%' }}></div>
                     </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                     <div>
                        <div className="font-semibold text-sm">Dynamic Premium Updates</div>
                        <div className="text-xs text-gray-500">Alerts when your personalized premium drops based on good TrustKarma.</div>
                     </div>
                     <div style={{ width: '40px', height: '24px', background: '#E2E8F0', borderRadius: '12px', position: 'relative' }}>
                        <div style={{ position: 'absolute', top: '2px', left: '2px', width: '20px', height: '20px', background: '#fff', borderRadius: '50%' }}></div>
                     </div>
                  </div>
               </div>
            </div>

            <div style={{ height: '1px', background: '#E2E8F0' }}></div>

            <div>
               <h3 className="text-lg font-bold mb-4">Coverage Sensitivity</h3>
               
               <div style={{ background: '#F8FAFC', padding: '1.5rem', borderRadius: '8px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                     <div className="font-semibold text-sm" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <CloudRain size={16} /> Rain Disruption Threshold
                     </div>
                     <span className="font-bold text-sm" style={{ color: 'var(--accent-blue-dark)' }}>&gt; 15mm / HR</span>
                  </div>
                  <input type="range" min="5" max="30" defaultValue="15" style={{ width: '100%', accentColor: 'var(--accent-blue-dark)' }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', fontSize: '0.65rem', color: 'var(--text-secondary)' }}>
                     <span>High Sensitivity (Higher Premium)</span>
                     <span>Low Sensitivity (Lower Premium)</span>
                  </div>
               </div>
            </div>

         </div>
      </div>
    </div>
  );
}
