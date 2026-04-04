import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, ArrowRight, Zap, CloudRain } from 'lucide-react';

export default function Landing() {
  const navigate = useNavigate();

  const colors = {
    bg: '#F3F5FA',
    card: '#FFFFFF',
    textPrimary: '#15132E',
    textSecondary: '#6B728E',
    accentDark: '#1E1B3A',
    accentLight: '#E8EAF6',
    border: '#E2E6F2',
    primaryBlue: '#3B82F6',
  };

  return (
    <div style={{ minHeight: '100vh', background: colors.bg, fontFamily: "'Inter', -apple-system, sans-serif" }}>
      {/* Navbar */}
      <nav style={{ padding: '1.5rem 3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ height: '44px', width: '44px', borderRadius: '14px', background: colors.card, border: `1px solid ${colors.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: colors.primaryBlue, boxShadow: '0 4px 15px rgba(0,0,0,0.03)' }}>
            <ShieldCheck size={24} color="#1E1B3A" strokeWidth={2.5} />
          </div>
          <span style={{ fontSize: '1.5rem', fontWeight: 800, color: colors.textPrimary, letterSpacing: '-0.03em' }}>Suraksha.</span>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
           <button onClick={() => navigate('/auth')} className="hover-lift" style={{ background: colors.card, color: colors.textPrimary, fontWeight: 700, padding: '0.75rem 1.75rem', borderRadius: '99px', border: `1px solid ${colors.border}`, fontSize: '0.95rem', cursor: 'pointer', boxShadow: '0 4px 10px rgba(0,0,0,0.02)' }}>
             Login
           </button>
           <button onClick={() => navigate('/settings')} className="hover-lift" style={{ background: colors.accentDark, color: '#FFFFFF', fontWeight: 700, padding: '0.75rem 1.75rem', borderRadius: '99px', border: 'none', fontSize: '0.95rem', cursor: 'pointer', boxShadow: '0 8px 20px rgba(30, 27, 58, 0.2)' }}>
             Dashboard
           </button>
        </div>
      </nav>

      {/* Hero Content */}
      <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 120px)', padding: '2rem', textAlign: 'center' }}>
        
        <div style={{ background: '#FFFFFF', border: `1px solid ${colors.border}`, padding: '0.5rem 1.25rem', borderRadius: '99px', display: 'inline-flex', alignItems: 'center', gap: '0.75rem', marginBottom: '3rem', boxShadow: '0 4px 15px rgba(0,0,0,0.02)' }}>
           <div style={{ background: 'rgba(59, 130, 246, 0.1)', padding: '0.25rem', borderRadius: '50%' }}>
              <Zap size={14} color="#3B82F6" />
           </div>
           <span style={{ fontSize: '0.75rem', fontWeight: 700, color: colors.textSecondary, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Suraksha Engine V3.0 Live</span>
        </div>

        <h1 style={{ fontSize: '5.5rem', fontWeight: 800, color: colors.textPrimary, letterSpacing: '-0.04em', lineHeight: 1.05, maxWidth: '1000px', marginBottom: '1.5rem' }}>
          Gig Protection. <br/> <span style={{ color: '#8892B0' }}>Parametric & Instant.</span>
        </h1>

        <p style={{ fontSize: '1.25rem', color: colors.textSecondary, maxWidth: '650px', lineHeight: 1.6, marginBottom: '4rem', fontWeight: 500 }}>
          Suraksha monitors your delivery shifts and instantly credits payouts when bad weather halts your income. Zero paperwork. Total automation.
        </p>

        <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
           <button onClick={() => navigate('/auth')} className="hover-lift" style={{ background: colors.accentDark, color: '#FFFFFF', padding: '1.25rem 2.5rem', borderRadius: '99px', fontWeight: 700, fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.75rem', border: 'none', cursor: 'pointer', boxShadow: '0 10px 30px rgba(30, 27, 58, 0.25)' }}>
              Get Started Free <ArrowRight size={20} />
           </button>
           <button onClick={() => navigate('/trust')} className="hover-lift" style={{ background: colors.card, color: colors.textPrimary, padding: '1.25rem 2.5rem', borderRadius: '99px', fontWeight: 700, fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.75rem', border: `1px solid ${colors.border}`, cursor: 'pointer', boxShadow: '0 4px 15px rgba(0,0,0,0.03)' }}>
              Explore AI Engine
           </button>
        </div>

        {/* Minimal metrics in GNSS style */}
        <div style={{ display: 'flex', gap: '1.5rem', marginTop: '6rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <div style={{ background: colors.card, padding: '1.5rem 2rem', borderRadius: '24px', display: 'flex', flexDirection: 'column', border: `1px solid ${colors.border}`, boxShadow: '0 8px 30px rgba(0,0,0,0.02)', minWidth: '240px', textAlign: 'left' }}>
               <span style={{ fontSize: '0.75rem', fontWeight: 700, color: colors.textSecondary, letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Workers Protected</span>
               <span style={{ fontSize: '2.5rem', fontWeight: 800, color: colors.textPrimary, letterSpacing: '-0.03em' }}>12,840</span>
            </div>
            
            <div style={{ background: 'linear-gradient(135deg, #1E1B3A, #0F0E20)', padding: '1.5rem 2rem', borderRadius: '24px', display: 'flex', flexDirection: 'column', border: `1px solid ${colors.accentDark}`, boxShadow: '0 15px 35px rgba(30, 27, 58, 0.2)', minWidth: '240px', textAlign: 'left' }}>
               <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#A0A7C5', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><CloudRain size={14} /> Claim Speed</span>
               <span style={{ fontSize: '2.5rem', fontWeight: 800, color: '#FFFFFF', letterSpacing: '-0.03em' }}>Instant</span>
            </div>

            <div style={{ background: colors.card, padding: '1.5rem 2rem', borderRadius: '24px', display: 'flex', flexDirection: 'column', border: `1px solid ${colors.border}`, boxShadow: '0 8px 30px rgba(0,0,0,0.02)', minWidth: '240px', textAlign: 'left' }}>
               <span style={{ fontSize: '0.75rem', fontWeight: 700, color: colors.textSecondary, letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Total Distributed</span>
               <span style={{ fontSize: '2.5rem', fontWeight: 800, color: colors.textPrimary, letterSpacing: '-0.03em' }}>₹48.2L</span>
            </div>
        </div>

      </main>

      <style dangerouslySetInnerHTML={{ __html: `
        .hover-lift { transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); }
        .hover-lift:hover { transform: translateY(-4px); box-shadow: 0 15px 30px rgba(0,0,0,0.1) !important; }
      `}} />
    </div>
  );
}
