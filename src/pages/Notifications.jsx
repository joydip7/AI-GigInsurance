import React from 'react';
import { useAppContext } from '../context/AppContext';
import { AlertCircle, CheckCircle2, ShieldCheck, CloudRain } from 'lucide-react';

export default function Notifications() {
  const { state } = useAppContext();

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h2 style={{ marginBottom: '2rem' }}>Notifications</h2>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        
        {state.activeAlert && (
          <div className="card" style={{ background: 'var(--error-cont)', border: '1px solid rgba(186,26,26,0.1)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
              <CloudRain color="var(--error)" size={20} />
              <h4 style={{ margin: 0, color: 'var(--error)' }}>[New] Rain Warning — Koramangala</h4>
              <span style={{ marginLeft: 'auto', fontSize: '0.75rem', color: 'var(--error)' }}>Just now</span>
            </div>
            <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--error)' }}>{state.activeAlert.message}</p>
          </div>
        )}

        {state.claims.length > 0 && (
          <div className="card" style={{ background: 'var(--secondary-cont)', border: '1px solid rgba(0,108,73,0.1)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
              <CheckCircle2 color="var(--secondary)" size={20} />
              <h4 style={{ margin: 0, color: 'var(--secondary)' }}>[New] Claim Approved</h4>
              <span style={{ marginLeft: 'auto', fontSize: '0.75rem', color: 'var(--secondary)' }}>2 min ago</span>
            </div>
            <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--secondary)' }}>₹{state.claims[0].amount} credited. Rain disruption verified.</p>
          </div>
        )}

        <div className="card" style={{ opacity: 0.7 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
            <AlertCircle color="var(--tertiary)" size={20} />
            <h4 style={{ margin: 0, color: 'var(--text-primary)' }}>AQI Alert — Moderate Risk</h4>
            <span style={{ marginLeft: 'auto', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>1 hr ago</span>
          </div>
          <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Area AQI 150. Consider limiting outdoor time.</p>
        </div>

        {state.policy && (
          <div className="card" style={{ opacity: 0.7 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
              <ShieldCheck color="var(--primary)" size={20} />
              <h4 style={{ margin: 0, color: 'var(--text-primary)' }}>Policy Activated</h4>
              <span style={{ marginLeft: 'auto', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Today</span>
            </div>
            <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Coverage active until {new Date(state.policy.expiry).toLocaleDateString()}.</p>
          </div>
        )}

      </div>
    </div>
  );
}
