import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

/**
 * Application Entry Point
 *
 * This file serves as the entry point for the React application.
 * It renders the root App component into the DOM element with id 'root'.
 * Uses React 18's createRoot API for concurrent features and improved performance.
 */

// Create root container for React 18 concurrent features
const root = ReactDOM.createRoot(document.getElementById('root'));

// Render the main App component wrapped in StrictMode for development warnings
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
