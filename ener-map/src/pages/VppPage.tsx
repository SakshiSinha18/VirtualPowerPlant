import EnergyDiagram from '../components/EnergyDiagram';

import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import demandForecast from '../data/demandForecast.json';

// Dummy data for VPP, BESS, and Data Centers
const vpp = {
  id: 'vpp001',
  name: 'Virtual Power Plant',
  besSources: [
    { id: 'bes1', name: 'Battery Storage 1', type: 'BESS', available: 1200 },
    { id: 'solar1', name: 'Solar Farm', type: 'Solar', available: 800 },
    { id: 'wind1', name: 'Wind Park', type: 'Wind', available: 600 },
  ],
};

const dataCenters = [
  { id: 'dc1', name: 'Pune', demand: 900 },
  { id: 'dc2', name: 'Hyderabad', demand: 700 },
  { id: 'dc3', name: 'Chennai', demand: 500 },
];

type ForecastPoint = {
  month: string;
  demand_MW: number;
};
type RegionForecast = {
  region: string;
  forecast: ForecastPoint[];
};

const SimulatorPage = () => {
  const [activeDC, setActiveDC] = useState('dc1');
  const [source, setSource] = useState('bes1');
  const [selectedRegion, setSelectedRegion] = useState<string>('Pune');

  const regions = (demandForecast as RegionForecast[]).map(r => r.region);
  const regionData = (demandForecast as RegionForecast[]).find(r => r.region === selectedRegion);

  const handleSwitch = (dcId: string) => setActiveDC(dcId);
  const handleSource = (srcId: string) => setSource(srcId);

  const activeDataCenter = dataCenters.find(dc => dc.id === activeDC);
  const activeSource = vpp.besSources.find(bes => bes.id === source);

  return (
    <div style={{ padding: '2rem', minHeight: '100vh', background: 'linear-gradient(135deg, #e3f2fd 0%, #fce4ec 100%)' }}>
      <h2 style={{ color: '#7b1fa2', textAlign: 'center', marginBottom: '2rem', letterSpacing: 2, textShadow: '0 2px 8px #fff' }}>🌈 Simulator Page</h2>

      {/* Forecast Section with Table and Graph Side by Side */}
      <div style={{ background: 'linear-gradient(120deg, #fffde7 60%, #e1bee7 100%)', borderRadius: 16, boxShadow: '0 4px 16px #e1bee7', padding: '2rem', marginBottom: '2rem', maxWidth: 1100, margin: '0 auto', border: '2px solid #ce93d8', display: 'flex', gap: 0, alignItems: 'stretch', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: 340, maxWidth: 420, display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingRight: 18, borderRight: '1.5px solid #d1c4e9' }}>
          <h3 style={{ color: '#3949ab', marginBottom: 16, fontWeight: 700 }}>🔮 Demand Forecast</h3>
          <label htmlFor="region-select" style={{ color: '#6a1b9a' }}><strong>Select Region:</strong></label>
          <select
            id="region-select"
            value={selectedRegion}
            onChange={e => setSelectedRegion(e.target.value)}
            style={{ marginLeft: '1rem', padding: '0.5rem', borderRadius: 8, border: '1.5px solid #7e57c2', background: '#ede7f6', color: '#4a148c', fontWeight: 600 }}
          >
            {regions.map(region => (
              <option key={region} value={region}>{region}</option>
            ))}
          </select>
          {regionData && (
            <div style={{ marginTop: 24 }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 16, background: '#fff8e1', borderRadius: 8, overflow: 'hidden' }}>
                <thead>
                  <tr style={{ background: '#b39ddb' }}>
                    <th style={{ padding: 10, color: '#4527a0' }}>Month</th>
                    <th style={{ padding: 10, color: '#4527a0' }}>Forecasted Demand (MW)</th>
                  </tr>
                </thead>
                <tbody>
                  {regionData.forecast.map(point => (
                    <tr key={point.month} style={{ background: point.demand_MW > 2.4 ? '#ffebee' : '#fff' }}>
                      <td style={{ padding: 10, textAlign: 'center', fontWeight: 500 }}>{point.month}</td>
                      <td style={{ padding: 10, textAlign: 'center', fontWeight: 500, color: point.demand_MW > 2.4 ? '#d32f2f' : '#388e3c' }}>{point.demand_MW}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
        {/* Forecast Graph */}
  <div style={{ flex: 1, minWidth: 340, maxWidth: 520, paddingLeft: 18, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          {regionData && (
            <div style={{ background: '#fff', borderRadius: 12, boxShadow: '0 2px 8px #b39ddb', padding: '1rem' }}>
              <h4 style={{ color: '#7b1fa2', marginBottom: 8, textAlign: 'center' }}>Forecast Graph</h4>
              <div style={{ width: '100%', height: 300 }}>
                <svg style={{ position: 'absolute', width: 0, height: 0 }}>
                  <defs>
                    <linearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#7b1fa2" />
                      <stop offset="100%" stopColor="#e1bee7" />
                    </linearGradient>
                  </defs>
                </svg>
                <div style={{ width: '100%', height: 300 }}>
                  {/* Inline recharts graph code */}
                  {/* Use recharts LineChart directly here */}
                  {/* ... */}
                  {/* The following is a copy of the graph logic from DemandForecastGraph, but using regionData.forecast */}
                  <div style={{ width: '100%', height: 300 }}>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={regionData.forecast}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis label={{ value: 'MW', angle: -90, position: 'insideLeft' }} />
                        <Tooltip />
                        <Line
                          type="monotone"
                          dataKey="demand_MW"
                          stroke="url(#lineGradient)"
                          strokeWidth={3}
                          dot={({ cx, cy, payload }) => {
                            const isPeak = payload.demand_MW > 2.4;
                            return (
                              <circle
                                cx={cx}
                                cy={cy}
                                r={isPeak ? 6 : 3}
                                fill={isPeak ? '#d32f2f' : '#7b1fa2'}
                                stroke="#fff"
                                strokeWidth={1}
                              />
                            );
                          }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

  {/* Simulator Section: VPP and BESS sources side by side, no VPP hub diagram */}
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-start', gap: '2.5rem', flexWrap: 'wrap', marginTop: 32 }}>
        {/* VPP and BESS sources */}
        <div style={{ flex: 1, minWidth: 320, maxWidth: 420, background: 'linear-gradient(120deg, #e1f5fe 60%, #ffe0b2 100%)', borderRadius: 16, boxShadow: '0 4px 16px #b3e5fc', padding: '1.5rem', border: '2px solid #81d4fa' }}>
          <h3 style={{ color: '#0288d1', fontWeight: 700 }}>{vpp.name}</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {vpp.besSources.map(bes => {
              let icon = '';
              if (bes.type === 'Solar') icon = '☀️';
              else if (bes.type === 'Wind') icon = '🌬️';
              else if (bes.type === 'BESS') icon = '🔋';
              return (
                <li key={bes.id} style={{ marginBottom: 12 }}>
                  <label style={{ color: '#37474f', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <input
                      type="radio"
                      name="source"
                      value={bes.id}
                      checked={source === bes.id}
                      onChange={() => handleSource(bes.id)}
                    />
                    <span style={{ fontSize: 22, marginRight: 4 }}>{icon}</span>
                    <span style={{ color: bes.type === 'BESS' ? '#ffb300' : bes.type === 'Solar' ? '#43a047' : '#1976d2' }}>
                      <strong>{bes.name}</strong>
                    </span>
                    <span style={{ fontSize: 13, color: '#888', marginLeft: 4 }}>({bes.type})</span>
                    <span style={{ color: '#d84315', marginLeft: 8 }}>{bes.available} MW</span>
                  </label>
                </li>
              );
            })}
          </ul>
        </div>
        {/* Data Centers */}
        <div style={{ background: 'linear-gradient(120deg, #f8bbd0 60%, #fff9c4 100%)', borderRadius: 16, boxShadow: '0 4px 16px #f8bbd0', padding: '1.5rem', minWidth: 320, border: '2px solid #f06292' }}>
          <h3 style={{ color: '#c2185b', fontWeight: 700 }}>Data Centers</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {(() => {
              // Sort data centers by demand descending for color mapping
              const sorted = [...dataCenters].sort((a, b) => b.demand - a.demand);
              // Red shades from dark to light
              const redShades = ['#b71c1c', '#e57373', '#ffcdd2'];
              return dataCenters.map(dc => {
                const idx = sorted.findIndex(d => d.id === dc.id);
                const bgColor = redShades[idx];
                return (
                  <li key={dc.id} style={{ marginBottom: 12 }}>
                    <button
                      style={{
                        background: activeDC === dc.id ? bgColor : '#fffde7',
                        color: activeDC === dc.id ? '#fff' : '#b71c1c',
                        border: 'none',
                        borderRadius: 8,
                        padding: '0.5rem 1.2rem',
                        cursor: 'pointer',
                        fontWeight: 700,
                        boxShadow: activeDC === dc.id ? `0 2px 8px ${bgColor}` : 'none',
                        transition: 'all 0.2s',
                      }}
                      onClick={() => handleSwitch(dc.id)}
                    >
                      {dc.name} (Demand: {dc.demand} MW)
                    </button>
                  </li>
                );
              });
            })()}
          </ul>
        </div>
      </div>
      {/* Working Diagram */}
      <div style={{ margin: '3rem auto 0', maxWidth: 700, background: '#fff', borderRadius: 16, boxShadow: '0 2px 8px #e3e3e3', padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <h4 style={{ color: '#1976d2', textAlign: 'center', marginBottom: 24 }}>VPP Energy Flow Diagram</h4>
        <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
          <svg width="500" height="240">
            {/* VPP Node */}
            <circle cx="200" cy="120" r="40" fill="#1976d2" />
            <text x="200" y="125" textAnchor="middle" fill="#fff" fontWeight="bold">VPP</text>
            {/* BESS/Energy Sources */}
            {vpp.besSources.map((bes, i) => (
              <g key={bes.id}>
                <rect x={40} y={40 + i * 60} width={80} height={30} rx={8} fill={source === bes.id ? '#ffb300' : '#90caf9'} />
                <text x={80} y={60 + i * 60} textAnchor="middle" fill="#263238" fontSize={12}>{bes.name}</text>
                {/* Arrow from source to VPP */}
                <line x1={120} y1={55 + i * 60} x2={160} y2={120} stroke="#1976d2" strokeWidth={2} markerEnd="url(#arrow)" />
              </g>
            ))}
            {/* Data Centers */}
            {dataCenters.map((dc, i) => (
              <g key={dc.id}>
                <rect x={320} y={40 + i * 60} width={110} height={30} rx={8} fill={activeDC === dc.id ? '#43a047' : '#bdbdbd'} />
                <text x={375} y={60 + i * 60} textAnchor="middle" fill="#fff" fontSize={12}>{dc.name}</text>
                {/* Arrow from VPP to Data Center */}
                <line x1={240} y1={120} x2={320} y2={55 + i * 60} stroke={activeDC === dc.id ? '#43a047' : '#bdbdbd'} strokeWidth={2} markerEnd="url(#arrow)" />
              </g>
            ))}
            <defs>
              <marker id="arrow" markerWidth="10" markerHeight="10" refX="10" refY="5" orient="auto" markerUnits="strokeWidth">
                <path d="M0,0 L10,5 L0,10 Z" fill="#1976d2" />
              </marker>
            </defs>
          </svg>
        </div>
      </div>

      {/* Manual intervention summary */}
      <div style={{ margin: '3rem auto 0', maxWidth: 700, background: '#fff', borderRadius: 16, boxShadow: '0 2px 8px #e3e3e3', padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <h4 style={{ color: '#1976d2', textAlign: 'center', marginBottom: 24 }}>Manual VPP Source Selection</h4>
        <div style={{ textAlign: 'center', marginTop: 16 }}>
          <strong>Currently Supplying:</strong> <span style={{ color: '#1976d2' }}>{activeDataCenter?.name}</span> from <span style={{ color: '#ffb300' }}>{activeSource?.name}</span>
        </div>
      </div>
    </div>
  );
};

export default SimulatorPage;
