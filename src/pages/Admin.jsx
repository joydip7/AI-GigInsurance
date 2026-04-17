import React, { useState, useEffect } from 'react';
import { MOCK_WORKERS } from '../data/mockWorkers';
import SummaryCards from '../components/Admin/SummaryCards';
import WorkerTable from '../components/Admin/WorkerTable';
import WorkerSidePanel from '../components/Admin/WorkerSidePanel';
import LiveMap from '../components/Admin/LiveMap';
import SimulationControls from '../components/Admin/SimulationControls';
import SimulationModal from '../components/Admin/SimulationModal';
import { Shield, Zap, Bell, CheckCircle, Activity, Loader } from 'lucide-react';

export default function Admin() {
  const [workers, setWorkers] = useState(MOCK_WORKERS);
  const [selectedWorker, setSelectedWorker] = useState(null);
  const [activeDisruptions, setActiveDisruptions] = useState([]); // [{ type, city, zone, status }]
  const [lastUpdate, setLastUpdate] = useState(new Date().toLocaleTimeString());
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [pendingSimType, setPendingSimType] = useState(null);

  // Pipeline execution logic when a new disruption starts
  useEffect(() => {
    const triggeringDisruptionIndex = activeDisruptions.findIndex(d => d.status === 'triggering');
    if (triggeringDisruptionIndex === -1) return;

    const disruption = activeDisruptions[triggeringDisruptionIndex];

    const runPipeline = async () => {
      // Step 1: Detecting
      await new Promise(r => setTimeout(r, 1500));
      updateDisruptionStatus(disruption, 'detecting');

      // Step 2: Verifying (Update UI to show workers at risk)
      await new Promise(r => setTimeout(r, 1500));
      updateDisruptionStatus(disruption, 'verifying');
      applyDisruptionToWorkers(disruption);

      // Step 3: Processing Payouts
      await new Promise(r => setTimeout(r, 1500));
      updateDisruptionStatus(disruption, 'processing');
      processPayouts(disruption);

      // Step 4: Completed
      await new Promise(r => setTimeout(r, 1500));
      updateDisruptionStatus(disruption, 'completed');
    };

    runPipeline();
  }, [activeDisruptions]);

  const updateDisruptionStatus = (disruption, status) => {
    setActiveDisruptions(prev => prev.map(d => 
      (d.type === disruption.type && d.city === disruption.city && d.zone === disruption.zone) 
        ? { ...d, status } 
        : d
    ));
    setLastUpdate(new Date().toLocaleTimeString());
  };

  const applyDisruptionToWorkers = (disruption) => {
    setWorkers(prevWorkers => prevWorkers.map(w => {
      // Targeted condition
      if (w.city === disruption.city && w.location === disruption.zone && w.status !== 'Idle') {
        return {
          ...w,
          status: 'Disruption Detected',
          riskLevel: 'High'
        };
      }
      return w;
    }));
  };

  const processPayouts = (disruption) => {
    setWorkers(prevWorkers => prevWorkers.map(w => {
      // Targeted condition
      if (w.city === disruption.city && w.location === disruption.zone && w.status === 'Disruption Detected') {
        let payout = 0;
        if (w.plan === 'Basic') payout = 100;
        if (w.plan === 'Standard') payout = 200;
        if (w.plan === 'Premium') payout = 300;

        const newTx = {
          event: `${disruption.type} Protection Credit`,
          amount: payout,
          timestamp: new Date().toLocaleTimeString()
        };

        return {
          ...w,
          earnings: w.earnings + payout,
          payoutHistory: [newTx, ...w.payoutHistory]
        };
      }
      return w;
    }));
  };

  const handleRequestSimulation = (type) => {
    setPendingSimType(type);
    setIsModalOpen(true);
  };

  const handleInitiateSimulation = (type, city, zone) => {
    // Only add if not already active in that zone
    if (!activeDisruptions.some(d => d.type === type && d.city === city && d.zone === zone)) {
      setActiveDisruptions(prev => [...prev, { type, city, zone, status: 'triggering' }]);
      setLastUpdate(new Date().toLocaleTimeString());
    }
  };

  const handleReset = () => {
    setActiveDisruptions([]);
    setWorkers(MOCK_WORKERS); // Simple reset
    setLastUpdate(new Date().toLocaleTimeString());
  };

  // UI Helpers for Pipeline Status
  const getPipelineBanner = (disruption) => {
    const { status, type, city, zone } = disruption;
    if (status === 'completed') {
      return (
        <div key={`${type}-${zone}`} className="card-white" style={{ background: '#DCFCE7', border: '1px solid #BBF7D0', display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem' }}>
          <CheckCircle size={18} color="#166534" />
          <div>
            <div className="text-xs font-bold text-green-800">{type} Event in {zone}, {city} Completed</div>
            <div className="text-xs text-green-700">Parametric payouts processed successfully.</div>
          </div>
        </div>
      );
    }
    
    let msg = "";
    let icon = <Loader size={18} className="animate-spin" />;
    let colorClass = "text-blue-800";
    let bgClass = "bg-blue-50";
    let borderClass = "border-blue-200";

    switch(status) {
      case 'triggering': msg = `Initializing ${type} simulation logic...`; break;
      case 'detecting': msg = `Detecting affected workers in ${zone}...`; break;
      case 'verifying': 
        msg = `Verifying policy conditions & adjusting risks in ${zone}...`; 
        colorClass = "text-orange-800"; bgClass = "bg-orange-50"; borderClass="border-orange-200";
        icon = <Activity size={18} className="animate-pulse text-orange-600" />;
        break;
      case 'processing': 
        msg = `Triggering Smart Contracts -> Processing exact plan payouts...`;
        colorClass = "text-indigo-800"; bgClass = "bg-indigo-50"; borderClass="border-indigo-200";
        break;
      default: break;
    }

    return (
      <div key={`${type}-${zone}`} className={`card-white ${bgClass} border ${borderClass}`} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem' }}>
        {icon}
        <div>
          <div className={`text-xs font-bold ${colorClass}`}>Live Action: {type} in {zone}</div>
          <div className={`text-xs opacity-80 ${colorClass}`}>{msg}</div>
        </div>
      </div>
    );
  };

  return (
    <div style={{ maxWidth: '1600px', margin: '0 auto', height: '100%' }}>
      
      {/* Header Area */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h1 className="text-3xl font-bold">Mission Control</h1>
          <p className="text-sm text-gray-500">Real-time Operations & Simulation Engine • Last Update: {lastUpdate}</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
           <div className="card-white" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.4rem 1rem', borderRadius: 'var(--radius-pill)', color: 'var(--accent-blue-dark)', border: '1px solid var(--accent-blue)' }}>
              <Zap size={16} fill="var(--accent-blue-dark)" />
              <span className="text-xs font-bold uppercase tracking-wider">AI Engine: Optimized</span>
           </div>
           <button style={{ position: 'relative', padding: '0.5rem', borderRadius: '50%', background: 'white', border: '1px solid #E2E8F0' }}>
              <Bell size={20} />
              {activeDisruptions.length > 0 && (
                <span style={{ position: 'absolute', top: 0, right: 0, width: '10px', height: '10px', background: 'var(--critical)', borderRadius: '50%', border: '2px solid white' }}></span>
              )}
           </button>
        </div>
      </div>

      {/* Summary Row */}
      <SummaryCards workers={workers} activeDisruptions={activeDisruptions} />

      {/* Pipeline Feedback Area */}
      {activeDisruptions.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.5rem' }}>
          {activeDisruptions.map(d => getPipelineBanner(d))}
        </div>
      )}

      {/* Main Grid Layout */}
      <div className="admin-grid">
        
        {/* Left Col: Map & Simulation */}
        <div className="scroll-container" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
           <LiveMap workers={workers.slice(0, 50)} activeDisruptions={activeDisruptions} />
           <SimulationControls activeDisruptions={activeDisruptions} onRequestSimulation={handleRequestSimulation} onReset={handleReset} />
           
           {/* Active Alerts Panel */}
           <div className="card-white" style={{ background: '#FFF7ED', border: '1px solid #FFEDD5' }}>
              <h3 className="text-sm font-bold mb-3 flex items-center gap-2" style={{ color: '#9A3412' }}>
                 <Shield size={16} /> Targeted Protocol Overrides
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                 {activeDisruptions.length > 0 ? (
                    activeDisruptions.map((d, i) => (
                       <div key={i} style={{ background: 'white', padding: '0.75rem', borderRadius: '12px', boxShadow: 'var(--shadow-sm)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                          <Zap size={16} color="#EA580C" />
                          <div>
                             <div className="text-xs font-bold">{d.type} Protocol in {d.zone}</div>
                             <div className="text-xs text-gray-500">Tier-based payout rules applied.</div>
                          </div>
                       </div>
                    ))
                 ) : (
                    <div className="text-xs text-gray-400 italic">No targeted zone overrides active.</div>
                 )}
              </div>
           </div>
        </div>

        {/* Right Col: Database */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
           <WorkerTable workers={workers} onSelectWorker={setSelectedWorker} />
        </div>

      </div>

      {/* Modals & Panels */}
      <SimulationModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        type={pendingSimType} 
        onInitiate={handleInitiateSimulation}
      />
      
      <WorkerSidePanel 
        worker={selectedWorker} 
        onClose={() => setSelectedWorker(null)} 
      />
    </div>
  );
}
