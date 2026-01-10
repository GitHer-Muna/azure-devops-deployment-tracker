import React from 'react';
import './Header.css';

/**
 * Header Component - Application Header with Real-time Clock
 *
 * Displays the application logo, title, tagline, and a live-updating
 * date/time display. Receives currentTime as a prop from the parent App component.
 */
function Header({ currentTime }) {
  // Format time in 24-hour format (HH:MM:SS)
  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  // Format date with full weekday and month names
  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-left">
          {/* Application logo with deployment-themed icon */}
          <div className="logo">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="6" fill="#0078D4"/>
              <path d="M8 12L16 8L24 12V20L16 24L8 20V12Z" stroke="white" strokeWidth="2" fill="none"/>
              <circle cx="16" cy="16" r="3" fill="white"/>
            </svg>
          </div>

          {/* Application title and tagline */}
          <div className="header-info">
            <h1>Deployment Tracker</h1>
            <p className="tagline">Real-time DevOps Pipeline Monitor</p>
          </div>
        </div>

        {/* Real-time date and time display */}
        <div className="header-right">
          <div className="datetime">
            <div className="time">{formatTime(currentTime)}</div>
            <div className="date">{formatDate(currentTime)}</div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
