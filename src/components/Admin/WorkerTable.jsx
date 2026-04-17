import React, { useState, useMemo } from 'react';
import { Search, Filter, ArrowUpDown, Shield, AlertCircle, Clock } from 'lucide-react';

export default function WorkerTable({ workers, onSelectWorker }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({ platform: 'All', risk: 'All', status: 'All' });
  const [sortField, setSortField] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');

  const filteredWorkers = useMemo(() => {
    return workers
      .filter(w => {
        const matchesSearch = w.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            w.id.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesPlatform = filters.platform === 'All' || w.platform === filters.platform;
        const matchesRisk = filters.risk === 'All' || w.riskLevel === filters.risk;
        const matchesStatus = filters.status === 'All' || w.status === filters.status;
        return matchesSearch && matchesPlatform && matchesRisk && matchesStatus;
      })
      .sort((a, b) => {
        let valA = a[sortField];
        let valB = b[sortField];
        if (sortOrder === 'asc') return valA > valB ? 1 : -1;
        return valA < valB ? 1 : -1;
      });
  }, [workers, searchTerm, filters, sortField, sortOrder]);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  return (
    <div className="worker-table-container" style={{ flex: 1 }}>
      {/* Search & Filters */}
      <div style={{ padding: '1.5rem', borderBottom: '1px solid #F1F5F9', display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', justifyContent: 'space-between', background: 'white' }}>
        <div style={{ position: 'relative', width: '300px' }}>
          <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }} />
          <input 
            type="text" 
            placeholder="Search workers by name or ID..." 
            className="text-sm"
            style={{ width: '100%', padding: '0.6rem 1rem 0.6rem 2.5rem', borderRadius: 'var(--radius-pill)', border: '1px solid #E2E8F0', outline: 'none' }}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <select 
            className="filter-chip"
            value={filters.platform}
            onChange={(e) => setFilters({...filters, platform: e.target.value})}
          >
            <option value="All">All Platforms</option>
            <option value="Swiggy">Swiggy</option>
            <option value="Zomato">Zomato</option>
            <option value="Zepto">Zepto</option>
          </select>
          <select 
            className="filter-chip"
            value={filters.risk}
            onChange={(e) => setFilters({...filters, risk: e.target.value})}
          >
            <option value="All">All Risk Levels</option>
            <option value="Low">Low Risk</option>
            <option value="Moderate">Moderate Risk</option>
            <option value="High">High Risk</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="scroll-container" style={{ flex: 1 }}>
        <table className="worker-table">
          <thead>
            <tr>
              <th onClick={() => handleSort('name')}>Worker Name <ArrowUpDown size={12} /></th>
              <th>Platform</th>
              <th>Location</th>
              <th onClick={() => handleSort('earnings')}>Daily Earnings <ArrowUpDown size={12} /></th>
              <th onClick={() => handleSort('reputation')}>Reputation <ArrowUpDown size={12} /></th>
              <th>Risk Level</th>
              <th>Status</th>
              <th>Last Active</th>
            </tr>
          </thead>
          <tbody>
            {filteredWorkers.map(worker => (
              <tr key={worker.id} className="worker-row" onClick={() => onSelectWorker(worker)}>
                <td>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span className="font-semibold text-sm">{worker.name}</span>
                    <span className="text-xs text-gray-500">{worker.id}</span>
                  </div>
                </td>
                <td><span className="text-sm">{worker.platform}</span></td>
                <td>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span className="text-sm">{worker.location}</span>
                    <span className="text-xs text-gray-500">{worker.city}</span>
                  </div>
                </td>
                <td className="font-bold text-sm">₹{worker.earnings}</td>
                <td>
                   <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span className="text-sm font-semibold">{worker.reputation}</span>
                      <div style={{ width: '40px', height: '4px', background: '#E2E8F0', borderRadius: '2px', overflow: 'hidden' }}>
                        <div style={{ width: `${(worker.reputation / 1000) * 100}%`, height: '100%', background: 'var(--accent-blue-dark)' }}></div>
                      </div>
                   </div>
                </td>
                <td>
                  <span className={`text-xs font-bold`} style={{ color: worker.riskLevel === 'High' ? 'var(--critical)' : worker.riskLevel === 'Moderate' ? 'var(--risky)' : 'var(--safe)' }}>
                    {worker.riskLevel}
                  </span>
                </td>
                <td>
                  <span className={`status-badge ${
                    worker.status === 'Active' ? 'status-active' : 
                    worker.status === 'Disruption Detected' ? 'bg-orange-100 text-orange-800 border border-orange-200' :
                    worker.status === 'At Risk' ? 'status-risk' : 
                    'status-idle'
                  }`} style={worker.status === 'Disruption Detected' ? { display: 'inline-block', padding: '0.25rem 0.6rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 600, background: '#FFEDD5', color: '#9A3412', animation: 'pulse-alert-orange 2s infinite' } : {}}>
                    {worker.status}
                  </span>
                </td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--text-secondary)' }}>
                    <Clock size={12} />
                    <span className="text-xs">{worker.lastActive}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredWorkers.length === 0 && (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
            No workers found matching the current criteria.
          </div>
        )}
      </div>
    </div>
  );
}
