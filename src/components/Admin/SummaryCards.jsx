import React from 'react';
import { Users, AlertTriangle, IndianRupee, CloudLightning } from 'lucide-react';

const SummaryCard = ({ icon: Icon, label, value, color, bgColor }) => (
  <div className="card-white" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.25rem' }}>
    <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: bgColor, color: color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Icon size={24} />
    </div>
    <div>
      <p className="text-xs font-semibold text-gray-500" style={{ letterSpacing: '0.05em' }}>{label}</p>
      <h3 className="text-xl font-bold">{value}</h3>
    </div>
  </div>
);

export default function SummaryCards({ workers, activeDisruptions }) {
  const totalActive = workers.filter(w => w.status === 'Active').length;
  const atRisk = workers.filter(w => w.status === 'At Risk').length;
  const totalPayouts = workers.reduce((acc, w) => acc + (w.status === 'At Risk' ? 250 : 0), 12500); // Mock payout logic

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem' }}>
      <SummaryCard 
        icon={Users} 
        label="TOTAL ACTIVE WORKERS" 
        value={totalActive} 
        color="#3B82F6" 
        bgColor="#EFF6FF" 
      />
      <SummaryCard 
        icon={AlertTriangle} 
        label="WORKERS AT RISK" 
        value={atRisk} 
        color="#EF4444" 
        bgColor="#FEF2F2" 
      />
      <SummaryCard 
        icon={IndianRupee} 
        label="TOTAL PAYOUTS TODAY" 
        value={`₹${totalPayouts.toLocaleString()}`} 
        color="#10B981" 
        bgColor="#ECFDF5" 
      />
      <SummaryCard 
        icon={CloudLightning} 
        label="ACTIVE DISRUPTIONS" 
        value={activeDisruptions.length} 
        color="#F59E0B" 
        bgColor="#FFFBEB" 
      />
    </div>
  );
}
