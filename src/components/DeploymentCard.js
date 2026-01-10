import React from 'react';
import './DeploymentCard.css';

/**
 * DeploymentCard Component - Individual Deployment Display
 *
 * Renders a single deployment entry with status indicators, environment badges,
 * timestamps, and deployment details. Supports different status types (success,
 * failed, in-progress) with appropriate visual indicators.
 */
function DeploymentCard({ deployment }) {
  // Get color for status indicator
  const getStatusColor = (status) => {
    switch(status) {
      case 'success': return '#10b981';    // Green
      case 'failed': return '#ef4444';     // Red
      case 'in-progress': return '#f59e0b'; // Yellow/Orange
      default: return '#6b7280';           // Gray
    }
  };

  // Get status icon based on deployment status
  const getStatusIcon = (status) => {
    switch(status) {
      case 'success':
        return (
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <circle cx="10" cy="10" r="10" fill="#10b981"/>
            <path d="M6 10L9 13L14 7" stroke="white" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        );
      case 'failed':
        return (
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <circle cx="10" cy="10" r="10" fill="#ef4444"/>
            <path d="M7 7L13 13M13 7L7 13" stroke="white" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        );
      case 'in-progress':
        return (
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="spinner">
            <circle cx="10" cy="10" r="8" stroke="#f59e0b" strokeWidth="3" fill="none" strokeDasharray="40 10"/>
          </svg>
        );
      default:
        return null;
    }
  };

  // Get color for environment badge
  const getEnvironmentColor = (env) => {
    switch(env) {
      case 'production': return '#dc2626';  // Red
      case 'staging': return '#f59e0b';     // Yellow
      case 'development': return '#3b82f6'; // Blue
      default: return '#6b7280';           // Gray
    }
  };

  // Format timestamp to show relative time (e.g., "2h ago", "30m ago")
  const formatTimestamp = (date) => {
    const now = new Date();
    const diff = Math.floor((now - date) / 1000);

    if (diff < 60) return `${diff}s ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return date.toLocaleString();
  };

  return (
    <div className="deployment-card">
      <div className="card-header">
        <div className="project-info">
          <h3>{deployment.projectName}</h3>
          <span className="version">{deployment.version}</span>
        </div>
        <div className="status-badge" style={{ borderColor: getStatusColor(deployment.status) }}>
          {getStatusIcon(deployment.status)}
          <span style={{ color: getStatusColor(deployment.status) }}>
            {deployment.status.toUpperCase()}
          </span>
        </div>
      </div>

      <div className="card-body">
        <div className="deployment-details">
          <div className="detail-row">
            <span className="label">Environment:</span>
            <span className="environment-tag" style={{ backgroundColor: getEnvironmentColor(deployment.environment) }}>
              {deployment.environment}
            </span>
          </div>
          <div className="detail-row">
            <span className="label">Deployed by:</span>
            <span className="value">{deployment.deployedBy}</span>
          </div>
          <div className="detail-row">
            <span className="label">Commit:</span>
            <span className="commit-hash">{deployment.commitHash}</span>
          </div>
          <div className="detail-row">
            <span className="label">Duration:</span>
            <span className="value">{deployment.duration}</span>
          </div>
          <div className="detail-row">
            <span className="label">Time:</span>
            <span className="value timestamp">{formatTimestamp(deployment.timestamp)}</span>
          </div>
        </div>

        {deployment.errorMessage && (
          <div className="error-message">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 1L1 14h14L8 1z" stroke="#ef4444" strokeWidth="1.5" fill="none"/>
              <path d="M8 6v4M8 11v1" stroke="#ef4444" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <span>{deployment.errorMessage}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default DeploymentCard;
