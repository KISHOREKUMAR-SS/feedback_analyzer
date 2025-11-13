import React, { useState, useEffect } from 'react';
import { visualizationService } from '../services/api';
import '../styles/Analytics.css';
import Chart from '../components/Chart';

function Analytics() {
  const [charts, setCharts] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCharts();
  }, []);

  const fetchCharts = async () => {
    try {
      setLoading(true);
      const response = await visualizationService.getAllCharts();
      setCharts(response.data.charts);
    } catch (err) {
      setError('Failed to load analytics');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading analytics...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="analytics-container">
      <div className="analytics-header">
        <div className="header-content">
          <h1>📈 Analytics</h1>
          <p>Comprehensive feedback analysis and insights</p>
        </div>
        <button onClick={fetchCharts} className="btn btn-primary">
          🔄 Refresh Data
        </button>
      </div>

      <div className="analytics-grid">
        {charts.sentiment && (
          <div className="chart-card">
            <h2>📊 Sentiment Analysis</h2>
            <Chart
              type="pie"
              labels={charts.sentiment.labels}
              data={charts.sentiment.data}
            />
            {charts.sentiment.summary && (
              <div className="chart-summary">
                <p><strong>✅ Positive:</strong> {charts.sentiment.summary.positive}</p>
                <p><strong>➖ Neutral:</strong> {charts.sentiment.summary.neutral}</p>
                <p><strong>❌ Negative:</strong> {charts.sentiment.summary.negative}</p>
              </div>
            )}
          </div>
        )}

        {charts.rating && (
          <div className="chart-card">
            <h2>⭐ Rating Distribution</h2>
            <Chart
              type="bar"
              labels={charts.rating.labels}
              data={charts.rating.data}
            />
            {charts.rating.summary && (
              <div className="chart-summary">
                <p><strong>Average Rating:</strong> {charts.rating.summary.average}</p>
              </div>
            )}
          </div>
        )}

        {charts.category && (
          <div className="chart-card">
            <h2>📁 Feedback Categories</h2>
            <Chart
              type="bar"
              labels={charts.category.labels}
              data={charts.category.data}
            />
          </div>
        )}

        {charts.keywords && (
          <div className="chart-card">
            <h2>🔑 Top Keywords</h2>
            <Chart
              type="bar"
              labels={charts.keywords.labels}
              data={charts.keywords.data}
            />
          </div>
        )}

        {charts.emotions && (
          <div className="chart-card">
            <h2>😊 Emotion Analysis</h2>
            <Chart
              type="radar"
              labels={charts.emotions.labels}
              data={charts.emotions.data}
            />
          </div>
        )}

        {charts.priority && (
          <div className="chart-card">
            <h2>🎯 Priority Distribution</h2>
            <Chart
              type="doughnut"
              labels={charts.priority.labels}
              data={charts.priority.data}
            />
          </div>
        )}

        {charts.trend && (
          <div className="chart-card full-width">
            <h2>📈 Feedback Trend Over Time</h2>
            <Chart
              type="line"
              labels={charts.trend.dates}
              data={charts.trend.data}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default Analytics;
