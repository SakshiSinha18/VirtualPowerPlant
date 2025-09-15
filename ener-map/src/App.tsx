
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import MapDashboard from './pages/MapDashboard';
import LocationRecommender from './pages/LocationRecommender';
import SimulatorPage from './pages/VppPage';
// import EnergyFlowDemoPage from './pages/EnergyFlowDemoPage';
import VppSimulationPage from './pages/VppSimulationPage';

import Chatbot from './components/Chatbot';
import './App.css';


function App() {
  const location = useLocation();
  return (
    <>
      <nav style={{ padding: '1rem', background: '#eee' }}>
        <Link to="/" style={{ marginRight: '1rem' }}>Map</Link>
        <Link to="/recommend">Recommender</Link>
  <Link to="/vpp" style={{ marginLeft: '1rem' }}>Simulator</Link>

  <Link to="/vpp-simulation" style={{ marginLeft: '1rem', color: '#FFD600' }}>VPP Simulation</Link>
      </nav>
      <Routes>
        <Route path="/" element={<MapDashboard />} />
        <Route path="/recommend" element={<LocationRecommender />} />
  <Route path="/vpp" element={<SimulatorPage />} />

  <Route path="/vpp-simulation" element={<VppSimulationPage />} />
      </Routes>
      {location.pathname === '/' && <Chatbot />}
    </>
  );
}

const AppWithRouter = () => (
  <Router>
    <App />
  </Router>
);

export default AppWithRouter;
