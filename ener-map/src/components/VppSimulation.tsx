import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import { useVppData } from '../hooks/useVppData';

const COLORS = ['#1976d2', '#ff9800', '#388e3c', '#d32f2f'];

const VppSimulation = () => {
  const { solarMW, windMW, besCapacity, demandMW } = useVppData();
  const totalGeneration = solarMW + windMW;
  const surplus = totalGeneration - demandMW;
  const besStatus = surplus > 0 ? 'Charging' : 'Discharging';

  // Pie chart for energy mix
  const energyMixData = [
  { name: 'Solar', value: solarMW },
  { name: 'Wind', value: windMW },
    { name: 'BES Capacity', value: besCapacity },
  { name: 'Demand', value: demandMW },
  ];

  // Bar chart for generation vs demand
  const barData = [
  { name: 'Generation', Solar: solarMW, Wind: windMW, Total: totalGeneration },
  { name: 'Demand', Demand: demandMW, BES: besCapacity },
  ];

  return (
    <div className="vpp-sim card">
      <h3>VPP Energy Flow Simulation</h3>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', justifyContent: 'center' }}>
        <div>
          <h4>Energy Mix</h4>
          <ResponsiveContainer width={250} height={250}>
            <PieChart>
              <Pie data={energyMixData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                {energyMixData.map((entry, idx) => (
                  <Cell key={`cell-${idx}`} fill={COLORS[idx % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div>
          <h4>Generation vs Demand</h4>
          <ResponsiveContainer width={300} height={250}>
            <BarChart data={barData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="Solar" fill="#1976d2" />
              <Bar dataKey="Wind" fill="#ff9800" />
              <Bar dataKey="Total" fill="#388e3c" />
              <Bar dataKey="Demand" fill="#d32f2f" />
              <Bar dataKey="BES" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div style={{ marginTop: '2rem', textAlign: 'center' }}>
        <strong>BES Status: {besStatus}</strong>
        <p>{besStatus === 'Charging' ? 'Pre-charging recommended during surplus hours.' : 'Discharge to meet peak demand.'}</p>
      </div>
    </div>
  );
};

export default VppSimulation;