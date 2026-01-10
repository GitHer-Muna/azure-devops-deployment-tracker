import React from 'react';
import './Footer.css';

/**
 * Footer Component - Application Footer
 *
 * Displays copyright information, current year, and navigation links.
 * Provides consistent branding and legal information at the bottom of the page.
 */
function Footer() {
  // Get current year for copyright notice
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        {/* Copyright notice with dynamic year */}
        <p>&copy; {currentYear} Deployment Tracker. DevOps Pipeline Monitoring System.</p>

        {/* Placeholder navigation links for future features */}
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
