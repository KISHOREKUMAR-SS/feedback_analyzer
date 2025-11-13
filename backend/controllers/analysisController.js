const Feedback = require('../models/Feedback');
const Analysis = require('../models/Analysis');
const analysisModule = require('../modules/analysis');
const preprocessingModule = require('../modules/preprocessing');

// Analyze single feedback
exports.analyzeFeedback = async (req, res) => {
  try {
    const { feedbackId } = req.params;

    const feedback = await Feedback.findById(feedbackId);
    if (!feedback) {
      return res.status(404).json({ message: 'Feedback not found' });
    }

    // Perform analysis
    const analysisResult = analysisModule.completeFeedbackAnalysis(feedback);

    // Save analysis to database
    let analysis = await Analysis.findOne({ feedbackId });
    if (!analysis) {
      analysis = new Analysis({
        feedbackId,
        userId: req.userId,
        ...analysisResult
      });
    } else {
      Object.assign(analysis, analysisResult);
    }

    await analysis.save();

    // Update feedback sentiment
    feedback.sentiment = analysisResult.sentiment_label;
    await feedback.save();

    res.json({
      message: 'Feedback analysis completed',
      analysis
    });
  } catch (error) {
    console.error('Analysis error:', error);
    res.status(500).json({ message: 'Error analyzing feedback' });
  }
};

// Get analysis by feedback ID
exports.getAnalysis = async (req, res) => {
  try {
    const { feedbackId } = req.params;

    const analysis = await Analysis.findOne({ feedbackId }).populate('feedbackId');
    if (!analysis) {
      return res.status(404).json({ message: 'Analysis not found' });
    }

    res.json({ analysis });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching analysis' });
  }
};

// Get user's all analyses
exports.getUserAnalyses = async (req, res) => {
  try {
    const analyses = await Analysis.find({ userId: req.userId })
      .populate('feedbackId')
      .sort({ analyzedAt: -1 });

    res.json({
      count: analyses.length,
      analyses
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching analyses' });
  }
};

// Analyze all feedbacks for insights
exports.getInsights = async (req, res) => {
  try {
    const feedbacks = await Feedback.find({ userId: req.userId }).populate('analysis');
    
    if (feedbacks.length === 0) {
      return res.json({
        message: 'No feedback data for analysis',
        insights: {}
      });
    }

    // Calculate aggregate statistics
    const totalFeedback = feedbacks.length;
    const avgRating = (feedbacks.reduce((sum, f) => sum + f.rating, 0) / totalFeedback).toFixed(2);
    
    const sentimentCounts = { positive: 0, neutral: 0, negative: 0 };
    const categoryCounts = {};
    const topKeywords = {};

    feedbacks.forEach(feedback => {
      // Count sentiments
      if (feedback.sentiment) {
        sentimentCounts[feedback.sentiment]++;
      }

      // Count categories
      categoryCounts[feedback.category] = (categoryCounts[feedback.category] || 0) + 1;
    });

    res.json({
      summary: {
        totalFeedback,
        averageRating: parseFloat(avgRating),
        sentimentDistribution: sentimentCounts,
        categoryDistribution: categoryCounts
      },
      feedbacks: feedbacks.length
    });
  } catch (error) {
    res.status(500).json({ message: 'Error generating insights' });
  }
};
