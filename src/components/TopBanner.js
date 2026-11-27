import React from 'react';
import { Link } from 'react-router-dom';

function TopBanner({ navOpen, onToggleMenu, onCloseMenu }) {
  return (
    <nav className="navbar" aria-label="Primary">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <span className="logo-accent">Andru</span> Tjalas
        </Link>
        <button className="menu-toggle" onClick={onToggleMenu} aria-expanded={navOpen} aria-controls="primary-nav-menu" aria-label="Toggle navigation menu">
          ☰
        </button>
        <ul id="primary-nav-menu" className={`nav-menu ${navOpen ? 'active' : ''}`}>
          <li className="nav-item">
            <Link to="/" className="nav-link" onClick={onCloseMenu}>
              Home
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/projects" className="nav-link" onClick={onCloseMenu}>
              Projects
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/about" className="nav-link" onClick={onCloseMenu}>
              About
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default TopBanner;
