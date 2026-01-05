import React from 'react';
import './MetricsPanel.css';

function MetricsPanel({ deployments }) {
  const totalDeployments = deployments.length;
  const successfulDeployments = deployments.filter(d => d.status === 'success').length;
  const failedDeployments = deployments.filter(d => d.status === 'failed').length;
  const inProgressDeployments = deployments.filter(d => d.status === 'in-progress').length;
  const successRate = totalDeployments > 0 ? Math.round((successfulDeployments / totalDeployments) * 100) : 0;

  const metrics = [
    {
      label: 'Total Deployments',
      value: totalDeployments,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="#0078D4" strokeWidth="2" fill="none"/>
          <path d="M2 17L12 22L22 17" stroke="#0078D4" strokeWidth="2"/>
          <path d="M2 12L12 17L22 12" stroke="#0078D4" strokeWidth="2"/>
        </svg>
      ),
      color: '#0078D4'
    },
    {
      label: 'Successful',
      value: successfulDeployments,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="#10b981" strokeWidth="2" fill="none"/>
          <path d="M8 12L11 15L16 9" stroke="#10b981" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      ),
      color: '#10b981'
    },
    {
      label: 'Failed',
      value: failedDeployments,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="#ef4444" strokeWidth="2" fill="none"/>
          <path d="M9 9L15 15M15 9L9 15" stroke="#ef4444" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      ),
      color: '#ef4444'
    },
    {
      label: 'In Progress',
      value: inProgressDeployments,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="#f59e0b" strokeWidth="2" fill="none" strokeDasharray="50 10"/>
          <path d="M12 6v6l4 4" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      ),
      color: '#f59e0b'
    },
    {
      label: 'Success Rate',
      value: `${successRate}%`,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M3 17L9 11L13 15L21 7" stroke="#8b5cf6" strokeWidth="2" strokeLinecap="round" fill="none"/>
          <circle cx="3" cy="17" r="2" fill="#8b5cf6"/>
          <circle cx="9" cy="11" r="2" fill="#8b5cf6"/>
          <circle cx="13" cy="15" r="2" fill="#8b5cf6"/>
          <circle cx="21" cy="7" r="2" fill="#8b5cf6"/>
        </svg>
      ),
      color: '#8b5cf6'
    }
  ];

  return (
    <div className="metrics-panel">
      {metrics.map((metric, index) => (
        <div key={index} className="metric-card">
          <div className="metric-icon" style={{ color: metric.color }}>
            {metric.icon}
          </div>
          <div className="metric-content">
            <div className="metric-value" style={{ color: metric.color }}>
              {metric.value}
            </div>
            <div className="metric-label">{metric.label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default MetricsPanel;
