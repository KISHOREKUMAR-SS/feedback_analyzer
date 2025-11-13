import React, { useState, useEffect } from 'react';
import { feedbackService, analysisService } from '../services/api';
import '../styles/MyFeedback.css';
import FeedbackCard from '../components/FeedbackCard';

function MyFeedback() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const fetchFeedbacks = async () => {
    try {
      setLoading(true);
      const response = await feedbackService.getUserFeedback();
      setFeedbacks(response.data.feedbacks);
    } catch (err) {
      setError('Failed to load feedback');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this feedback?')) {
      try {
        await feedbackService.deleteFeedback(id);
        setFeedbacks(feedbacks.filter((f) => f._id !== id));
      } catch (err) {
        setError('Failed to delete feedback');
      }
    }
  };

  const handleAnalyze = async (id) => {
    try {
      await analysisService.analyzeFeedback(id);
      alert('Feedback analyzed successfully!');
      fetchFeedbacks();
    } catch (err) {
      alert('Failed to analyze feedback');
    }
  };

  const filteredFeedbacks = feedbacks.filter((feedback) => {
    if (filter === 'all') return true;
    return feedback.category === filter;
  });

  if (loading) return <div className="loading">Loading feedback...</div>;

  return (
    <div className="my-feedback-container">
      <div className="feedback-header">
        <h1>My Feedback</h1>
        <p>Total: {filteredFeedbacks.length} feedback items</p>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="filter-section">
        <label htmlFor="category-filter">Filter by Category:</label>
        <select
          id="category-filter"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All Categories</option>
          <option value="bug">Bug Report</option>
          <option value="feature_request">Feature Request</option>
          <option value="improvement">Improvement</option>
          <option value="complaint">Complaint</option>
          <option value="suggestion">Suggestion</option>
          <option value="other">Other</option>
        </select>
      </div>

      {filteredFeedbacks.length === 0 ? (
        <div className="empty-state">
          <p>No feedback found. Start by submitting your first feedback!</p>
        </div>
      ) : (
        <div className="feedback-list">
          {filteredFeedbacks.map((feedback) => (
            <FeedbackCard
              key={feedback._id}
              feedback={feedback}
              onDelete={handleDelete}
              onAnalyze={handleAnalyze}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default MyFeedback;
