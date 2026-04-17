import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { CITY_COORDS } from '../../data/mockWorkers';

// Fix for default marker icons in Leaflet + React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const getMarkerIcon = (status) => {
  const color = status === 'At Risk' || status === 'Disruption Detected' ? '#EF4444' : status === 'Active' ? '#10B981' : '#64748B';
  const pulseClass = status === 'Disruption Detected' ? 'marker-pulse' : '';
  return L.divIcon({
    className: `custom-div-icon ${pulseClass}`,
    html: `<div style="background-color: ${color}; width: 12px; height: 12px; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 10px rgba(0,0,0,0.3);"></div>`,
    iconSize: [12, 12],
    iconAnchor: [6, 6],
  });
};

function MapUpdater({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.setView(center, 12, { animate: true });
    }
  }, [center, map]);
  return null;
}

export default function LiveMap({ workers, activeDisruptions }) {
  const defaultCenter = CITY_COORDS['Bengaluru'];
  
  // Determine center based on active disruption, otherwise default
  const activeCenter = activeDisruptions.length > 0 
    ? CITY_COORDS[activeDisruptions[0].city] || defaultCenter 
    : defaultCenter;

  return (
    <div className="map-dark-container" style={{ height: '400px', width: '100%', marginBottom: '1.5rem' }}>
      <style>
      {`
        .marker-pulse { animation: pulse-marker 1.5s infinite; }
        @keyframes pulse-marker {
          0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.7); border-radius: 50%; }
          70% { transform: scale(1.2); box-shadow: 0 0 0 10px rgba(239, 68, 68, 0); border-radius: 50%; }
          100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); border-radius: 50%; }
        }
      `}
      </style>
      <MapContainer center={activeCenter} zoom={11} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        <MapUpdater center={activeCenter} />
        
        {workers.map(worker => (
          <Marker 
            key={worker.id} 
            position={worker.coords} 
            icon={getMarkerIcon(worker.status)}
          >
            <Popup>
              <div style={{ padding: '0.5rem' }}>
                <div className="font-bold cursor-pointer">{worker.name}</div>
                <div className="text-xs">{worker.platform} • {worker.status}</div>
                <div className="text-xs font-bold" style={{ color: worker.riskLevel === 'High' ? 'red' : 'inherit' }}>
                  Risk: {worker.riskLevel}
                </div>
              </div>
            </Popup>
          </Marker>
        ))}

        {activeDisruptions.map((disruption, idx) => {
           const coords = CITY_COORDS[disruption.city];
           if(!coords) return null;
           
           let color = '';
           if(disruption.type === 'Rain') color = '#3B82F6';
           if(disruption.type === 'Heat') color = '#F97316';
           if(disruption.type === 'Demand') color = '#EF4444';

           return (
             <Circle 
               key={idx}
               center={coords} 
               radius={4000} 
               pathOptions={{ color, fillColor: color, fillOpacity: 0.2 }} 
             />
           );
        })}
      </MapContainer>
      
      <div style={{ position: 'absolute', bottom: '1rem', right: '1rem', background: 'rgba(255,255,255,0.9)', padding: '0.5rem 1rem', borderRadius: '8px', zIndex: 1000, display: 'flex', gap: '1rem' }}>
         <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '10px', fontWeight: 'bold' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10B981' }}></span> ACTIVE
         </div>
         <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '10px', fontWeight: 'bold' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#EF4444' }}></span> RISK/DISRUPTED
         </div>
         <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '10px', fontWeight: 'bold' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#64748B' }}></span> IDLE
         </div>
      </div>
    </div>
  );
}
