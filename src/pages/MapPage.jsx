import React, { useState } from 'react';
import { MapContainer, TileLayer, Polygon, Marker, Popup, useMap, Tooltip } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { MOCK_GEOJSON } from '../data/mockZones';
import { Search, Bell, Layers, Thermometer, Wind, Car, CloudRain, Star, Shield, ArrowRight, Zap, RefreshCw, X, AlertTriangle, TrendingUp } from 'lucide-react';
import L from 'leaflet';
import { useAppContext } from '../context/AppContext';

// Custom Icons
const createCustomIcon = (emoji, bgColor) => L.divIcon({
  className: 'custom-div-icon',
  html: `<div style="background: ${bgColor}; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 18px; box-shadow: 0 4px 10px rgba(0,0,0,0.2); border: 2px solid white;">${emoji}</div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 16]
});

const rainIcon = createCustomIcon('🌧', '#3B82F6');
const locationIcon = createCustomIcon('📍', '#0F172A');
const bestZoneIcon = createCustomIcon('⭐', '#FBBF24');

function ChangeView({ center, zoom }) {
  const map = useMap();
  map.setView(center, zoom);
  return null;
}

export default function MapPage() {
  const { state, dispatch, processClaim } = useAppContext();
  const center = state.user?.coordinates || [12.92, 77.62]; // Default
  const [activeLayer, setActiveLayer] = useState('rain'); // 'rain', 'temp', 'wind', 'earnings'
  const [selectedZone, setSelectedZone] = useState(null);
  const [timeForecast, setTimeForecast] = useState('Now');
  const [simulating, setSimulating] = useState(false);

  const OPEN_WEATHER_KEY = "67f4552cabe2c8fc7eef33748ce5cf5f";
  
  const getLayerUrl = (type) => {
    let mapType = 'precipitation_new';
    if (type === 'temp') mapType = 'temp_new';
    if (type === 'wind') mapType = 'wind_new';
    return `https://tile.openweathermap.org/map/${mapType}/{z}/{x}/{y}.png?appid=${OPEN_WEATHER_KEY}`;
  };

  const getRiskColor = (level) => {
    switch(level) {
      case 'Safe': return '#10B981';
      case 'Moderate': return '#FBBF24';
      case 'Risky': return '#F97316';
      case 'HighRisk': return '#EF4444';
      default: return '#10B981';
    }
  };

  const getEarningsColor = (demand) => {
    return demand === 'High' ? '#10B981' : demand === 'Moderate' ? '#FBBF24' : '#EF4444';
  };

  const handleSimulate = async () => {
    if(!selectedZone) return;
    setSimulating(true);
    
    setTimeout(() => {
        dispatch({ 
            type: 'TRIGGER_ALERT', 
            payload: { type: 'Rain', message: `Severe Rain Detected in ${selectedZone.name}`, estimatedPayout: selectedZone.coverage } 
        });
        processClaim({ event: 'Rain', payout: selectedZone.coverage });
        setSimulating(false);
        setSelectedZone(null); 
    }, 1500);
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: 'calc(100vh - 2.5rem)', borderRadius: 'var(--radius-xl)', overflow: 'hidden', display: 'flex' }}>
      
      {/* Map Container */}
      <div style={{ flex: 1, position: 'relative' }}>
         <MapContainer center={center} zoom={13} style={{ width: '100%', height: '100%', zIndex: 0, background: '#111827' }} zoomControl={false}>
           <ChangeView center={center} zoom={13} />
           <TileLayer
              attribution='&copy; <a href="https://carto.com/">CartoDB</a>'
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
           />
           {['rain', 'temp', 'wind'].includes(activeLayer) && (
              <TileLayer
                 attribution='&copy; OpenWeatherMap'
                 url={getLayerUrl(activeLayer)}
                 opacity={0.65}
              />
           )}

           {/* User Location */}
           <Marker position={[center[0] - 0.01, center[1] + 0.01]} icon={locationIcon}>
              <Tooltip direction="top" offset={[0, -10]} opacity={1} permanent>You are here</Tooltip>
           </Marker>

           {MOCK_GEOJSON.features.map((feature, idx) => {
              const positions = feature.geometry.coordinates[0].map(coord => [coord[1], coord[0]]);
              const props = feature.properties;
              const isSelected = selectedZone?.name === props.name;
              
              let color = activeLayer === 'earnings' ? getEarningsColor(props.demand) : getRiskColor(props.riskLevel);
              let pulseClass = '';

              if (activeLayer !== 'earnings' && props.riskLevel === 'HighRisk') {
                 pulseClass = 'high-risk-pulse';
              }
              if (selectedZone && !isSelected) {
                 color = '#475569'; 
              }

              return (
                <Polygon 
                  key={idx} 
                  positions={positions} 
                  pathOptions={{ 
                    color: isSelected ? '#FFFFFF' : color,
                    fillColor: color,
                    fillOpacity: isSelected ? 0.5 : 0.2,
                    weight: isSelected ? 3 : 1.5,
                    className: pulseClass
                  }}
                  eventHandlers={{ click: () => setSelectedZone(props) }}
                >
                  {props.isBestZone && (
                     <Marker position={[positions[0][0], positions[0][1]]} icon={bestZoneIcon}>
                        <Tooltip direction="top" opacity={1} permanent offset={[0,-10]}>Best Zone!</Tooltip>
                     </Marker>
                  )}

                  {props.eventMarker && (
                     <Marker position={props.eventMarker.coords} icon={rainIcon}>
                         <Tooltip direction="bottom" offset={[0, 10]}>
                            <div className="font-bold">{props.eventMarker.type} Alert</div>
                            <div className="text-xs">Started: {props.eventMarker.time}</div>
                         </Tooltip>
                     </Marker>
                  )}
                </Polygon>
              )
           })}
         </MapContainer>
      </div>

      {/* Floating Top Elements */}
      <div style={{ position: 'absolute', top: '1.5rem', left: '1.5rem', right: selectedZone ? '420px' : '1.5rem', display: 'flex', justifyContent: 'space-between', zIndex: 10, pointerEvents: 'none', transition: 'right 0.3s' }}>
         <div style={{ background: '#FFFFFF', padding: '0.75rem 1.5rem', borderRadius: 'var(--radius-pill)', display: 'flex', alignItems: 'center', gap: '0.75rem', width: '350px', boxShadow: 'var(--shadow-card)', pointerEvents: 'auto' }}>
            <Search size={16} color="var(--text-secondary)" />
            <input type="text" placeholder="Search zone or location..." style={{ border: 'none', background: 'transparent', outline: 'none', flex: 1, fontSize: '0.875rem' }} />
         </div>

         <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', pointerEvents: 'auto' }}>
            <div style={{ background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(8px)', padding: '0.5rem 1rem', borderRadius: 'var(--radius-pill)', fontSize: '0.75rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem', boxShadow: 'var(--shadow-card)' }}>
               <RefreshCw size={14} className="spin-slow" />
               Updating every 30s
            </div>

            <div style={{ background: state.activeAlert ? '#FEF2F2' : '#DCFCE7', color: state.activeAlert ? '#991B1B' : '#166534', padding: '0.5rem 1rem', borderRadius: 'var(--radius-pill)', fontSize: '0.75rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem', boxShadow: 'var(--shadow-card)', transition: 'all 0.3s' }}>
               {state.activeAlert ? (
                  <span style={{ width: '8px', height: '8px', background: '#DC2626', borderRadius: '50%', animation: 'pulse 1s infinite' }}></span>
               ) : (
                  <span style={{ width: '8px', height: '8px', background: '#166534', borderRadius: '50%' }}></span>
               )}
               {state.activeAlert ? 'DISRUPTION DETECTED' : 'LIVE DATA FEED'}
            </div>
         </div>
      </div>

      {/* Floating Center Warning if High Risk */}
      {!selectedZone && (
         <div style={{ position: 'absolute', top: '5.5rem', left: '50%', transform: 'translateX(-50%)', background: '#EF4444', color: '#fff', padding: '0.75rem 1.5rem', borderRadius: 'var(--radius-pill)', display: 'flex', alignItems: 'center', gap: '0.75rem', boxShadow: '0 10px 25px rgba(239, 68, 68, 0.4)', zIndex: 10, animation: 'float 3s infinite ease-in-out' }}>
            <AlertTriangle size={18} />
            <span className="text-sm font-bold">⚠ You are currently in a HIGH risk zone</span>
         </div>
      )}

      {/* Floating Right Layer Controls (Hidden when Panel open) */}
      <div style={{ position: 'absolute', right: selectedZone ? '-100px' : '1.5rem', opacity: selectedZone ? 0 : 1, transition: 'all 0.3s', top: '50%', transform: 'translateY(-50%)', background: '#FFFFFF', borderRadius: 'var(--radius-pill)', display: 'flex', flexDirection: 'column', padding: '0.5rem', gap: '0.5rem', zIndex: 10, boxShadow: 'var(--shadow-card)' }}>
         <button onClick={() => setActiveLayer('earnings')} style={{ width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: activeLayer === 'earnings' ? '#10B981' : 'transparent', color: activeLayer === 'earnings' ? '#fff' : 'var(--text-secondary)' }} title="Earnings Heatmap">
           <TrendingUp size={20} />
         </button>
         <div style={{ height: '1px', background: '#E2E8F0', margin: '0.25rem 0' }}></div>
         <button onClick={() => setActiveLayer('rain')} style={{ width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: activeLayer === 'rain' ? '#3B82F6' : 'transparent', color: activeLayer === 'rain' ? '#fff' : 'var(--text-secondary)' }} title="Rain Radar">
           <CloudRain size={20} />
         </button>
         <button onClick={() => setActiveLayer('temp')} style={{ width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: activeLayer === 'temp' ? '#EF4444' : 'transparent', color: activeLayer === 'temp' ? '#fff' : 'var(--text-secondary)' }} title="Heat Radar">
           <Thermometer size={20} />
         </button>
         <button onClick={() => setActiveLayer('wind')} style={{ width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: activeLayer === 'wind' ? '#8B5CF6' : 'transparent', color: activeLayer === 'wind' ? '#fff' : 'var(--text-secondary)' }} title="Wind Radar">
           <Wind size={20} />
         </button>
      </div>

      {/* Floating Bottom Center Timeline Panel Options */}
      <div style={{ position: 'absolute', bottom: '1.5rem', left: '50%', transform: 'translateX(-50%)', background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(8px)', padding: '0.5rem', borderRadius: 'var(--radius-pill)', zIndex: 10, boxShadow: 'var(--shadow-card)', display: 'flex', gap: '0.5rem' }}>
         {['Now', '1 Hour', '3 Hours', 'Tomorrow'].map(time => (
            <button key={time} onClick={() => setTimeForecast(time)} style={{ padding: '0.5rem 1rem', borderRadius: 'var(--radius-pill)', background: timeForecast === time ? 'var(--accent-black)' : 'transparent', color: timeForecast === time ? '#fff' : 'var(--text-secondary)', fontSize: '0.75rem', fontWeight: 600, transition: 'all 0.2s' }}>
                {time}
            </button>
         ))}
      </div>

      {/* ZONE DETAILS SIDE PANEL */}
      <div style={{ width: selectedZone ? '400px' : '0px', background: '#F8FAFC', transition: 'width 0.3s ease-in-out', zIndex: 20, borderLeft: selectedZone ? '1px solid #E2E8F0' : 'none', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          {selectedZone && (
             <div style={{ padding: '2rem 1.5rem', width: '400px', height: '100%', overflowY: 'auto' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                   <div>
                       <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Zone Analysis</span>
                       <h2 className="text-2xl font-bold">{selectedZone.name}</h2>
                   </div>
                   <button onClick={() => setSelectedZone(null)} style={{ background: '#E2E8F0', padding: '0.5rem', borderRadius: '50%', cursor: 'pointer' }}><X size={18} /></button>
                </div>

                <div className="card-white" style={{ display: 'flex', justifyContent: 'space-between', padding: '1.25rem', marginBottom: '1.5rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                       <span className="text-xs text-gray-500 font-semibold">Risk Score</span>
                       <span className="text-2xl font-bold" style={{ color: getRiskColor(selectedZone.riskLevel) }}>{selectedZone.riskScore}<span className="text-sm">/100</span></span>
                    </div>
                    <div style={{ width: '1px', background: '#E2E8F0' }}></div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                       <span className="text-xs text-gray-500 font-semibold">Surge Demand</span>
                       <span className="text-2xl font-bold" style={{ color: getEarningsColor(selectedZone.demand) }}>{selectedZone.demand}</span>
                    </div>
                </div>

                <h3 className="text-sm font-bold mb-3 flex items-center gap-2"><Wind size={16} color="var(--accent-blue-dark)"/> AI Explanation Breakdown</h3>
                <div className="card-white" style={{ background: '#F1F5F9', marginBottom: '1.5rem', border: 'none' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                        <span className="text-sm font-medium">🌧 Rain Threat</span>
                        <span className="text-sm font-bold text-red-500">+{selectedZone.aiBreakdown.rain} risk</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                        <span className="text-sm font-medium">🚦 Traffic Congestion</span>
                        <span className="text-sm font-bold text-yellow-600">+{selectedZone.aiBreakdown.traffic} risk</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span className="text-sm font-medium">💰 Active Demand</span>
                        <span className="text-sm font-bold text-green-500">{selectedZone.aiBreakdown.demand > 0 ? '+' : ''}{selectedZone.aiBreakdown.demand} risk</span>
                    </div>
                </div>

                <div style={{ background: '#1E293B', color: '#fff', borderRadius: '1rem', padding: '1.5rem', marginBottom: '1.5rem', position: 'relative', overflow: 'hidden' }}>
                    <h3 className="text-sm font-bold mb-4" style={{ color: '#94A3B8', letterSpacing: '0.05em' }}>INCOME OPTIMIZATION</h3>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '1.5rem' }}>
                        <div>
                            <span className="text-xs" style={{ color: '#94A3B8' }}>Est. Hourly Loss</span>
                            <div className="text-2xl font-bold text-red-400">-₹{selectedZone.estimatedLoss}</div>
                        </div>
                        <div>
                            <span className="text-xs" style={{ color: '#94A3B8' }}>Parametric Coverage</span>
                            <div className="text-2xl font-bold text-green-400">+₹{selectedZone.coverage}</div>
                        </div>
                    </div>

                    <div style={{ background: 'rgba(255,255,255,0.1)', padding: '1rem', borderRadius: '0.5rem' }}>
                        <span className="text-xs font-bold flex items-center gap-2" style={{ color: '#FCD34D', marginBottom: '0.5rem' }}>
                           <Zap size={14} fill="#FCD34D" /> SMART SUGGESTION
                        </span>
                        <p className="text-sm font-medium leading-relaxed">{selectedZone.suggestion}</p>
                    </div>
                </div>

                {selectedZone.riskLevel === 'HighRisk' && (
                   <button 
                     onClick={handleSimulate} 
                     disabled={simulating}
                     style={{ width: '100%', background: 'linear-gradient(135deg, var(--accent-blue-dark), #1E3A8A)', color: '#fff', padding: '1rem', borderRadius: 'var(--radius-pill)', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', boxShadow: '0 4px 15px rgba(59, 130, 246, 0.4)', cursor: 'pointer', border: 'none' }}
                   >
                      {simulating ? <RefreshCw size={18} className="spin-slow" /> : <Zap size={18} fill="#fff" />}
                      {simulating ? 'Injecting Disruption...' : `Simulate Rain in ${selectedZone.name}`}
                   </button>
                )}
             </div>
          )}
      </div>

      <style>
        {`
          .high-risk-pulse {
            animation: pulse-danger 1.5s infinite;
            fill-opacity: 0.6 !important;
            stroke-width: 3px !important;
          }
          @keyframes float {
            0% { transform: translate(-50%, 0px); }
            50% { transform: translate(-50%, -10px); }
            100% { transform: translate(-50%, 0px); }
          }
          .spin-slow {
             animation: spin 3s linear infinite;
          }
          @keyframes spin {
             0% { transform: rotate(0deg); }
             100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
}
