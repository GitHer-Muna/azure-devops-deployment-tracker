import React, { useState, useEffect } from 'react';
import './App.css';
import Dashboard from './components/Dashboard';
import Header from './components/Header';
import Footer from './components/Footer';

/**
 * Main Application Component
 *
 * This is the root component of the Deployment Tracker application.
 * It manages the overall layout and provides real-time clock functionality
 * to child components.
 */
function App() {
  // State to track current time for real-time display
  const [currentTime, setCurrentTime] = useState(new Date());

  // Effect to update current time every second for live clock display
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Cleanup interval on component unmount
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="App">
      {/* Header component with real-time clock */}
      <Header currentTime={currentTime} />

      {/* Main dashboard displaying deployment information */}
      <Dashboard />

      {/* Footer with application information */}
      <Footer />
    </div>
  );
}

export default App;
