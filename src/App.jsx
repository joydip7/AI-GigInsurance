import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Home, Wallet, Map as MapIcon, CreditCard, Settings as SettingsIcon, ShieldCheck, Activity } from 'lucide-react';

import Landing from './pages/Landing';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import Policy from './pages/Policy';
import Claims from './pages/Claims';
import MapPage from './pages/MapPage';
import Analytics from './pages/Analytics';
import TrustKarma from './pages/TrustKarma';
import Settings from './pages/Settings';
import Admin from './pages/Admin';

import { useAppContext } from './context/AppContext';

function Sidebar() {
  const location = useLocation();
  const { state } = useAppContext();
  const user = state.user || { name: 'Alex Rivera', id: '8829-X' };

  const NavLink = ({ to, icon: Icon, label }) => {
    const isActive = location.pathname === to || (to === '/dashboard' && location.pathname === '/');
    return (
      <Link to={to} className={`nav-item ${isActive ? 'active' : ''}`}>
        <Icon size={20} />
        <span>{label}</span>
      </Link>
    );
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header" style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
         <div style={{ width: '32px', height: '32px', background: 'var(--accent-black)', color: '#fff', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
            S
         </div>
         <span style={{ fontWeight: 700, letterSpacing: '0.05em', color: 'var(--text-primary)' }}>Suraksha</span>
      </div>

      <nav className="nav-links">
        <NavLink to="/dashboard" icon={Home} label="Mission Control" />
        <NavLink to="/policy" icon={CreditCard} label="Coverage Hub" />
        <NavLink to="/claims" icon={Wallet} label="Wallet Flow" />
        <NavLink to="/map" icon={MapIcon} label="Geo Intelligence" />
        <NavLink to="/analytics" icon={Activity} label="Data Pulse" />
        <NavLink to="/trust-karma" icon={ShieldCheck} label="Reputation AI" />
        <NavLink to="/settings" icon={SettingsIcon} label="System Config" />
      </nav>

      <div className="sidebar-footer">
        <div className="user-profile-badge" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'rgba(255, 255, 255, 0.4)', padding: '0.75rem 1rem', borderRadius: '16px' }}>
           <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent-blue-dark), #1E3A8A)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '1.2rem' }}>
             {user.name.charAt(0).toUpperCase()}
           </div>
           <div style={{ display: 'flex', flexDirection: 'column' }}>
             <span className="text-sm font-semibold">{user.name}</span>
             <span className="text-xs" style={{ color: 'var(--safe)', fontWeight: 600 }}>• Active Policy</span>
           </div>
        </div>
      </div>
    </aside>
  );
}

function AppContent() {
  const location = useLocation();
  const isFullScreen = location.pathname === '/' || location.pathname === '/auth';

  return (
    <div className="app-layout">
      {!isFullScreen && <Sidebar />}
      <main className={isFullScreen ? "" : "main-content"} style={isFullScreen ? { flex: 1, height: '100vh', overflow: 'auto' } : {}}>
        
        {!isFullScreen && (
           <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#DCFCE7', color: '#166534', padding: '0.4rem 1rem', borderRadius: 'var(--radius-pill)', border: '1px solid #BBF7D0', boxShadow: '0 2px 10px rgba(22, 101, 52, 0.1)' }}>
                 <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22C55E', animation: 'pulse 2s infinite' }}></span>
                 <span className="text-xs font-bold" style={{ letterSpacing: '0.05em' }}>LIVE AI ENGINE RUNNING</span>
              </div>
           </div>
        )}

        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/policy" element={<Policy />} />
          <Route path="/claims" element={<Claims />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/trust-karma" element={<TrustKarma />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
