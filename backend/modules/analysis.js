/**
 * Analysis Module
 * Performs sentiment analysis and extracts insights from feedback
 */

const natural = require('natural');
const preprocessingModule = require('./preprocessing');

class AnalysisModule {
  constructor() {
    this.classifier = new natural.BayesClassifier();
    this.initializeClassifier();
  }

  /**
   * Initialize the Bayes Classifier with training data
   */
  initializeClassifier() {
    // Positive training data
    const positiveExamples = [
      'excellent product', 'amazing experience', 'very happy', 'love it',
      'great service', 'wonderful', 'fantastic', 'outstanding', 'brilliant',
      'impressed', 'satisfied', 'good quality', 'highly recommend'
    ];

    // Negative training data
    const negativeExamples = [
      'terrible', 'awful', 'horrible', 'bad experience', 'disappointed',
      'poor quality', 'waste of money', 'useless', 'frustrating',
      'never again', 'disgusted', 'hate it', 'worst'
    ];

    // Neutral training data
    const neutralExamples = [
      'okay', 'average', 'normal', 'fine', 'acceptable', 'mediocre',
      'it works', 'standard', 'regular', 'nothing special'
    ];

    // Train classifier
    positiveExamples.forEach(text => this.classifier.addDocument(text, 'positive'));
    negativeExamples.forEach(text => this.classifier.addDocument(text, 'negative'));
    neutralExamples.forEach(text => this.classifier.addDocument(text, 'neutral'));

    this.classifier.train();
  }

  /**
   * Analyze sentiment of text
   */
  analyzeSentiment(text) {
    const cleaned = preprocessingModule.cleanText(text);
    const sentiment = this.classifier.classify(cleaned);
    
    // Calculate sentiment score (0-1)
    const scores = this.classifier.getClassifications(cleaned);
    let sentimentScore = 0.5;
    
    scores.forEach(([label, score]) => {
      if (label === 'positive') sentimentScore = score;
    });

    return {
      sentiment: sentiment,
      score: sentimentScore
    };
  }

  /**
   * Extract topics from text
   */
  extractTopics(text) {
    const keywords = preprocessingModule.extractKeywords(text, 5);
    
    // Topic mapping (customize based on your needs)
    const topicMapping = {
      'perform': 'Performance',
      'speed': 'Performance',
      'slow': 'Performance',
      'bug': 'Bug Report',
      'crash': 'Bug Report',
      'error': 'Bug Report',
      'feature': 'Feature Request',
      'request': 'Feature Request',
      'design': 'Design',
      'interface': 'Design',
      'support': 'Support',
      'help': 'Support',
      'price': 'Pricing',
      'cost': 'Pricing',
      'security': 'Security',
      'safe': 'Security'
    };

    const topics = new Set();
    keywords.forEach(keyword => {
      if (topicMapping[keyword]) {
        topics.add(topicMapping[keyword]);
      }
    });

    return Array.from(topics);
  }

  /**
   * Detect emotions in text (basic emotion detection)
   */
  detectEmotions(text) {
    const emotions = {
      joy: 0,
      anger: 0,
      sadness: 0,
      fear: 0,
      surprise: 0,
      trust: 0
    };

    const emotionKeywords = {
      joy: ['happy', 'love', 'excellent', 'amazing', 'awesome', 'great', 'wonderful'],
      anger: ['angry', 'furious', 'hate', 'terrible', 'awful', 'disgusting'],
      sadness: ['sad', 'disappointed', 'unhappy', 'depressed', 'miserable'],
      fear: ['scared', 'afraid', 'worried', 'anxious', 'nervous'],
      surprise: ['surprised', 'amazed', 'shocked', 'astonished', 'unexpected'],
      trust: ['trust', 'reliable', 'confident', 'assured', 'secure']
    };

    const cleaned = preprocessingModule.cleanText(text);
    const words = cleaned.split(' ');

    Object.keys(emotionKeywords).forEach(emotion => {
      emotionKeywords[emotion].forEach(keyword => {
        if (words.includes(keyword)) {
          emotions[emotion] += 1;
        }
      });
    });

    return emotions;
  }

  /**
   * Determine priority level based on feedback
   */
  determinePriority(feedback) {
    let priority = 'low';
    const { content, rating, category } = feedback;
    
    // Critical priority
    if (rating === 1 || category === 'bug' || content.includes('critical')) {
      priority = 'critical';
    }
    // High priority
    else if (rating === 2 || category === 'complaint' || content.includes('urgent')) {
      priority = 'high';
    }
    // Medium priority
    else if (category === 'improvement' || content.length > 500) {
      priority = 'medium';
    }

    return priority;
  }

  /**
   * Generate insights and recommendations
   */
  generateInsights(text, sentiment, topics) {
    let insights = '';
    let recommendations = [];

    // Sentiment-based insights
    if (sentiment.sentiment === 'positive') {
      insights = 'User expressed positive feedback. This is good news for the product/service.';
      recommendations.push('Consider highlighting this feedback in testimonials');
      recommendations.push('Share success story with the team');
    } else if (sentiment.sentiment === 'negative') {
      insights = 'User expressed negative feedback. This requires immediate attention.';
      recommendations.push('Contact user for detailed information');
      recommendations.push('Escalate to relevant department for resolution');
      recommendations.push('Follow up with user after resolution');
    } else {
      insights = 'User provided neutral feedback. May need clarification.';
      recommendations.push('Engage with user for more details');
      recommendations.push('Schedule follow-up conversation');
    }

    // Topic-based recommendations
    if (topics.includes('Bug Report')) {
      recommendations.push('Create bug ticket in issue tracker');
      recommendations.push('Assign to development team');
    }
    if (topics.includes('Feature Request')) {
      recommendations.push('Add to product roadmap for consideration');
      recommendations.push('Get community feedback on feature');
    }

    return { insights, recommendations };
  }

  /**
   * Complete analysis of feedback
   */
  completeFeedbackAnalysis(feedback) {
    const { content, rating, category } = feedback;
    
    const sentiment = this.analyzeSentiment(content);
    const keywords = preprocessingModule.extractKeywords(content);
    const topics = this.extractTopics(content);
    const emotions = this.detectEmotions(content);
    const priority = this.determinePriority(feedback);
    const { insights, recommendations } = this.generateInsights(content, sentiment, topics);

    return {
      sentiment_score: sentiment.score,
      sentiment_label: sentiment.sentiment,
      keywords,
      topics,
      emotions,
      priority,
      insights,
      recommendations
    };
  }
}

module.exports = new AnalysisModule();
