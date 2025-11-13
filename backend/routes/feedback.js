const express = require('express');
const feedbackController = require('../controllers/feedbackController');
const auth = require('../middleware/auth');
const { body } = require('express-validator');

const router = express.Router();

// Validation middleware
const feedbackValidation = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('content').trim().notEmpty().withMessage('Content is required'),
  body('category').isIn(['bug', 'feature_request', 'improvement', 'complaint', 'suggestion', 'other']).withMessage('Invalid category'),
  body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5')
];

// Protected routes
router.post('/submit', auth, feedbackValidation, feedbackController.submitFeedback);
router.get('/my-feedback', auth, feedbackController.getUserFeedback);
router.get('/:id', auth, feedbackController.getFeedbackById);
router.patch('/:id/status', auth, feedbackController.updateFeedbackStatus);
router.delete('/:id', auth, feedbackController.deleteFeedback);

// Admin routes (get all feedback)
router.get('/', auth, feedbackController.getAllFeedback);

module.exports = router;
