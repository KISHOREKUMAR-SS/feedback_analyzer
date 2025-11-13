const Feedback = require('../models/Feedback');
const Analysis = require('../models/Analysis');
const visualizationModule = require('../modules/visualization');

// Get dashboard data
exports.getDashboard = async (req, res) => {
  try {
    const feedbacks = await Feedback.find({ userId: req.userId });
    
    const dashboard = visualizationModule.generateDashboard(feedbacks);

    res.json({
      message: 'Dashboard data generated',
      dashboard
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({ message: 'Error generating dashboard' });
  }
};

// Get sentiment chart
exports.getSentimentChart = async (req, res) => {
  try {
    const feedbacks = await Feedback.find({ userId: req.userId });
    const chart = visualizationModule.generateSentimentChart(feedbacks);

    res.json({ chart });
  } catch (error) {
    res.status(500).json({ message: 'Error generating sentiment chart' });
  }
};

// Get rating chart
exports.getRatingChart = async (req, res) => {
  try {
    const feedbacks = await Feedback.find({ userId: req.userId });
    const chart = visualizationModule.generateRatingChart(feedbacks);

    res.json({ chart });
  } catch (error) {
    res.status(500).json({ message: 'Error generating rating chart' });
  }
};

// Get category chart
exports.getCategoryChart = async (req, res) => {
  try {
    const feedbacks = await Feedback.find({ userId: req.userId });
    const chart = visualizationModule.generateCategoryChart(feedbacks);

    res.json({ chart });
  } catch (error) {
    res.status(500).json({ message: 'Error generating category chart' });
  }
};

// Get keywords chart
exports.getKeywordsChart = async (req, res) => {
  try {
    const feedbacks = await Feedback.find({ userId: req.userId });
    const chart = visualizationModule.generateKeywordsChart(feedbacks);

    res.json({ chart });
  } catch (error) {
    res.status(500).json({ message: 'Error generating keywords chart' });
  }
};

// Get emotions chart
exports.getEmotionsChart = async (req, res) => {
  try {
    const feedbacks = await Feedback.find({ userId: req.userId });
    const chart = visualizationModule.generateEmotionsChart(feedbacks);

    res.json({ chart });
  } catch (error) {
    res.status(500).json({ message: 'Error generating emotions chart' });
  }
};

// Get priority chart
exports.getPriorityChart = async (req, res) => {
  try {
    const feedbacks = await Feedback.find({ userId: req.userId });
    const chart = visualizationModule.generatePriorityChart(feedbacks);

    res.json({ chart });
  } catch (error) {
    res.status(500).json({ message: 'Error generating priority chart' });
  }
};

// Get trend analysis
exports.getTrendAnalysis = async (req, res) => {
  try {
    const feedbacks = await Feedback.find({ userId: req.userId });
    const trend = visualizationModule.generateTrendAnalysis(feedbacks);

    res.json({ trend });
  } catch (error) {
    res.status(500).json({ message: 'Error generating trend analysis' });
  }
};

// Get all charts in one request
exports.getAllCharts = async (req, res) => {
  try {
    const feedbacks = await Feedback.find({ userId: req.userId });

    const charts = {
      sentiment: visualizationModule.generateSentimentChart(feedbacks),
      rating: visualizationModule.generateRatingChart(feedbacks),
      category: visualizationModule.generateCategoryChart(feedbacks),
      keywords: visualizationModule.generateKeywordsChart(feedbacks),
      emotions: visualizationModule.generateEmotionsChart(feedbacks),
      priority: visualizationModule.generatePriorityChart(feedbacks),
      trend: visualizationModule.generateTrendAnalysis(feedbacks)
    };

    res.json({ charts });
  } catch (error) {
    console.error('Chart error:', error);
    res.status(500).json({ message: 'Error generating charts' });
  }
};
