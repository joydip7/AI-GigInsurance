import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Zap, AlertTriangle, ShieldAlert, CloudRain, Thermometer, CheckCircle } from 'lucide-react';

export default function Admin() {
  const { state, dispatch, processClaim } = useAppContext();
  const [loading, setLoading] = useState(false);

  const handleTrigger = (type) => {
    setLoading(true);
    setTimeout(() => {
      // Step 5 & 6 & 8: Detect Disruption, Calculate Payout (e.g. 100/hr * 3 hrs = 300)
      const calculatedPayout = type === 'Rain' ? 300 : 200;
      
      dispatch({ 
        type: 'TRIGGER_ALERT', 
        payload: { 
          type: type, 
          message: `Heavy ${type} Detected in Koramangala`, 
          estimatedPayout: calculatedPayout 
        } 
      });
      
      // Step 7 & 9: Verification Engine & Automatic Payout processing
      processClaim({ event: type, payout: calculatedPayout });
      
      setLoading(false);
    }, 1500);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '1000px', margin: '0 auto', paddingBottom: '3rem' }}>
      
      <h2 className="text-3xl font-bold">Admin Central Dashboard</h2>

      {/* Top Stats Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="card-white" style={{ display: 'flex', flexDirection: 'column' }}>
          <p className="text-xs font-semibold text-gray-500" style={{ letterSpacing: '0.1em' }}>TOTAL USERS</p>
          <h3 className="text-2xl font-bold" style={{ marginTop: '0.5rem' }}>1,240</h3>
        </div>
        <div className="card-white" style={{ display: 'flex', flexDirection: 'column' }}>
          <p className="text-xs font-semibold text-gray-500" style={{ letterSpacing: '0.1em' }}>ACTIVE POLICIES</p>
          <h3 className="text-2xl font-bold" style={{ color: 'var(--safe)', marginTop: '0.5rem' }}>890</h3>
        </div>
        <div className="card-white" style={{ display: 'flex', flexDirection: 'column' }}>
          <p className="text-xs font-semibold text-gray-500" style={{ letterSpacing: '0.1em' }}>LIVE CLAIMS</p>
          <h3 className="text-2xl font-bold" style={{ color: 'var(--critical)', marginTop: '0.5rem' }}>{state.claims.length + 3}</h3>
        </div>
        <div className="card-white" style={{ display: 'flex', flexDirection: 'column' }}>
          <p className="text-xs font-semibold text-gray-500" style={{ letterSpacing: '0.1em' }}>REVENUE</p>
          <h3 className="text-2xl font-bold" style={{ color: 'var(--accent-blue-dark)', marginTop: '0.5rem' }}>₹78,500</h3>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        
        {/* Left Col: Simulator & Claims */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          <div className="card-white" style={{ background: '#FEF2F2', border: '1px solid #FECACA' }}>
            <h3 className="text-xl font-bold" style={{ color: '#991B1B', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Zap size={24} /> Simulator Engine
            </h3>
            <p className="text-sm" style={{ color: '#991B1B', marginBottom: '1.5rem' }}>Force trigger parametric environmental disruptions across zones to test the Claim & Payout engines.</p>
            
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
              <select style={{ padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid #FECACA', background: '#FFFFFF', flex: 1 }}>
                <option>Koramangala, Bengaluru</option>
                <option>Indiranagar, Bengaluru</option>
                <option>Andheri, Mumbai</option>
              </select>
              <select style={{ padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid #FECACA', background: '#FFFFFF', width: '150px' }}>
                <option>High Intensity</option>
                <option>Critical</option>
              </select>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <button className="btn-black" style={{ background: '#1E3A8A', justifyContent: 'center' }} disabled={loading} onClick={() => handleTrigger('Rain')}>
                <CloudRain size={18} style={{ marginRight: '0.5rem' }}/> Trigger Rain
              </button>
              <button className="btn-black" style={{ background: '#9A3412', justifyContent: 'center' }} disabled={loading} onClick={() => handleTrigger('Heat')}>
                <Thermometer size={18} style={{ marginRight: '0.5rem' }}/> Trigger Heat
              </button>
            </div>
            
            {loading && <p className="text-sm font-semibold" style={{ color: '#991B1B', marginTop: '1rem' }}>Executing Smart Contracts...</p>}
          </div>

          <div className="card-white">
            <h3 className="text-lg font-bold" style={{ marginBottom: '1.5rem' }}>Active Claims Stream</h3>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #E2E8F0', color: 'var(--text-secondary)' }}>
                    <th className="text-xs font-semibold" style={{ padding: '1rem 0' }}>ID</th>
                    <th className="text-xs font-semibold" style={{ padding: '1rem 0' }}>USER</th>
                    <th className="text-xs font-semibold" style={{ padding: '1rem 0' }}>EVENT</th>
                    <th className="text-xs font-semibold" style={{ padding: '1rem 0' }}>STATUS</th>
                    <th className="text-xs font-semibold" style={{ padding: '1rem 0' }}>AMOUNT</th>
                  </tr>
                </thead>
                <tbody>
                  {state.claims.map((claim, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid #F1F5F9' }}>
                      <td className="text-sm font-medium" style={{ padding: '1rem 0' }}>CLM-{900+i}</td>
                      <td className="text-sm" style={{ padding: '1rem 0' }}>Rajan</td>
                      <td className="text-sm" style={{ padding: '1rem 0' }}>{claim.event}</td>
                      <td style={{ padding: '1rem 0' }}>
                        <span style={{ fontSize: '0.75rem', fontWeight: 600, background: '#DCFCE7', color: '#16A34A', padding: '0.25rem 0.5rem', borderRadius: 'var(--radius-pill)' }}>✅ Paid</span>
                      </td>
                      <td className="text-sm font-bold" style={{ padding: '1rem 0' }}>₹{claim.amount}</td>
                    </tr>
                  ))}
                  <tr>
                    <td className="text-sm font-medium" style={{ padding: '1rem 0' }}>CLM-002</td>
                    <td className="text-sm" style={{ padding: '1rem 0' }}>Priya</td>
                    <td className="text-sm" style={{ padding: '1rem 0' }}>Bandh</td>
                    <td style={{ padding: '1rem 0' }}>
                      <span style={{ fontSize: '0.75rem', fontWeight: 600, background: '#FEF9C3', color: '#854D0E', padding: '0.25rem 0.5rem', borderRadius: 'var(--radius-pill)' }}>⏳ Verifying</span>
                    </td>
                    <td className="text-sm font-bold" style={{ padding: '1rem 0' }}>₹500</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Col: Fraud Detection */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="card-white" style={{ background: '#FFF7ED', border: '1px solid #FFEDD5' }}>
            <h3 className="text-lg font-bold" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#9A3412', marginBottom: '1.5rem' }}>
              <ShieldAlert size={20} /> Fraud Detection Engine
            </h3>
            
            <div style={{ background: '#FFFFFF', padding: '1rem', borderRadius: 'var(--radius-md)', borderLeft: '4px solid #F97316', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <AlertTriangle size={16} color="#F97316" />
                <span className="font-bold text-sm">Flagged: User #48</span>
              </div>
              <p className="text-sm text-gray-500">Claimed 3 times in 1 day. Location mismatch detected. Review required.</p>
              <button className="text-xs font-bold" style={{ marginTop: '0.5rem', color: '#EA580C' }}>Review Case →</button>
            </div>

            <div style={{ background: '#FFFFFF', padding: '1rem', borderRadius: 'var(--radius-md)', borderLeft: '4px solid #EAB308' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <AlertTriangle size={16} color="#EAB308" />
                <span className="font-bold text-sm">Review: IP Cluster 9B</span>
              </div>
              <p className="text-sm text-gray-500">Unusually high policy purchases from single IP range.</p>
              <button className="text-xs font-bold" style={{ marginTop: '0.5rem', color: '#CA8A04' }}>View Details →</button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
