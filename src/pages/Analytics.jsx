import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { useAppContext } from '../context/AppContext';

export default function Analytics() {
  const { state } = useAppContext();

  const mockEarnings = [
    { day: 'Mon', earned: 420, protected: 0 },
    { day: 'Tue', earned: 500, protected: 0 },
    { day: 'Wed', earned: 150, protected: 350 }, // Disruption day
    { day: 'Thu', earned: 600, protected: 0 },
    { day: 'Fri', earned: 480, protected: 300 }, // Disruption day
    { day: 'Sat', earned: 800, protected: 0 },
    { day: 'Sun', earned: 950, protected: 0 },
  ];

  const mockRisk = [
    { day: 'Mon', score: 30 },
    { day: 'Tue', score: 45 },
    { day: 'Wed', score: 85 },
    { day: 'Thu', score: 25 },
    { day: 'Fri', score: 72 },
    { day: 'Sat', score: 15 },
    { day: 'Sun', score: 10 },
  ];

  const pieData = [
    { name: 'Rain', value: 60 },
    { name: 'Heat', value: 25 },
    { name: 'Bandh', value: 15 },
  ];
  const COLORS = ['var(--accent-blue-dark)', 'var(--critical)', 'var(--text-primary)'];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
      <h2 className="text-3xl font-bold">Analytics & Reports</h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
        <div className="card-white" style={{ position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', right: '-15%', top: '-25%', width: '100px', height: '100px', background: 'rgba(34, 197, 94, 0.1)', borderRadius: '50%' }}></div>
          <p className="text-xs font-semibold text-gray-500" style={{ letterSpacing: '0.1em' }}>AVOIDED INCOME LOSS</p>
          <h3 className="text-3xl font-bold" style={{ color: 'var(--safe)', marginTop: '0.5rem' }}>₹2,840</h3>
          <p className="text-xs mt-2" style={{ color: '#16A34A', fontWeight: 600 }}>↑ 14% vs last month</p>
        </div>
        <div className="card-white" style={{ position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', right: '-15%', top: '-25%', width: '100px', height: '100px', background: 'rgba(56, 189, 248, 0.1)', borderRadius: '50%' }}></div>
          <p className="text-xs font-semibold text-gray-500" style={{ letterSpacing: '0.1em' }}>AI TRIGGER ACCURACY</p>
          <h3 className="text-3xl font-bold" style={{ color: 'var(--accent-blue-dark)', marginTop: '0.5rem' }}>98.4%</h3>
          <p className="text-xs mt-2" style={{ color: '#64748B', fontWeight: 600 }}>Zero false positive claims</p>
        </div>
        <div className="card-white" style={{ position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', right: '-15%', top: '-25%', width: '100px', height: '100px', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '50%' }}></div>
          <p className="text-xs font-semibold text-gray-500" style={{ letterSpacing: '0.1em' }}>FAST-TRACKED CLAIMS</p>
          <h3 className="text-3xl font-bold" style={{ marginTop: '0.5rem', color: 'var(--text-primary)' }}>12</h3>
          <p className="text-xs mt-2" style={{ color: '#64748B', fontWeight: 600 }}>Avg payout time: 2.3s</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)', gap: '2rem' }}>
        <div className="card-white" style={{ height: '400px' }}>
          <h3 className="text-xl font-bold" style={{ marginBottom: '2rem' }}>Earnings vs Protected (7 Days)</h3>
          <ResponsiveContainer width="100%" height="80%">
            <AreaChart data={mockEarnings}>
              <defs>
                <linearGradient id="colorEarned" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--accent-blue-dark)" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="var(--accent-blue-dark)" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorProtected" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--safe)" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="var(--safe)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="day" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip />
              <Area type="monotone" dataKey="earned" stroke="var(--accent-blue-dark)" fillOpacity={1} fill="url(#colorEarned)" />
              <Area type="monotone" dataKey="protected" stroke="var(--safe)" fillOpacity={1} fill="url(#colorProtected)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="card-white" style={{ height: '220px' }}>
            <h3 className="text-lg font-bold" style={{ marginBottom: '1rem' }}>Payout Breakdown</h3>
            <ResponsiveContainer width="100%" height="80%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          <div className="card-white" style={{ height: '220px' }}>
             <h3 className="text-lg font-bold" style={{ marginBottom: '1rem' }}>Risk Score Trend</h3>
             <ResponsiveContainer width="100%" height="80%">
               <BarChart data={mockRisk}>
                 <Bar dataKey="score" fill="var(--moderate)" radius={[4, 4, 0, 0]} />
                 <XAxis dataKey="day" axisLine={false} tickLine={false} />
                 <Tooltip />
               </BarChart>
             </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
