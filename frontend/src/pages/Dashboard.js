import React, { useState, useEffect } from 'react';
import { visualizationService } from '../services/api';
import '../styles/Dashboard.css';
import Chart from '../components/Chart';

function Dashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      const response = await visualizationService.getDashboard();
      setDashboard(response.data.dashboard);
    } catch (err) {
      setError('Failed to load dashboard');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading dashboard...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!dashboard) return <div className="error">No data available</div>;

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div className="header-content">
          <h1>Dashboard</h1>
          <p>Analytics Overview</p>
        </div>
        <button onClick={fetchDashboard} className="btn btn-primary">
          🔄 Refresh
        </button>
      </div>

      {dashboard.summary && (
        <div className="summary-cards">
          <div className="summary-card">
            <h3>Total Feedback</h3>
            <p className="value">{dashboard.summary.totalFeedback}</p>
          </div>
          <div className="summary-card">
            <h3>Average Rating</h3>
            <p className="value">{dashboard.summary.averageRating} ⭐</p>
          </div>
          <div className="summary-card">
            <h3>Last Updated</h3>
            <p className="value">{new Date(dashboard.summary.lastUpdated).toLocaleDateString()}</p>
          </div>
        </div>
      )}

      <div className="charts-grid">
        {dashboard.charts?.sentiment && (
          <div className="chart-card">
            <h2>📊 Sentiment Distribution</h2>
            <Chart
              type="pie"
              labels={dashboard.charts.sentiment.labels}
              data={dashboard.charts.sentiment.data}
            />
          </div>
        )}

        {dashboard.charts?.rating && (
          <div className="chart-card">
            <h2>⭐ Rating Distribution</h2>
            <Chart
              type="bar"
              labels={dashboard.charts.rating.labels}
              data={dashboard.charts.rating.data}
            />
          </div>
        )}

        {dashboard.charts?.category && (
          <div className="chart-card">
            <h2>📁 Feedback Categories</h2>
            <Chart
              type="bar"
              labels={dashboard.charts.category.labels}
              data={dashboard.charts.category.data}
            />
          </div>
        )}

        {dashboard.charts?.priority && (
          <div className="chart-card">
            <h2>🎯 Priority Distribution</h2>
            <Chart
              type="doughnut"
              labels={dashboard.charts.priority.labels}
              data={dashboard.charts.priority.data}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
