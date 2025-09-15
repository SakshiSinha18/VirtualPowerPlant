
import recommendedLocations from '../data/recommendedLocations.json';

const LocationRecommender = () => {
  return (
  <div style={{ padding: '2rem', minHeight: '100vh' }}>
      <h2 style={{ color: '#1976d2', textAlign: 'center', marginBottom: '2rem' }}>Smart Location Recommender</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', justifyContent: 'center' }}>
        {recommendedLocations.map((loc: any) => (
          <div key={loc.id} style={{ background: '#fff', borderRadius: '12px', boxShadow: '0 2px 8px #e3e3e3', padding: '1.5rem', minWidth: 300, maxWidth: 350 }}>
            <h3 style={{ color: '#263238', marginBottom: 8 }}>{loc.region}</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li><strong>Coordinates:</strong> {loc.coordinates.lat}, {loc.coordinates.lng}</li>
              <li><strong>Renewable Feasibility:</strong> {loc.renewableFeasibility}%</li>
              <li><strong>ROI Score:</strong> {loc.roiScore}</li>
              <li><strong>Environmental Impact:</strong> {loc.environmentalImpact}</li>
              <li><strong>Infrastructure Readiness:</strong> {loc.infrastructureReadiness}</li>
              <li><strong>Energy Mix:</strong> {Object.entries(loc.recommendedEnergyMix || {}).map(([k, v]) => `${k}: ${v}%`).join(', ')}</li>
              <li><strong>Data Center Recommended:</strong> {loc.suggestDataCenter ? 'Yes' : 'No'}</li>
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LocationRecommender;
