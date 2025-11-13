const mongoose = require('mongoose');

const analysisSchema = new mongoose.Schema(
  {
    feedbackId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Feedback',
      required: true
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    sentiment_score: {
      type: Number,
      min: 0,
      max: 1,
      default: 0.5
    },
    keywords: [String],
    topics: [String],
    emotions: {
      joy: Number,
      anger: Number,
      sadness: Number,
      fear: Number,
      surprise: Number,
      trust: Number
    },
    sentiment_label: {
      type: String,
      enum: ['positive', 'neutral', 'negative'],
      default: 'neutral'
    },
    priority: {
      type: String,
      enum: ['low', 'medium', 'high', 'critical'],
      default: 'medium'
    },
    insights: String,
    recommendations: [String],
    analyzedAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Analysis', analysisSchema);
