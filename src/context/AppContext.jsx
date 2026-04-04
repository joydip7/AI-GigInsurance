import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { evaluateClaimValidation } from '../services/aiEngine';

const AppContext = createContext();

const initialState = {
  user: { name: 'Rajan', city: 'Bengaluru', coordinates: [12.92, 77.62] }, // { name, city, area, platform, coordinates }
  policy: null, // { start, expiry, coverage, premium, type }
  wallet: 480,
  claims: [], // { id, event, status, amount, time, metrics }
  currentRiskScore: 30, // Default safe
  activeAlert: null, // { type, message, estimatedPayout }
  connectedPlatforms: { swiggy: false, zomato: false, zepto: false },
  claimPipeline: null, // 'VERIFYING' | 'PROCESSING' | 'PAID'
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'SET_CITY':
      return { 
         ...state, 
         user: { ...state.user, city: action.payload.city, coordinates: action.payload.coordinates } 
      };
    case 'BUY_POLICY':
      return { ...state, policy: action.payload };
    case 'TOGGLE_PLATFORM':
      return { 
        ...state, 
        connectedPlatforms: { 
          ...state.connectedPlatforms, 
          [action.payload]: !state.connectedPlatforms[action.payload] 
        } 
      };
    case 'SET_RISK_SCORE':
      return { ...state, currentRiskScore: action.payload };
    case 'TRIGGER_ALERT':
      return { ...state, activeAlert: action.payload };
    case 'CLEAR_ALERT':
      return { ...state, activeAlert: null };
    case 'SET_PIPELINE':
      return { ...state, claimPipeline: action.payload };
    case 'ADD_CLAIM':
      return { 
        ...state, 
        claims: [action.payload, ...state.claims],
        wallet: state.wallet + action.payload.amount
      };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // 1. Claim Engine & AI Verification Engine
  const processClaim = async (eventData) => {
    // Pipeline State 1: Verifying
    dispatch({ type: 'SET_PIPELINE', payload: 'VERIFYING' });

    // Wait a brief simulated moment to emulate network/iot trigger reading before handing off to AI
    setTimeout(async () => {
      // Pipeline State 2: Processing Payment (Calling LLM)
      dispatch({ type: 'SET_PIPELINE', payload: 'PROCESSING' });

      // Actually call Gemini REST API
      const aiResult = await evaluateClaimValidation(eventData);

      const newClaim = {
        id: `CLM-${Math.floor(Math.random() * 1000)}`,
        event: eventData.event,
        status: aiResult.status || 'Approved',
        amount: eventData.payout,
        time: new Date().toISOString(),
        metrics: {
           confidence: aiResult.confidence,
           timeTake: aiResult.timeTake || '2.3 sec',
           reason: aiResult.reason
        }
      };
      
      dispatch({ type: 'ADD_CLAIM', payload: newClaim });
      dispatch({ type: 'SET_PIPELINE', payload: 'PAID' });
      
      setTimeout(() => dispatch({ type: 'SET_PIPELINE', payload: null }), 5000); // clear after 5s

    }, 1500); 
  };

  return (
    <AppContext.Provider value={{ state, dispatch, processClaim }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}
