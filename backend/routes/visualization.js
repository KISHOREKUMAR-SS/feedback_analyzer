const express = require('express');
const visualizationController = require('../controllers/visualizationController');
const auth = require('../middleware/auth');

const router = express.Router();

// Protected routes
router.get('/dashboard', auth, visualizationController.getDashboard);
router.get('/charts/sentiment', auth, visualizationController.getSentimentChart);
router.get('/charts/rating', auth, visualizationController.getRatingChart);
router.get('/charts/category', auth, visualizationController.getCategoryChart);
router.get('/charts/keywords', auth, visualizationController.getKeywordsChart);
router.get('/charts/emotions', auth, visualizationController.getEmotionsChart);
router.get('/charts/priority', auth, visualizationController.getPriorityChart);
router.get('/charts/trend', auth, visualizationController.getTrendAnalysis);
router.get('/charts/all', auth, visualizationController.getAllCharts);

module.exports = router;
