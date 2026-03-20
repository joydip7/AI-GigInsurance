import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, CloudRain, Zap, CheckCircle2 } from 'lucide-react';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="fade-in">
      <nav className="navbar">
        <div className="logo">
          <Shield size={24} className="text-primary" />
          GigShield AI
        </div>
        <button className="btn font-bold" style={{color: 'var(--color-primary)'}} onClick={() => navigate('/dashboard')}>Login</button>
      </nav>

      <div className="container" style={{paddingTop: '4rem', paddingBottom: '4rem'}}>
        <div className="text-center">
          <h1 style={{fontSize: '2.5rem', marginBottom: '1rem'}}>
            Earn Without Fear.<br/>
            <span className="text-primary">We Protect Your Income.</span>
          </h1>
          <p style={{fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto 2rem'}}>
            Get paid even when heavy rain, extreme heat, or high pollution stops your deliveries.
          </p>
          
          <button 
            className="btn btn-primary shadow-lg transition-transform" 
            style={{fontSize: '1.25rem', padding: '1.25rem 3rem', width: 'auto', borderRadius: '99px'}}
            onClick={() => navigate('/plans')}
          >
            Protect My Income →
          </button>
          <p className="mt-4 text-sm text-gray-600 font-bold">Takes less than 30 seconds. No documents required.</p>
        </div>

        <div className="flex flex-col gap-6" style={{marginTop: '4rem'}}>
          <h3 className="text-center" style={{marginBottom: '1rem'}}>How it works ⚡</h3>
          
          <div className="card flex items-center gap-4">
            <div style={{background: 'var(--color-primary-light)', padding: '1rem', borderRadius: '50%'}}>
              <CloudRain size={24} className="text-primary" />
            </div>
            <div>
              <h4 className="font-bold">AI Tracks Your Area</h4>
              <p style={{fontSize: '0.9rem', marginTop: '0.25rem'}}>Real-time weather & AQI monitoring</p>
            </div>
          </div>

          <div className="card flex items-center gap-4">
            <div style={{background: 'var(--color-danger-light)', padding: '1rem', borderRadius: '50%'}}>
              <Zap size={24} className="text-danger" />
            </div>
            <div>
              <h4 className="font-bold">Detects Disruptions</h4>
              <p style={{fontSize: '0.9rem', marginTop: '0.25rem'}}>Automatically detects if conditions are unsafe</p>
            </div>
          </div>

          <div className="card flex items-center gap-4">
            <div style={{background: 'var(--color-success-light)', padding: '1rem', borderRadius: '50%'}}>
              <CheckCircle2 size={24} className="text-success" />
            </div>
            <div>
              <h4 className="font-bold">Pays Automatically</h4>
              <p style={{fontSize: '0.9rem', marginTop: '0.25rem'}}>Instant claim crediting to your account</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
