import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, TrendingUp, ShieldAlert, MapPin, Zap, Info, ShieldCheck, AlertTriangle } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function WorkerSidePanel({ worker, onClose }) {
  if (!worker) return null;

  const chartData = worker.insights.earningsTrend.map((val, i) => ({ day: `Day ${i + 1}`, val }));

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="side-panel"
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <h2 className="text-2xl font-bold" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
               {worker.name}
               <span style={{ fontSize: '0.6rem', padding: '0.2rem 0.5rem', borderRadius: '4px', background: worker.plan === 'Premium' ? '#FBCFE8' : worker.plan === 'Standard' ? '#E0E7FF' : '#F1F5F9', color: worker.plan === 'Premium' ? '#BE185D' : worker.plan === 'Standard' ? '#4338CA' : '#475569', textTransform: 'uppercase' }}>
                 {worker.plan} MBR
               </span>
            </h2>
            <p className="text-sm text-gray-500">System ID: {worker.id} • {worker.platform}</p>
          </div>
          <button onClick={onClose} style={{ padding: '0.5rem', borderRadius: '50%', background: '#F1F5F9' }}>
            <X size={20} />
          </button>
        </div>

        {/* Risk Level Indicator */}
        <div className="card-white" style={{ marginBottom: '1.5rem', borderLeft: `4px solid ${worker.riskLevel === 'High' ? 'var(--critical)' : 'var(--risky)'}` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
             <ShieldAlert size={18} color={worker.riskLevel === 'High' ? 'var(--critical)' : 'var(--risky)'} />
             <span className="font-bold text-sm">AI Risk Analysis: {worker.riskLevel}</span>
          </div>
          <p className="text-sm text-gray-500">{worker.insights.fraudAnalysis}</p>
          {worker.suspiciousBehavior && (
             <div style={{ marginTop: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#FEF2F2', padding: '0.5rem', borderRadius: '8px', color: '#991B1B' }}>
                <AlertTriangle size={14} />
                <span className="text-xs font-bold">SUSPICIOUS BEHAVIOR DETECTED</span>
             </div>
          )}
        </div>

        {/* Earnings Trend */}
        <div style={{ marginBottom: '2rem' }}>
          <h3 className="text-sm font-bold mb-3 flex items-center gap-2">
            <TrendingUp size={16} /> Weekly Earnings Pulse
          </h3>
          <div style={{ height: '150px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--accent-blue-dark)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--accent-blue-dark)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <Tooltip />
                <Area type="monotone" dataKey="val" stroke="var(--accent-blue-dark)" fillOpacity={1} fill="url(#colorVal)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Zone Intelligence */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
          <div className="card-white" style={{ padding: '1rem' }}>
             <div className="text-xs font-semibold text-gray-500 mb-1">CURRENT ZONE RISK</div>
             <div className="font-bold">{worker.location} ({worker.riskLevel})</div>
          </div>
          <div className="card-white" style={{ padding: '1rem', background: '#ECFDF5', border: '1px solid #10B981' }}>
             <div className="text-xs font-semibold text-green-700 mb-1">SUGGESTED ZONE</div>
             <div className="font-bold text-green-800">Indiranagar (+₹120)</div>
          </div>
        </div>

        {/* Trust Breakdown */}
        <div className="card-white" style={{ marginBottom: '2rem' }}>
           <h3 className="text-sm font-bold mb-4 flex items-center gap-2">
              <ShieldCheck size={16} /> Trust Score Breakdown
           </h3>
           <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                 <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: 600 }}>
                    <span>IDENTITY VERIFICATION</span>
                    <span>{worker.insights.trustBreakdown.identity}%</span>
                 </div>
                 <div className="risk-indicator"><div className="risk-bar" style={{ width: `${worker.insights.trustBreakdown.identity}%`, background: 'var(--safe)' }}></div></div>
              </div>
              <div>
                 <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: 600 }}>
                    <span>BEHAVIORAL AI</span>
                    <span>{worker.insights.trustBreakdown.behavior}%</span>
                 </div>
                 <div className="risk-indicator"><div className="risk-bar" style={{ width: `${worker.insights.trustBreakdown.behavior}%`, background: 'var(--accent-blue-dark)' }}></div></div>
              </div>
              <div>
                 <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: 600 }}>
                    <span>NETWORK INTEGRITY</span>
                    <span>{worker.insights.trustBreakdown.network}%</span>
                 </div>
                 <div className="risk-indicator"><div className="risk-bar" style={{ width: `${worker.insights.trustBreakdown.network}%`, background: 'var(--moderate)' }}></div></div>
              </div>
           </div>
        </div>

        {/* Payout History / Parametric Claims */}
        {worker.payoutHistory && worker.payoutHistory.length > 0 && (
          <div className="card-white" style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', marginBottom: '2rem' }}>
            <h3 className="text-sm font-bold mb-3">Simulation Payout History</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {worker.payoutHistory.map((pt, idx) => (
                <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'white', padding: '0.75rem', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span className="text-xs font-bold">{pt.event}</span>
                    <span className="text-xs text-gray-500">{pt.timestamp}</span>
                  </div>
                  <span className="text-sm font-bold text-green-600">+₹{pt.amount}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
           <button className="btn-black" style={{ flex: 1, fontSize: '0.75rem' }}>Send Alert</button>
           <button className="btn-outline" style={{ flex: 1, fontSize: '0.75rem' }}>Verify Profile</button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
