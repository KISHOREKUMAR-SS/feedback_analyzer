import React from 'react';
import '../styles/FeedbackCard.css';

function FeedbackCard({ feedback, onDelete, onAnalyze }) {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString();
  };

  const getCategoryColor = (category) => {
    const colors = {
      bug: '#ff4757',
      feature_request: '#00b894',
      improvement: '#ffa502',
      complaint: '#ff6b6b',
      suggestion: '#5f27cd',
      other: '#95a5a6',
    };
    return colors[category] || '#95a5a6';
  };

  const getRatingColor = (rating) => {
    if (rating >= 4) return '#00b894';
    if (rating >= 3) return '#ffa502';
    return '#ff4757';
  };

  return (
    <div className="feedback-card">
      <div className="card-header">
        <h3>{feedback.title}</h3>
        <span
          className="category-badge"
          style={{ backgroundColor: getCategoryColor(feedback.category) }}
        >
          {feedback.category.replace('_', ' ')}
        </span>
      </div>

      <p className="feedback-content">{feedback.content}</p>

      <div className="card-meta">
        <div className="meta-item">
          <span className="meta-label">Rating:</span>
          <span className="meta-value" style={{ color: getRatingColor(feedback.rating) }}>
            {'⭐'.repeat(feedback.rating)} ({feedback.rating}/5)
          </span>
        </div>
        <div className="meta-item">
          <span className="meta-label">Status:</span>
          <span className="meta-value">{feedback.status}</span>
        </div>
        <div className="meta-item">
          <span className="meta-label">Date:</span>
          <span className="meta-value">{formatDate(feedback.createdAt)}</span>
        </div>
      </div>

      {feedback.tags && feedback.tags.length > 0 && (
        <div className="tags">
          {feedback.tags.map((tag, index) => (
            <span key={index} className="tag">
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="card-actions">
        <button onClick={() => onAnalyze(feedback._id)} className="btn btn-small btn-primary">
          Analyze
        </button>
        <button onClick={() => onDelete(feedback._id)} className="btn btn-small btn-danger">
          Delete
        </button>
      </div>
    </div>
  );
}

export default FeedbackCard;
