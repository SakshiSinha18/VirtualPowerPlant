import React, { useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import demandForecast from '../data/demandForecast.json';

type ForecastPoint = {
  month: string;
  demand_MW: number;
};

type RegionForecast = {
  region: string;
  forecast: ForecastPoint[];
};

const DemandForecastGraph = () => {
  const [selectedRegion, setSelectedRegion] = useState<string>('Pune');

  const regions = (demandForecast as RegionForecast[]).map(r => r.region);
  const regionData = (demandForecast as RegionForecast[]).find(r => r.region === selectedRegion);

  // Find the peak month
  const peak = regionData?.forecast.reduce((max, p) => p.demand_MW > max.demand_MW ? p : max, regionData.forecast[0]);

  return (
    <div style={{ padding: '2rem' }}>
  <h2>Monthly Demand Forecast</h2>

      <label htmlFor="region-select"><strong>Select Region:</strong></label>
      <select
        id="region-select"
        value={selectedRegion}
        onChange={e => setSelectedRegion(e.target.value)}
        style={{ marginLeft: '1rem', padding: '0.5rem' }}
      >
        {regions.map(region => (
          <option key={region} value={region}>{region}</option>
        ))}
      </select>

      {regionData ? (
        <>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={regionData.forecast}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis label={{ value: 'MW', angle: -90, position: 'insideLeft' }} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="demand_MW"
                stroke="#0078D4"
                strokeWidth={2}
                dot={({ cx, cy, payload }) => {
                  const isPeak = peak && payload.month === peak.month;
                  return (
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isPeak ? 7 : 3}
                      fill={isPeak ? 'red' : '#0078D4'}
                      stroke="white"
                      strokeWidth={1}
                    />
                  );
                }}
              />
            </LineChart>
          </ResponsiveContainer>

          {peak && (
            <div style={{ marginTop: '1rem', padding: '1rem', background: '#f9f9f9', border: '1px solid #ccc' }}>
              <strong>📈 Peak Demand Month:</strong>
              <p>Highest demand is in <b>{peak.month}</b> ({peak.demand_MW} MW).</p>
              <p>Suggested Action: Prepare for increased energy needs in this month.</p>
            </div>
          )}
        </>
      ) : (
        <p>No forecast data available for {selectedRegion}</p>
      )}
    </div>
  );
};

export default DemandForecastGraph;