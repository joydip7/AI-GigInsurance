import React from 'react';
import { CloudRain, Thermometer, TrendingDown, RefreshCcw, PowerOff } from 'lucide-react';

export default function SimulationControls({ activeDisruptions, onRequestSimulation, onReset }) {
  const simulations = [
    { type: 'Rain', icon: CloudRain, color: '#3B82F6', label: 'Simulate Rain' },
    { type: 'Heat', icon: Thermometer, color: '#F97316', label: 'Simulate Heat' },
    { type: 'Demand', icon: TrendingDown, color: '#EF4444', label: 'Simulate Demand Drop' },
  ];

  return (
    <div className="card-white" style={{ position: 'relative' }}>
      <h3 className="text-sm font-bold mb-4 flex items-center justify-between">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <RefreshCcw size={16} /> Advanced Simulation Control
        </div>
        <button onClick={onReset} className="text-xs font-bold flex items-center gap-1" style={{ color: 'var(--critical)', background: '#FEF2F2', padding: '0.3rem 0.6rem', borderRadius: '4px' }}>
          <PowerOff size={12} /> Reset
        </button>
      </h3>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {simulations.map(sim => {
          const isActive = activeDisruptions.some(d => d.type === sim.type);
          return (
            <button 
              key={sim.type}
              onClick={() => onRequestSimulation(sim.type)}
              className="sim-btn"
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.75rem', 
                padding: '0.75rem 1rem', 
                borderRadius: '12px', 
                background: isActive ? sim.color : '#F1F5F9',
                color: isActive ? '#FFFFFF' : 'var(--text-primary)',
                transition: 'all 0.2s',
                width: '100%',
                fontWeight: 600,
                fontSize: '0.8rem'
              }}
            >
              <sim.icon size={18} />
              <div style={{ textAlign: 'left', flex: 1 }}>
                <div>{sim.label}</div>
                <div style={{ fontSize: '10px', opacity: 0.8 }}>
                  {isActive ? 'Targeted event active' : 'Click to select zone & trigger'}
                </div>
              </div>
              {isActive && (
                 <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#fff', animation: 'pulse 1s infinite' }}></span>
              )}
            </button>
          );
        })}
      </div>
      
      <p className="text-xs text-gray-400 mt-4 italic">
        *Admin exclusive: Simulations apply real-time variable modifications to workers in selected zones.
      </p>
    </div>
  );
}
