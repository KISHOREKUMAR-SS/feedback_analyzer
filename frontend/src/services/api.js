import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle 401 Unauthorized - clear token and redirect to login
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth services
export const authService = {
  register: (name, email, password, confirmPassword) =>
    api.post('/auth/register', { name, email, password, confirmPassword }),
  login: (email, password) =>
    api.post('/auth/login', { email, password }),
  getCurrentUser: () =>
    api.get('/auth/me'),
};

// Feedback services
export const feedbackService = {
  submitFeedback: (feedbackData) =>
    api.post('/feedback/submit', feedbackData),
  getUserFeedback: () =>
    api.get('/feedback/my-feedback'),
  getFeedbackById: (id) =>
    api.get(`/feedback/${id}`),
  updateFeedbackStatus: (id, status) =>
    api.patch(`/feedback/${id}/status`, { status }),
  deleteFeedback: (id) =>
    api.delete(`/feedback/${id}`),
  getAllFeedback: () =>
    api.get('/feedback'),
};

// Analysis services
export const analysisService = {
  analyzeFeedback: (feedbackId) =>
    api.post(`/analysis/${feedbackId}`),
  getAnalysis: (feedbackId) =>
    api.get(`/analysis/${feedbackId}`),
  getUserAnalyses: () =>
    api.get('/analysis/user/all'),
  getInsights: () =>
    api.get('/analysis/insights/summary'),
};

// Visualization services
export const visualizationService = {
  getDashboard: () =>
    api.get('/visualization/dashboard'),
  getSentimentChart: () =>
    api.get('/visualization/charts/sentiment'),
  getRatingChart: () =>
    api.get('/visualization/charts/rating'),
  getCategoryChart: () =>
    api.get('/visualization/charts/category'),
  getKeywordsChart: () =>
    api.get('/visualization/charts/keywords'),
  getEmotionsChart: () =>
    api.get('/visualization/charts/emotions'),
  getPriorityChart: () =>
    api.get('/visualization/charts/priority'),
  getTrendChart: () =>
    api.get('/visualization/charts/trend'),
  getAllCharts: () =>
    api.get('/visualization/charts/all'),
};

export default api;
