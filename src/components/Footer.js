import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>&copy; 2026 Deployment Tracker. DevOps Pipeline Monitoring System.</p>
        <div className="footer-links">
          <a href="#docs">Documentation</a>
          <a href="#api">API</a>
          <a href="#support">Support</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
