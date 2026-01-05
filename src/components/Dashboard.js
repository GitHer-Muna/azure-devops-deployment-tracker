import React, { useState, useEffect } from 'react';
import './Dashboard.css';
import DeploymentCard from './DeploymentCard';
import EnvironmentStatus from './EnvironmentStatus';
import MetricsPanel from './MetricsPanel';

function Dashboard() {
  const [deployments, setDeployments] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    // Simulating real deployment data
    const mockDeployments = [
      {
        id: 1,
        projectName: 'Customer Portal API',
        version: 'v2.4.1',
        environment: 'production',
        status: 'success',
        deployedBy: 'Sarah Chen',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        duration: '4m 32s',
        commitHash: 'a3f82c1'
      },
      {
        id: 2,
        projectName: 'Analytics Dashboard',
        version: 'v1.8.0',
        environment: 'staging',
        status: 'in-progress',
        deployedBy: 'Mike Johnson',
        timestamp: new Date(Date.now() - 15 * 60 * 1000),
        duration: '2m 18s',
        commitHash: 'b7e92d4'
      },
      {
        id: 3,
        projectName: 'Payment Gateway',
        version: 'v3.1.2',
        environment: 'production',
        status: 'success',
        deployedBy: 'Alex Rodriguez',
        timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
        duration: '6m 45s',
        commitHash: 'c9d41e8'
      },
      {
        id: 4,
        projectName: 'Mobile Backend',
        version: 'v2.0.3',
        environment: 'development',
        status: 'failed',
        deployedBy: 'Emma Davis',
        timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
        duration: '1m 52s',
        commitHash: 'd2a83f7',
        errorMessage: 'Database migration failed: Connection timeout'
      },
      {
        id: 5,
        projectName: 'User Management Service',
        version: 'v1.5.4',
        environment: 'staging',
        status: 'success',
        deployedBy: 'James Wilson',
        timestamp: new Date(Date.now() - 30 * 60 * 1000),
        duration: '3m 21s',
        commitHash: 'e5c72b9'
      },
      {
        id: 6,
        projectName: 'Notification Service',
        version: 'v2.2.0',
        environment: 'production',
        status: 'success',
        deployedBy: 'Lisa Anderson',
        timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
        duration: '2m 55s',
        commitHash: 'f8d93a2'
      }
    ];

    setDeployments(mockDeployments);
  }, []);

  const filteredDeployments = deployments.filter(deployment => {
    if (filter === 'all') return true;
    return deployment.environment === filter;
  });

  return (
    <main className="dashboard">
      <div className="dashboard-container">
        <MetricsPanel deployments={deployments} />
        
        <EnvironmentStatus deployments={deployments} />

        <div className="deployments-section">
          <div className="section-header">
            <h2>Recent Deployments</h2>
            <div className="filter-tabs">
              <button 
                className={filter === 'all' ? 'active' : ''} 
                onClick={() => setFilter('all')}
              >
                All
              </button>
              <button 
                className={filter === 'production' ? 'active' : ''} 
                onClick={() => setFilter('production')}
              >
                Production
              </button>
              <button 
                className={filter === 'staging' ? 'active' : ''} 
                onClick={() => setFilter('staging')}
              >
                Staging
              </button>
              <button 
                className={filter === 'development' ? 'active' : ''} 
                onClick={() => setFilter('development')}
              >
                Development
              </button>
            </div>
          </div>

          <div className="deployments-grid">
            {filteredDeployments.map(deployment => (
              <DeploymentCard key={deployment.id} deployment={deployment} />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

export default Dashboard;
