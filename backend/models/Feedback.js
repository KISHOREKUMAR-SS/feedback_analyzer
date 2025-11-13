const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    title: {
      type: String,
      required: [true, 'Please provide feedback title'],
      trim: true,
      maxlength: [200, 'Title cannot exceed 200 characters']
    },
    content: {
      type: String,
      required: [true, 'Please provide feedback content'],
      maxlength: [5000, 'Feedback cannot exceed 5000 characters']
    },
    category: {
      type: String,
      enum: ['bug', 'feature_request', 'improvement', 'complaint', 'suggestion', 'other'],
      default: 'other'
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
      default: 3
    },
    sentiment: {
      type: String,
      enum: ['positive', 'neutral', 'negative'],
      default: 'neutral'
    },
    status: {
      type: String,
      enum: ['pending', 'reviewed', 'processing', 'completed'],
      default: 'pending'
    },
    tags: [String],
    metadata: {
      device: String,
      browser: String,
      location: String,
      userAgent: String
    },
    createdAt: {
      type: Date,
      default: Date.now
    },
    updatedAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Feedback', feedbackSchema);
