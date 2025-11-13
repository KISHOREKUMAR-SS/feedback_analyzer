import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { feedbackService } from '../services/api';
import '../styles/SubmitFeedback.css';

function SubmitFeedback() {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: 'other',
    rating: 3,
    tags: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'rating' ? parseInt(value) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const dataToSubmit = {
        ...formData,
        tags: formData.tags.split(',').map((tag) => tag.trim()).filter(Boolean),
      };

      await feedbackService.submitFeedback(dataToSubmit);
      setSuccess('Feedback submitted successfully!');
      setFormData({
        title: '',
        content: '',
        category: 'other',
        rating: 3,
        tags: '',
      });

      setTimeout(() => navigate('/my-feedback'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit feedback');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="submit-feedback-container">
      <div className="form-card">
        <h1>Submit Feedback</h1>
        <p>Share your thoughts and help us improve</p>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Title *</label>
            <input
              id="title"
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Brief title of your feedback"
              maxLength="200"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="content">Feedback Content *</label>
            <textarea
              id="content"
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder="Detailed feedback content..."
              rows="6"
              maxLength="5000"
              required
            />
            <small>{formData.content.length}/5000 characters</small>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="category">Category *</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                <option value="bug">Bug Report</option>
                <option value="feature_request">Feature Request</option>
                <option value="improvement">Improvement</option>
                <option value="complaint">Complaint</option>
                <option value="suggestion">Suggestion</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="rating">Rating *</label>
              <input
                id="rating"
                type="range"
                name="rating"
                min="1"
                max="5"
                value={formData.rating}
                onChange={handleChange}
              />
              <div className="rating-display">
                {formData.rating} ⭐
              </div>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="tags">Tags (comma separated)</label>
            <input
              id="tags"
              type="text"
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              placeholder="e.g., bug, ui, performance"
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Submitting...' : 'Submit Feedback'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default SubmitFeedback;
