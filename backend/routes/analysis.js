const express = require('express');
const analysisController = require('../controllers/analysisController');
const auth = require('../middleware/auth');

const router = express.Router();

// Protected routes
router.post('/:feedbackId', auth, analysisController.analyzeFeedback);
router.get('/:feedbackId', auth, analysisController.getAnalysis);
router.get('/user/all', auth, analysisController.getUserAnalyses);
router.get('/insights/summary', auth, analysisController.getInsights);

module.exports = router;
