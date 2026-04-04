import React, { createContext, useContext, useState } from 'react';
import { useAppContext } from './AppContext';

const AdminContext = createContext();

export function AdminProvider({ children }) {
  const { dispatch, processClaim } = useAppContext();
  const [fraudLogs, setFraudLogs] = useState([
    { id: '#48', reason: 'Claimed 3 times in 1 day', status: 'Flagged' }
  ]);

  // 2. Trigger Engine (Admin Simulator)
  const triggerDisruption = (type, zone, intensity) => {
    let payout = 0;
    if (type === 'Rain') payout = 300;
    if (type === 'Heat') payout = 200;
    if (type === 'Curfew') payout = 500;
    if (type === 'AQI') payout = 150;

    const alertMsg = `${intensity} ${type} Detected in ${zone}`;
    
    // Simulate Risk Score spike
    dispatch({ type: 'SET_RISK_SCORE', payload: 85 });
    
    // Trigger Alert Banner
    dispatch({ 
      type: 'TRIGGER_ALERT', 
      payload: { type, message: alertMsg, estimatedPayout: payout } 
    });

    // Start Claim Engine
    processClaim({ event: type, payout });
  };

  return (
    <AdminContext.Provider value={{ triggerDisruption, fraudLogs }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdminContext() {
  return useContext(AdminContext);
}
