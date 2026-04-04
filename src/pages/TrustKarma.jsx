import React, { useState } from 'react';
import { ShieldCheck, Award, Star, Activity, Briefcase, MapPin, Zap, AlertOctagon, RefreshCw, BarChart2, CheckCircle2, ArrowRight } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';

export default function TrustKarma() {
  const [isFraud, setIsFraud] = useState(false);

  const trustHistoryHealthy = [
    { day: 'Mon', score: 810 },
    { day: 'Tue', score: 820 },
    { day: 'Wed', score: 825 },
    { day: 'Thu', score: 830 },
    { day: 'Fri', score: 835 },
    { day: 'Sat', score: 840 },
    { day: 'Sun', score: 850 },
  ];

  const trustHistoryFraud = [
    { day: 'Mon', score: 810 },
    { day: 'Tue', score: 820 },
    { day: 'Wed', score: 825 },
    { day: 'Thu', score: 830 },
    { day: 'Fri', score: 835 },
    { day: 'Sat', score: 840 },
    { day: 'Sun', score: 490 }, // Tanked
  ];

  const currentScore = isFraud ? 490 : 850;
  const gradientColor = isFraud ? '#EF4444' : '#10B981';
  const riskLevel = isFraud ? 'HIGH' : 'LOW';

  const premiumCardStyle = {
    background: '#FFFFFF',
    borderRadius: '1.25rem',
    boxShadow: '0 12px 35px rgba(0,0,0,0.03)',
    border: '1px solid rgba(226, 232, 240, 0.6)',
    padding: '1.5rem'
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '1100px', margin: '0 auto', paddingBottom: '4rem' }}>
      
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
         <div>
             <h2 className="text-3xl font-bold" style={{ color: 'var(--accent-black)', letterSpacing: '-0.02em' }}>AI Trust & Fraud Engine</h2>
             <p className="text-gray-500 mt-1 font-medium">Live algorithmic tracking of your profile integrity and payout eligibility.</p>
         </div>
         {/* Live Badges */}
         <div style={{ display: 'flex', gap: '0.75rem' }}>
             <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', padding: '0.5rem 1rem', borderRadius: 'var(--radius-pill)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, fontSize: '0.75rem', boxShadow: '0 4px 10px rgba(0,0,0,0.02)' }}>
                 🏆 Verified Worker
             </div>
             <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', padding: '0.5rem 1rem', borderRadius: 'var(--radius-pill)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, fontSize: '0.75rem', boxShadow: '0 4px 10px rgba(0,0,0,0.02)' }}>
                 ⚡ Fast Responder
             </div>
             {isFraud ? (
                <div style={{ background: '#FEF2F2', border: '1px solid #FECACA', color: '#991B1B', padding: '0.5rem 1rem', borderRadius: 'var(--radius-pill)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, fontSize: '0.75rem', boxShadow: '0 4px 10px rgba(0,0,0,0.02)' }}>
                    ⛔ Trust Revoked
                </div>
             ) : (
                <div style={{ background: '#DCFCE7', border: '1px solid #BBF7D0', color: '#166534', padding: '0.5rem 1rem', borderRadius: 'var(--radius-pill)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, fontSize: '0.75rem', boxShadow: '0 4px 10px rgba(0,0,0,0.02)' }}>
                    🛡 Trusted by System
                </div>
             )}
         </div>
      </header>

      {isFraud && (
         <div style={{ background: '#FEF2F2', borderLeft: '4px solid #EF4444', borderTop: '1px solid #FECACA', borderRight: '1px solid #FECACA', borderBottom: '1px solid #FECACA', padding: '1.25rem 1.5rem', borderRadius: '0.5rem', display: 'flex', flexDirection: 'column', boxShadow: '0 10px 25px rgba(239, 68, 68, 0.05)' }}>
            <h3 className="font-bold text-red-700 flex items-center gap-2 mb-1"><AlertOctagon size={18} /> ⚠️ Trust Score Dropped</h3>
            <p className="text-sm text-red-600"><strong>Reason:</strong> High frequency, massive IP/GPS location jumping detected. Fraud Shield has automatically disabled Instant Payout Auto-Approvals to protect system liquidity.</p>
         </div>
      )}

      {/* PREMIUM TOP PIPELINE VISUAL */}
      <div style={{ background: 'linear-gradient(135deg, #0F172A 0%, #1E3A8A 100%)', borderRadius: '1.5rem', padding: '2.5rem 3rem', position: 'relative', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}>
         {/* Background Glows */}
         <div style={{ position: 'absolute', top: '-50%', left: isFraud ? '50%' : '80%', width: '300px', height: '300px', background: isFraud ? 'rgba(239, 68, 68, 0.3)' : 'rgba(16, 185, 129, 0.25)', filter: 'blur(80px)', transition: 'all 1s ease' }}></div>
         
         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem', position: 'relative', zIndex: 10 }}>
            <div>
               <h3 className="uppercase tracking-widest" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', fontWeight: 700, color: '#FFFFFF', marginBottom: '0.25rem' }}>
                  <ShieldCheck size={18} color={isFraud ? "#EF4444" : "#3B82F6"} /> Fraud Prevention Shield
               </h3>
               <p style={{ fontSize: '0.75rem', color: '#BFDBFE', opacity: 0.8, margin: 0 }}>Real-time parametric claim verification pipeline tracking API calls and GPS</p>
            </div>
            {isFraud ? (
                <div style={{ background: 'rgba(239, 68, 68, 0.15)', border: '1px solid rgba(239, 68, 68, 0.5)', color: '#FECACA', padding: '0.5rem 1rem', borderRadius: 'var(--radius-pill)', fontSize: '0.75rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ width: '8px', height: '8px', background: '#EF4444', borderRadius: '50%', animation: 'pulse 1s infinite' }}></span> ANOMALY DETECTED
                </div>
            ) : (
                <div style={{ background: 'rgba(16, 185, 129, 0.15)', border: '1px solid rgba(16, 185, 129, 0.5)', color: '#A7F3D0', padding: '0.5rem 1rem', borderRadius: 'var(--radius-pill)', fontSize: '0.75rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ width: '8px', height: '8px', background: '#10B981', borderRadius: '50%', boxShadow: '0 0 10px #10B981' }}></span> PIPELINE SECURE
                </div>
            )}
         </div>

         <div style={{ position: 'relative', zIndex: 10, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 2rem' }}>
            {/* Connecting Line Tracker */}
            <div style={{ position: 'absolute', top: '24px', left: '60px', right: '60px', height: '3px', background: 'rgba(255,255,255,0.05)', zIndex: 0, borderRadius: '2px' }}>
                <div style={{ width: isFraud ? '45%' : '100%', height: '100%', background: isFraud ? '#EF4444' : 'linear-gradient(90deg, #3B82F6, #10B981)', transition: 'width 1s ease, background 1s ease', boxShadow: `0 0 15px ${isFraud ? '#EF4444' : '#10B981'}` }}></div>
            </div>

            {/* Stepper Nodes */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', position: 'relative', zIndex: 1 }}>
               <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: '#0F172A', border: '2px solid #3B82F6', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#60A5FA', boxShadow: '0 0 20px rgba(59, 130, 246, 0.5)' }}>
                  <Activity size={20} />
               </div>
               <span style={{ color: '#F8FAFC', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.02em' }}>Active Mapping</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', position: 'relative', zIndex: 1 }}>
               <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: '#0F172A', border: isFraud ? '2px solid #EF4444' : '2px solid #3B82F6', display: 'flex', alignItems: 'center', justifyContent: 'center', color: isFraud ? '#F87171' : '#60A5FA', boxShadow: isFraud ? '0 0 20px rgba(239, 68, 68, 0.5)' : 'none', transition: 'all 0.5s' }}>
                  <MapPin size={20} />
               </div>
               <span style={{ color: isFraud ? '#FECACA' : '#F8FAFC', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.02em' }}>Behavior Analysis</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', position: 'relative', zIndex: 1 }}>
               <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: '#0F172A', border: isFraud ? '2px solid #334155' : '2px solid #10B981', display: 'flex', alignItems: 'center', justifyContent: 'center', color: isFraud ? '#64748B' : '#34D399', transition: 'all 0.5s' }}>
                  <BarChart2 size={20} />
               </div>
               <span style={{ color: isFraud ? '#64748B' : '#F8FAFC', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.02em' }}>Risk Scoring</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', position: 'relative', zIndex: 1 }}>
               <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: isFraud ? '#EF4444' : '#10B981', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', boxShadow: isFraud ? '0 0 20px rgba(239,68,68,0.4)' : '0 0 25px rgba(16,185,129,0.5)', transition: 'all 0.5s' }}>
                  {isFraud ? <AlertOctagon size={24} /> : <CheckCircle2 size={24} />}
               </div>
               <span style={{ color: isFraud ? '#FCA5A5' : '#6EE7B7', fontSize: '0.85rem', fontWeight: 800, letterSpacing: '0.05em' }}>{isFraud ? 'MANUAL REVIEW' : 'AUTO-APPROVED'}</span>
            </div>
         </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 2fr)', gap: '2rem' }}>
         {/* LEFT COLUMN: CORE SCORE */}
         <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
             <div style={{ ...premiumCardStyle, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '4rem 2rem' }}>
                <div style={{ position: 'relative', width: '180px', height: '180px', borderRadius: '50%', background: `conic-gradient(${gradientColor} ${(currentScore/1000)*100}%, #F1F5F9 ${(currentScore/1000)*100}%)`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem', transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)', boxShadow: '0 10px 25px rgba(0,0,0,0.05)' }}>
                   <div style={{ width: '150px', height: '150px', background: '#FFFFFF', borderRadius: '50%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: 'inset 0 4px 15px rgba(0,0,0,0.04)' }}>
                      <span className="text-5xl font-bold" style={{ color: gradientColor, transition: 'all 0.5s' }}>{currentScore}</span>
                      <span className="text-xs font-bold text-gray-400 mt-1 uppercase tracking-widest">Score</span>
                   </div>
                </div>
                <h3 className="text-xl font-bold mb-1">{isFraud ? 'Critical Alert' : 'Excellent Standing'}</h3>
                <p className="text-sm text-gray-500 text-center mb-4">Algorithm reads dynamic behaviors.</p>
                
                {/* Auto Approval Status */}
                {isFraud ? (
                    <div style={{ background: '#FEF2F2', border: '1px solid #FECACA', padding: '1rem', borderRadius: '0.75rem', width: '100%', textAlign: 'center', boxShadow: '0 4px 15px rgba(239, 68, 68, 0.1)' }}>
                       <span className="text-red-600 font-bold text-sm block mb-1">Auto-Approval Locked 🚫</span>
                       <div className="text-xs text-red-500">Manual audit required for all claims.</div>
                    </div>
                ) : (
                    <div style={{ background: 'linear-gradient(135deg, #F0FDF4, #DCFCE7)', border: '1px solid #BBF7D0', padding: '1rem', borderRadius: '0.75rem', width: '100%', textAlign: 'center', boxShadow: '0 4px 15px rgba(22, 163, 74, 0.1)' }}>
                       <span className="text-green-700 font-bold text-sm flex items-center justify-center gap-2 mb-1"><Zap size={16} fill="#16A34A" color="#16A34A" /> Auto-Approval Enabled</span>
                       <div className="text-xs text-green-600">Claims under ₹1000 drop instantly.</div>
                    </div>
                )}
             </div>

             <div style={{ ...premiumCardStyle, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                 <div>
                     <div className="font-bold text-sm text-gray-800 uppercase tracking-wider mb-1">Fraud Risk Meter</div>
                     <div className="text-xs text-gray-500">Algorithmic Danger Index</div>
                 </div>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: '#F8FAFC', padding: '0.5rem 1rem', borderRadius: 'var(--radius-pill)', border: '1px solid #E2E8F0' }}>
                    <span className={`text-xl font-bold ${isFraud ? 'text-red-500' : 'text-green-500'}`}>{riskLevel}</span>
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: isFraud ? '#EF4444' : '#10B981', boxShadow: `0 0 12px ${isFraud ? '#EF4444' : '#10B981'}` }}></span>
                 </div>
             </div>
         </div>

         {/* RIGHT COLUMN: INTELLIGENCE */}
         <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            {/* SCORE BREAKDOWN TABLE */}
            <div style={{ ...premiumCardStyle }}>
               <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><Award size={18} color="var(--accent-blue-dark)" /> Trust Score Weights</h3>
               <div style={{ overflow: 'hidden', borderRadius: '0.5rem', border: '1px solid #E2E8F0' }}>
                   <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
                      <thead>
                         <tr style={{ background: '#F8FAFC', color: '#475569', textAlign: 'left' }}>
                            <th style={{ padding: '1rem', borderBottom: '1px solid #E2E8F0', fontWeight: 700 }}>Algorithm Weight</th>
                            <th style={{ padding: '1rem', borderBottom: '1px solid #E2E8F0', fontWeight: 700 }}>Metric Evaluated</th>
                            <th style={{ padding: '1rem', borderBottom: '1px solid #E2E8F0', fontWeight: 700, textAlign: 'right' }}>Score Impact</th>
                         </tr>
                      </thead>
                      <tbody>
                         <tr>
                            <td style={{ padding: '1rem', borderBottom: '1px solid #F1F5F9', fontWeight: 500 }}>Identity Verification</td>
                            <td style={{ padding: '1rem', borderBottom: '1px solid #F1F5F9', color: '#64748B' }}>Aadhaar/PAN Government Match</td>
                            <td style={{ padding: '1rem', borderBottom: '1px solid #F1F5F9', textAlign: 'right', fontWeight: 'bold', color: '#16A34A' }}>+300</td>
                         </tr>
                         <tr>
                            <td style={{ padding: '1rem', borderBottom: '1px solid #F1F5F9', fontWeight: 500 }}>Platform Activity</td>
                            <td style={{ padding: '1rem', borderBottom: '1px solid #F1F5F9', color: '#64748B' }}>Active gig integration (Swiggy API)</td>
                            <td style={{ padding: '1rem', borderBottom: '1px solid #F1F5F9', textAlign: 'right', fontWeight: 'bold', color: '#16A34A' }}>+250</td>
                         </tr>
                         <tr>
                            <td style={{ padding: '1rem', borderBottom: '1px solid #F1F5F9', fontWeight: 500 }}>Job Consistency</td>
                            <td style={{ padding: '1rem', borderBottom: '1px solid #F1F5F9', color: '#64748B' }}>Stable hours vs anomalies</td>
                            <td style={{ padding: '1rem', borderBottom: '1px solid #F1F5F9', textAlign: 'right', fontWeight: 'bold', color: '#16A34A' }}>+200</td>
                         </tr>
                         <tr>
                            <td style={{ padding: '1rem', borderBottom: '1px solid #F1F5F9', fontWeight: 500 }}>Consumer Ratings</td>
                            <td style={{ padding: '1rem', borderBottom: '1px solid #F1F5F9', color: '#64748B' }}>Average rating past 30 days</td>
                            <td style={{ padding: '1rem', borderBottom: '1px solid #F1F5F9', textAlign: 'right', fontWeight: 'bold', color: '#16A34A' }}>+100</td>
                         </tr>
                         <tr style={{ background: isFraud ? '#FEF2F2' : 'transparent', transition: 'background 0.5s' }}>
                            <td style={{ padding: '1rem', fontWeight: 500 }}>Fraud Penalty Risks</td>
                            <td style={{ padding: '1rem', color: isFraud ? '#EF4444' : '#64748B' }}>GPS spoofing, abnormal velocity</td>
                            <td style={{ padding: '1rem', textAlign: 'right', fontWeight: 'bold', color: isFraud ? '#EF4444' : '#94A3B8' }}>{isFraud ? '-360' : '-0'}</td>
                         </tr>
                      </tbody>
                   </table>
               </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '1.5rem' }}>
                {/* LIVE BEHAVIOR ANALYSIS */}
                <div style={{ ...premiumCardStyle }}>
                   <h3 className="text-md font-bold mb-5 flex items-center gap-2"><Activity size={18} color="var(--accent-blue-dark)" /> Live Behavior Analysis</h3>
                   <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                       <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', background: '#F8FAFC', padding: '1rem', borderRadius: '0.5rem', border: '1px solid #E2E8F0' }}>
                          {isFraud ? <AlertOctagon size={18} color="#EF4444" style={{ marginTop: '0.1rem' }}/> : <CheckCircle2 size={18} color="#16A34A" style={{ marginTop: '0.1rem' }}/>}
                          <span className="text-sm font-medium text-gray-700">{isFraud ? 'Anomalous gig hours flagged.' : 'Normal working hours detected.'}</span>
                       </div>
                       
                       {/* LOCATION TRACKING */}
                       <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', background: '#F8FAFC', padding: '1rem', borderRadius: '0.5rem', border: '1px solid #E2E8F0' }}>
                          <MapPin size={18} color={isFraud ? '#EF4444' : "var(--accent-blue-dark)"} style={{ marginTop: '0.1rem' }}/>
                          <div>
                              <span className="text-sm font-bold text-gray-800 mb-1 block">Location Stability</span>
                              <span className="text-xs text-gray-500 block leading-relaxed">{isFraud ? 'GPS jumping between Koramangala and Delhi impossible velocity.' : 'Operates consistently in Koramangala. No abnormal GPS jumps.'}</span>
                          </div>
                       </div>
                   </div>
                </div>

                {/* CLAIM HISTORY */}
                <div style={{ ...premiumCardStyle }}>
                   <h3 className="text-md font-bold mb-5 flex items-center gap-2"><BarChart2 size={18} color="var(--accent-blue-dark)" /> Claim Behavior</h3>
                   <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #E2E8F0', paddingBottom: '1rem', marginBottom: '1rem' }}>
                       <span className="text-sm text-gray-600 font-medium">Total Lifetime Claims</span>
                       <span className="text-sm font-bold bg-slate-100 px-2 py-1 rounded">5</span>
                   </div>
                   <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #E2E8F0', paddingBottom: '1rem', marginBottom: '1rem' }}>
                       <span className="text-sm text-gray-600 font-medium">Auto-Approved</span>
                       <span className="text-sm font-bold text-green-600 bg-green-50 px-2 py-1 rounded">5</span>
                   </div>
                   <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                       <span className="text-sm text-gray-600 font-medium">Rejected / Fraud</span>
                       <span className="text-sm font-bold text-gray-400 bg-slate-50 px-2 py-1 rounded">0</span>
                   </div>
                   
                   <div style={{ background: 'linear-gradient(135deg, #F0FDF4, #DCFCE7)', padding: '0.75rem', borderRadius: '0.5rem', textAlign: 'center', fontSize: '0.8rem', fontWeight: 700, color: '#16A34A', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', border: '1px solid #BBF7D0' }}>
                      <CheckCircle2 size={16} /> Healthy Pattern Maintained
                   </div>
                </div>
            </div>

            {/* TRUST GRAPH */}
            <div style={{ ...premiumCardStyle, padding: '1.5rem', paddingRight: '2.5rem' }}>
               <h3 className="text-md font-bold mb-4 flex justify-between items-center">
                  Trust Score History
                  <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#64748B', background: '#F8FAFC', border: '1px solid #E2E8F0', padding: '0.35rem 0.75rem', borderRadius: 'var(--radius-pill)' }}>Last 7 Days</span>
               </h3>
               <div style={{ width: '100%', height: '220px' }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={isFraud ? trustHistoryFraud : trustHistoryHealthy} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={gradientColor} stopOpacity={0.4}/>
                          <stop offset="95%" stopColor={gradientColor} stopOpacity={0.05}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#E2E8F0" />
                      <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B', fontWeight: 500 }} dy={10} />
                      <YAxis domain={['dataMin - 100', 'dataMax + 20']} axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B', fontWeight: 500 }} />
                      <RechartsTooltip 
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', fontSize: '12px', fontWeight: 'bold' }}
                        itemStyle={{ color: gradientColor }}
                      />
                      <Area type="monotone" dataKey="score" stroke={gradientColor} strokeWidth={4} fillOpacity={1} fill="url(#colorScore)" />
                    </AreaChart>
                  </ResponsiveContainer>
               </div>
            </div>

         </div>
      </div>

      {/* SIMULATION ACTIONS */}
      <div style={{ display: 'flex', justifySelf: 'center', margin: '0 auto', marginTop: '1rem' }}>
          {!isFraud ? (
              <button 
                onClick={() => setIsFraud(true)}
                className="hover-scale"
                style={{ background: 'linear-gradient(135deg, #EF4444, #B91C1C)', color: '#fff', border: 'none', padding: '1.25rem 2.5rem', borderRadius: 'var(--radius-pill)', fontWeight: 700, fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', boxShadow: '0 10px 25px rgba(239, 68, 68, 0.3)', transition: 'all 0.3s' }}
              >
                  <AlertOctagon size={20} fill="#fff" color="#EF4444" />
                  Simulate Suspicious Activity
              </button>
          ) : (
              <button 
                onClick={() => setIsFraud(false)}
                className="hover-scale"
                style={{ background: 'linear-gradient(135deg, #10B981, #047857)', color: '#fff', border: 'none', padding: '1.25rem 2.5rem', borderRadius: 'var(--radius-pill)', fontWeight: 700, fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', boxShadow: '0 10px 25px rgba(16, 185, 129, 0.3)', transition: 'all 0.3s' }}
              >
                  <RefreshCw size={20} />
                  Restore System Trust
              </button>
          )}
      </div>

      <style>
         {`
           .hover-scale:hover {
              transform: translateY(-2px);
              filter: brightness(1.1);
           }
         `}
      </style>
    </div>
  );
}
