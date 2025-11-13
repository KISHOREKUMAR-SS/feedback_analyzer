/**
 * Preprocessing Module
 * Cleans and processes feedback text for analysis
 */

const natural = require('natural');

class PreprocessingModule {
  constructor() {
    this.tokenizer = new natural.WordTokenizer();
    this.stemmer = natural.PorterStemmer;
  }

  /**
   * Clean text by removing special characters and extra whitespace
   */
  cleanText(text) {
    if (!text) return '';
    return text
      .toLowerCase()
      .replace(/[^\w\s]/g, '') // Remove special characters
      .replace(/\s+/g, ' ')      // Replace multiple spaces with single space
      .trim();
  }

  /**
   * Tokenize text into words
   */
  tokenize(text) {
    const cleanedText = this.cleanText(text);
    return this.tokenizer.tokenize(cleanedText);
  }

  /**
   * Remove common stop words
   */
  removeStopwords(tokens) {
    const stopwords = [
      'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for',
      'is', 'are', 'was', 'were', 'be', 'been', 'being', 'have', 'has', 'had',
      'do', 'does', 'did', 'will', 'would', 'could', 'should', 'may', 'might',
      'can', 'it', 'its', 'that', 'this', 'these', 'those', 'i', 'you', 'he',
      'she', 'we', 'they', 'what', 'which', 'who', 'when', 'where', 'why', 'how'
    ];
    return tokens.filter(token => !stopwords.includes(token));
  }

  /**
   * Apply stemming to reduce words to their root form
   */
  stem(tokens) {
    return tokens.map(token => this.stemmer.stem(token));
  }

  /**
   * Extract keywords from text
   */
  extractKeywords(text, limit = 10) {
    const tokens = this.tokenize(text);
    const filtered = this.removeStopwords(tokens);
    const stemmed = this.stem(filtered);
    
    // Count frequency
    const frequency = {};
    stemmed.forEach(word => {
      frequency[word] = (frequency[word] || 0) + 1;
    });

    // Sort by frequency and return top keywords
    return Object.entries(frequency)
      .sort((a, b) => b[1] - a[1])
      .slice(0, limit)
      .map(([keyword]) => keyword);
  }

  /**
   * Normalize text for processing
   */
  normalize(text) {
    return {
      original: text,
      cleaned: this.cleanText(text),
      tokens: this.tokenize(text),
      keywords: this.extractKeywords(text)
    };
  }
}

module.exports = new PreprocessingModule();
