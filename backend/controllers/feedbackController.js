const Feedback = require('../models/Feedback');
const { validationResult } = require('express-validator');

// Submit feedback
exports.submitFeedback = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, content, category, rating, tags, metadata } = req.body;

    const feedback = new Feedback({
      userId: req.userId,
      title,
      content,
      category,
      rating,
      tags: tags || [],
      metadata: metadata || {}
    });

    await feedback.save();

    res.status(201).json({
      message: 'Feedback submitted successfully',
      feedback
    });
  } catch (error) {
    console.error('Error submitting feedback:', error);
    res.status(500).json({ message: 'Error submitting feedback' });
  }
};

// Get user's feedback
exports.getUserFeedback = async (req, res) => {
  try {
    const feedbacks = await Feedback.find({ userId: req.userId }).sort({ createdAt: -1 });
    res.json({
      count: feedbacks.length,
      feedbacks
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching feedback' });
  }
};

// Get all feedback (admin)
exports.getAllFeedback = async (req, res) => {
  try {
    const { category, status, rating } = req.query;
    let filter = {};

    if (category) filter.category = category;
    if (status) filter.status = status;
    if (rating) filter.rating = parseInt(rating);

    const feedbacks = await Feedback.find(filter)
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });

    res.json({
      count: feedbacks.length,
      feedbacks
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching feedback' });
  }
};

// Get feedback by ID
exports.getFeedbackById = async (req, res) => {
  try {
    const feedback = await Feedback.findById(req.params.id).populate('userId', 'name email');
    
    if (!feedback) {
      return res.status(404).json({ message: 'Feedback not found' });
    }

    res.json({ feedback });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching feedback' });
  }
};

// Update feedback status
exports.updateFeedbackStatus = async (req, res) => {
  try {
    const { status } = req.body;
    
    const feedback = await Feedback.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!feedback) {
      return res.status(404).json({ message: 'Feedback not found' });
    }

    res.json({
      message: 'Feedback status updated',
      feedback
    });
  } catch (error) {
    res.status(500).json({ message: 'Error updating feedback' });
  }
};

// Delete feedback
exports.deleteFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.findByIdAndDelete(req.params.id);
    
    if (!feedback) {
      return res.status(404).json({ message: 'Feedback not found' });
    }

    res.json({ message: 'Feedback deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting feedback' });
  }
};
