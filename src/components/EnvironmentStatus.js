import React from 'react';
import './EnvironmentStatus.css';

function EnvironmentStatus({ deployments }) {
  const getEnvironmentData = (env) => {
    const envDeployments = deployments.filter(d => d.environment === env);
    const lastDeployment = envDeployments[0];
    const successCount = envDeployments.filter(d => d.status === 'success').length;
    const totalCount = envDeployments.length;
    
    return {
      name: env,
      status: lastDeployment?.status || 'idle',
      lastDeployment: lastDeployment,
      successRate: totalCount > 0 ? Math.round((successCount / totalCount) * 100) : 0,
      totalDeployments: totalCount
    };
  };

  const environments = [
    getEnvironmentData('production'),
    getEnvironmentData('staging'),
    getEnvironmentData('development')
  ];

  const getStatusIndicator = (status) => {
    switch(status) {
      case 'success':
        return <div className="status-dot success"></div>;
      case 'failed':
        return <div className="status-dot failed"></div>;
      case 'in-progress':
        return <div className="status-dot in-progress"></div>;
      default:
        return <div className="status-dot idle"></div>;
    }
  };

  return (
    <div className="environment-status-section">
      <h2>Environment Health</h2>
      <div className="environment-grid">
        {environments.map(env => (
          <div key={env.name} className="environment-card">
            <div className="env-header">
              <h3>{env.name.charAt(0).toUpperCase() + env.name.slice(1)}</h3>
              {getStatusIndicator(env.status)}
            </div>
            <div className="env-stats">
              <div className="stat">
                <span className="stat-label">Success Rate</span>
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ width: `${env.successRate}%` }}
                  ></div>
                </div>
                <span className="stat-value">{env.successRate}%</span>
              </div>
              <div className="stat">
                <span className="stat-label">Total Deployments</span>
                <span className="stat-value large">{env.totalDeployments}</span>
              </div>
              {env.lastDeployment && (
                <div className="last-deployment-info">
                  <span className="label">Latest:</span>
                  <span className="project-name">{env.lastDeployment.projectName}</span>
                  <span className="version-small">{env.lastDeployment.version}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default EnvironmentStatus;
