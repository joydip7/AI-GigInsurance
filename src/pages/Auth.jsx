import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { ShieldCheck, Layers, CreditCard, ArrowRight, Phone, Headset } from 'lucide-react';

export default function Auth() {
  const navigate = useNavigate();
  const { dispatch } = useAppContext();
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');

  const handleFinish = () => {
    // Faking the auth & location selection step to jump straight into the premium dashboard
    dispatch({ 
      type: 'SET_USER', 
      payload: { name: name || 'Gig Worker', id: '8829-X', city: 'Bengaluru', area: 'Zone 4', platform: 'Swiggy' } 
    });
    navigate('/dashboard');
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: '100vh', width: '100vw', background: 'linear-gradient(135deg, rgba(195,212,254,1) 0%, rgba(248,250,252,1) 100%)', margin: '-2.5rem -3rem', padding: '4rem 6rem' }}>
      
      {/* Left Column */}
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingRight: '4rem' }}>
         <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
            <ShieldCheck color="var(--accent-black)" size={28} />
            <h1 className="text-xl font-bold">Suraksha</h1>
         </div>

         <h2 style={{ fontSize: '3.5rem', lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: '4rem', color: 'var(--accent-black)' }}>
            Protection that<br/>works with you.
         </h2>

         <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'flex', gap: '1.5rem' }}>
               <div style={{ width: '40px', height: '40px', background: 'rgba(159,184,254,0.4)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Layers size={20} color="var(--accent-black)" />
               </div>
               <div>
                  <h3 className="font-bold text-lg" style={{ marginBottom: '0.25rem' }}>1. Connect Platforms</h3>
                  <p className="text-gray-500 text-sm">Securely link your existing business accounts and financial streams in seconds.</p>
               </div>
            </div>

            <div style={{ display: 'flex', gap: '1.5rem' }}>
               <div style={{ width: '40px', height: '40px', background: 'rgba(159,184,254,0.4)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <ShieldCheck size={20} color="var(--accent-black)" />
               </div>
               <div>
                  <h3 className="font-bold text-lg" style={{ marginBottom: '0.25rem' }}>2. Get Protected</h3>
                  <p className="text-gray-500 text-sm">Our smart overlay monitors risks and coverage gaps across all integrated services.</p>
               </div>
            </div>

            <div style={{ display: 'flex', gap: '1.5rem' }}>
               <div style={{ width: '40px', height: '40px', background: 'rgba(159,184,254,0.4)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <CreditCard size={20} color="var(--accent-black)" />
               </div>
               <div>
                  <h3 className="font-bold text-lg" style={{ marginBottom: '0.25rem' }}>3. Automatic Payouts</h3>
                  <p className="text-gray-500 text-sm">Instant claim processing and algorithmic payouts direct to your primary wallet.</p>
               </div>
            </div>
         </div>

         <div style={{ marginTop: 'auto', display: 'flex', gap: '2rem', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', letterSpacing: '0.1em' }}>
            <span>© 2024 SURAKSHA</span>
            <span style={{ height: '1px', background: 'var(--text-secondary)', width: '30px', alignSelf: 'center', opacity: 0.3 }}></span>
            <span>PRIVACY POLICY</span>
         </div>
      </div>

      {/* Right Column / Sign-in Card */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
         <div className="card-white" style={{ width: '100%', maxWidth: '440px', padding: '3rem', borderRadius: '2rem', boxShadow: '0 20px 40px rgba(0,0,0,0.06)' }}>
            <h2 className="text-2xl font-bold text-center" style={{ marginBottom: '0.5rem' }}>Welcome Back</h2>
            <p className="text-gray-500 text-sm text-center" style={{ marginBottom: '2.5rem' }}>Enter your phone number to access your secure dashboard.</p>

            <form onSubmit={(e) => { e.preventDefault(); handleFinish(); }}>
               <label className="text-xs font-semibold text-gray-500" style={{ letterSpacing: '0.1em', marginBottom: '0.5rem', display: 'block' }}>FULL NAME</label>
               <div style={{ display: 'flex', background: '#F1F5F9', borderRadius: 'var(--radius-pill)', padding: '0.5rem', marginBottom: '1.5rem' }}>
                  <input 
                     type="text" required
                     placeholder="Enter your name"
                     value={name} onChange={e => setName(e.target.value)}
                     style={{ flex: 1, border: 'none', background: 'transparent', outline: 'none', fontSize: '1rem', color: 'var(--text-primary)', padding: '0.5rem 1rem' }}
                  />
               </div>

               <label className="text-xs font-semibold text-gray-500" style={{ letterSpacing: '0.1em', marginBottom: '0.5rem', display: 'block' }}>MOBILE NUMBER</label>
               <div style={{ display: 'flex', background: '#F1F5F9', borderRadius: 'var(--radius-pill)', padding: '0.5rem', marginBottom: '1.5rem' }}>
                  <span style={{ padding: '0.5rem', color: 'var(--text-secondary)', fontWeight: 600 }}>+91</span>
                  <input 
                     type="tel" required
                     placeholder="(555) 000-0000"
                     value={phone} onChange={e => setPhone(e.target.value)}
                     style={{ flex: 1, border: 'none', background: 'transparent', outline: 'none', fontSize: '1rem', color: 'var(--text-primary)' }}
                  />
               </div>

               <button type="submit" className="btn-black" style={{ width: '100%', justifyContent: 'center', padding: '1rem', fontSize: '1rem', marginBottom: '2rem' }}>
                  Verify OTP <ArrowRight size={18} style={{ marginLeft: '0.5rem' }} />
               </button>

               <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                  <div style={{ flex: 1, height: '1px', background: '#E2E8F0' }}></div>
                  <span className="text-xs font-semibold text-gray-500" style={{ letterSpacing: '0.1em' }}>OR JOIN VIA</span>
                  <div style={{ flex: 1, height: '1px', background: '#E2E8F0' }}></div>
               </div>

               <div style={{ display: 'flex', gap: '1rem', marginBottom: '3rem' }}>
                  <button type="button" onClick={handleFinish} style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', padding: '0.75rem', border: '1px solid #E2E8F0', borderRadius: 'var(--radius-pill)', fontWeight: 600 }}>
                     <b>G</b> Google
                  </button>
                  <button type="button" onClick={handleFinish} style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', padding: '0.75rem', background: '#F1F5F9', borderRadius: 'var(--radius-pill)', fontWeight: 600 }}>
                     🍏 Apple
                  </button>
               </div>

               <div style={{ background: '#EBF0FF', padding: '1rem 1.5rem', borderRadius: 'var(--radius-lg)', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#4B62A4', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                     <Headset size={16} color="#ffffff" />
                  </div>
                  <p className="text-xs" style={{ color: '#4B62A4', margin: 0 }}>
                     <strong style={{ color: 'var(--accent-black)' }}>Need help?</strong> Our security specialists are available 24/7 to assist with your onboarding.
                  </p>
               </div>
            </form>
         </div>
      </div>

    </div>
  );
}
