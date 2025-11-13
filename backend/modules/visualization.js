/**
 * Visualization Module
 * Generates data for visualization and reporting
 */

class VisualizationModule {
  /**
   * Generate sentiment distribution chart data
   */
  generateSentimentChart(feedbacks) {
    const sentimentCounts = {
      positive: 0,
      neutral: 0,
      negative: 0
    };

    feedbacks.forEach(feedback => {
      if (feedback.analysis) {
        const label = feedback.analysis.sentiment_label;
        sentimentCounts[label]++;
      }
    });

    return {
      type: 'pie',
      labels: ['Positive', 'Neutral', 'Negative'],
      data: [sentimentCounts.positive, sentimentCounts.neutral, sentimentCounts.negative],
      summary: {
        total: feedbacks.length,
        ...sentimentCounts
      }
    };
  }

  /**
   * Generate rating distribution chart data
   */
  generateRatingChart(feedbacks) {
    const ratingCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };

    feedbacks.forEach(feedback => {
      ratingCounts[feedback.rating]++;
    });

    const averageRating = feedbacks.length > 0
      ? (feedbacks.reduce((sum, f) => sum + f.rating, 0) / feedbacks.length).toFixed(2)
      : 0;

    return {
      type: 'bar',
      labels: ['1 Star', '2 Star', '3 Star', '4 Star', '5 Star'],
      data: [ratingCounts[1], ratingCounts[2], ratingCounts[3], ratingCounts[4], ratingCounts[5]],
      summary: {
        total: feedbacks.length,
        average: averageRating,
        distribution: ratingCounts
      }
    };
  }

  /**
   * Generate category distribution chart data
   */
  generateCategoryChart(feedbacks) {
    const categoryCounts = {};

    feedbacks.forEach(feedback => {
      const category = feedback.category;
      categoryCounts[category] = (categoryCounts[category] || 0) + 1;
    });

    return {
      type: 'bar',
      labels: Object.keys(categoryCounts),
      data: Object.values(categoryCounts),
      summary: categoryCounts
    };
  }

  /**
   * Generate top keywords chart data
   */
  generateKeywordsChart(feedbacks) {
    const keywordFrequency = {};

    feedbacks.forEach(feedback => {
      if (feedback.analysis && feedback.analysis.keywords) {
        feedback.analysis.keywords.forEach(keyword => {
          keywordFrequency[keyword] = (keywordFrequency[keyword] || 0) + 1;
        });
      }
    });

    const topKeywords = Object.entries(keywordFrequency)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10);

    return {
      type: 'bar',
      labels: topKeywords.map(([keyword]) => keyword),
      data: topKeywords.map(([, count]) => count),
      summary: keywordFrequency
    };
  }

  /**
   * Generate emotions distribution
   */
  generateEmotionsChart(feedbacks) {
    const emotionTotals = {
      joy: 0,
      anger: 0,
      sadness: 0,
      fear: 0,
      surprise: 0,
      trust: 0
    };

    feedbacks.forEach(feedback => {
      if (feedback.analysis && feedback.analysis.emotions) {
        Object.keys(emotionTotals).forEach(emotion => {
          emotionTotals[emotion] += feedback.analysis.emotions[emotion] || 0;
        });
      }
    });

    return {
      type: 'radar',
      labels: Object.keys(emotionTotals),
      data: Object.values(emotionTotals),
      summary: emotionTotals
    };
  }

  /**
   * Generate priority distribution
   */
  generatePriorityChart(feedbacks) {
    const priorityCounts = {
      low: 0,
      medium: 0,
      high: 0,
      critical: 0
    };

    feedbacks.forEach(feedback => {
      if (feedback.analysis) {
        priorityCounts[feedback.analysis.priority]++;
      }
    });

    return {
      type: 'doughnut',
      labels: ['Low', 'Medium', 'High', 'Critical'],
      data: [priorityCounts.low, priorityCounts.medium, priorityCounts.high, priorityCounts.critical],
      summary: priorityCounts
    };
  }

  /**
   * Generate comprehensive dashboard data
   */
  generateDashboard(feedbacks) {
    if (!feedbacks || feedbacks.length === 0) {
      return {
        message: 'No feedback data available',
        charts: {}
      };
    }

    return {
      summary: {
        totalFeedback: feedbacks.length,
        averageRating: (feedbacks.reduce((sum, f) => sum + f.rating, 0) / feedbacks.length).toFixed(2),
        lastUpdated: new Date()
      },
      charts: {
        sentiment: this.generateSentimentChart(feedbacks),
        rating: this.generateRatingChart(feedbacks),
        category: this.generateCategoryChart(feedbacks),
        keywords: this.generateKeywordsChart(feedbacks),
        emotions: this.generateEmotionsChart(feedbacks),
        priority: this.generatePriorityChart(feedbacks)
      }
    };
  }

  /**
   * Generate trend analysis (time-based)
   */
  generateTrendAnalysis(feedbacks) {
    const trendData = {};

    feedbacks.forEach(feedback => {
      const date = new Date(feedback.createdAt).toLocaleDateString();
      if (!trendData[date]) {
        trendData[date] = {
          count: 0,
          sentiments: { positive: 0, neutral: 0, negative: 0 }
        };
      }
      trendData[date].count++;
      if (feedback.analysis) {
        trendData[date].sentiments[feedback.analysis.sentiment_label]++;
      }
    });

    const sortedDates = Object.keys(trendData).sort();

    return {
      type: 'line',
      dates: sortedDates,
      data: sortedDates.map(date => trendData[date].count),
      sentimentTrend: {
        positive: sortedDates.map(date => trendData[date].sentiments.positive),
        neutral: sortedDates.map(date => trendData[date].sentiments.neutral),
        negative: sortedDates.map(date => trendData[date].sentiments.negative)
      }
    };
  }
}

module.exports = new VisualizationModule();
