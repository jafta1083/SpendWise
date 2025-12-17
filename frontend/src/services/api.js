import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// User Service
export const userService = {
  register: (userData) => apiClient.post('/api/users/register', userData),
  getUser: (userId) => apiClient.get(`/api/users/${userId}`),
  updateUser: (userId, userData) => apiClient.put(`/api/users/${userId}`, userData),
}

// Spending Service
export const spendingService = {
  createTransaction: (transaction) => apiClient.post('/api/spending/transactions', transaction),
  getTransactions: (userId) => apiClient.get(`/api/spending/transactions/user/${userId}`),
  getTotalSpending: (userId) => apiClient.get(`/api/spending/total/user/${userId}`),
  getSpendingByCategory: (userId) => apiClient.get(`/api/spending/category/user/${userId}`),
}

// Rewards Service
export const rewardsService = {
  getAvailableRewards: (userId) => apiClient.get(`/api/rewards/available/${userId}`),
  getActiveChallenges: () => apiClient.get('/api/rewards/challenges'),
  getChallengesByType: (type) => apiClient.get(`/api/rewards/challenges/type/${type}`),
}

// Analytics Service
export const analyticsService = {
  getSpendingPatterns: (userId) => apiClient.get(`/api/analytics/spending-patterns/${userId}`),
  getSpendingForecast: (userId, months = 3) => 
    apiClient.get(`/api/analytics/spending-forecast/${userId}?months=${months}`),
  getCategoryInsights: (userId) => apiClient.get(`/api/analytics/category-insights/${userId}`),
  getSavingsOpportunities: (userId) => apiClient.get(`/api/analytics/savings-opportunities/${userId}`),
}

// Recommendation Service
export const recommendationService = {
  getSpendingRecommendations: (userId) => apiClient.get(`/api/recommendations/spending/${userId}`),
  getRewardsRecommendations: (userId) => apiClient.get(`/api/recommendations/rewards/${userId}`),
  getLifestyleRecommendations: (userId) => apiClient.get(`/api/recommendations/lifestyle/${userId}`),
  getFinancialGoalRecommendations: (userId) => 
    apiClient.get(`/api/recommendations/financial-goals/${userId}`),
}

// Health Service
export const healthService = {
  getVitalityPoints: (userId) => apiClient.get(`/api/health/vitality-points/${userId}`),
  getFitnessActivities: (userId) => apiClient.get(`/api/health/fitness-activities/${userId}`),
  getWellnessGoals: (userId) => apiClient.get(`/api/health/wellness-goals/${userId}`),
}

// Investment Service
export const investmentService = {
  getPortfolio: (userId) => apiClient.get(`/api/investments/portfolio/${userId}`),
  getInvestmentRecommendations: (userId) => 
    apiClient.get(`/api/investments/recommendations/${userId}`),
  getRiskAssessment: (userId) => apiClient.get(`/api/investments/risk-assessment/${userId}`),
}

export default apiClient
