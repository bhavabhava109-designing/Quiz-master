import React from 'react';
import { Sparkles, HelpCircle } from 'lucide-react';

export default function Navbar({ onReset }) {
  return (
    <nav className="navbar glass-panel animate-fade-in">
      <div className="navbar-logo" onClick={onReset} style={{ cursor: 'pointer' }}>
        <div className="logo-icon-box">
          <Sparkles className="logo-sparkle-icon" size={18} />
        </div>
        <h1>Quiz<span className="accent-text">Master</span></h1>
        <span className="glowing-dot"></span>
      </div>
      
      <div className="navbar-links">
        <div className="nav-item">
          <HelpCircle size={15} />
          <span>React Arena</span>
        </div>
      </div>
    </nav>
  );
}
