import React from 'react';
import { Link, useLocation } from 'react-router-dom';


import './Navbar.css';
import './NavbarModern.css';
import logo from '../images/Logo/Logo.png';

const navLinks = [
  { to: '/', label: 'Map', icon: '🗺️' },
  { to: '/recommend', label: 'Recommender', icon: '💡' },
  { to: '/vpp', label: 'VPP', icon: '⚡' },
];

const Navbar = () => {
  const location = useLocation();
  return (
    <nav className="navbar-glass">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', maxWidth: 1200, margin: '0 auto', padding: '0 24px', height: 68 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <img src={logo} alt="EnerMap Logo" className="navbar-logo" />
          <span className="navbar-title">EnergyMap</span>
        </div>
        <div className="navbar-links">
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`navbar-link${location.pathname === link.to ? ' active' : ''}`}
            >
              <span className="nav-icon">{link.icon}</span>
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
