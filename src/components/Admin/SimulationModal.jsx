import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Building, Play } from 'lucide-react';
import { ZONES } from '../../data/mockWorkers';

export default function SimulationModal({ isOpen, onClose, type, onInitiate }) {
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedZone, setSelectedZone] = useState('');

  // Reset states when modal opens
  useEffect(() => {
    if (isOpen) {
      setSelectedCity('');
      setSelectedZone('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const validZones = selectedCity ? ZONES[selectedCity] : [];

  const handleInitiate = () => {
    if (selectedCity && selectedZone) {
      onInitiate(type, selectedCity, selectedZone);
      onClose();
    }
  };

  return (
    <AnimatePresence>
      <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="card-white"
          style={{ width: '400px', maxWidth: '90%', position: 'relative' }}
        >
          <button onClick={onClose} style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: '#F1F5F9', padding: '0.4rem', borderRadius: '50%' }}>
            <X size={16} />
          </button>
          
          <h2 className="text-xl font-bold mb-2">Configure {type} Simulation</h2>
          <p className="text-sm text-gray-500 mb-6">Select the target area to apply the environmental disruption. Only workers in this zone will be affected.</p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
            {/* City Selection */}
            <div>
              <label className="text-xs font-bold text-gray-500 mb-1" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Building size={14}/> SELECT CITY</label>
              <select 
                className="filter-chip" 
                style={{ width: '100%', padding: '0.75rem', borderRadius: '8px' }}
                value={selectedCity}
                onChange={(e) => { setSelectedCity(e.target.value); setSelectedZone(''); }}
              >
                <option value="" disabled>Choose a city...</option>
                {Object.keys(ZONES).map(city => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>

            {/* Zone Selection */}
            <div>
              <label className="text-xs font-bold text-gray-500 mb-1" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><MapPin size={14}/> SELECT ZONE</label>
              <select 
                className="filter-chip" 
                style={{ width: '100%', padding: '0.75rem', borderRadius: '8px' }}
                value={selectedZone}
                onChange={(e) => setSelectedZone(e.target.value)}
                disabled={!selectedCity}
              >
                <option value="" disabled>Choose a zone...</option>
                {validZones.map(zone => (
                  <option key={zone} value={zone}>{zone}</option>
                ))}
              </select>
            </div>
          </div>

          <button 
            className="btn-black" 
            style={{ width: '100%', justifyContent: 'center' }} 
            onClick={handleInitiate}
            disabled={!selectedCity || !selectedZone}
          >
            <Play size={16} /> Initiate Simulation
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
