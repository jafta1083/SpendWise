import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || ''

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('spendwise_token')
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('spendwise_token')
      localStorage.removeItem('spendwise_user')
      if (window.location.pathname !== '/login' && window.location.pathname !== '/register') {
        window.location.href = '/login'
      }
    }
    return Promise.reject(error)
  }
)

// Helper to safely extract response data
const get = (url, config) => apiClient.get(url, config).then((res) => res.data)
const post = (url, data, config) => apiClient.post(url, data, config).then((res) => res.data)
const put = (url, data, config) => apiClient.put(url, data, config).then((res) => res.data)

// -------------------------------------------------------------
// 1. USER SERVICE
// -------------------------------------------------------------
export const userService = {
  login: (credentials) => post('/api/users/login', credentials),
  register: (userData) => post('/api/users/register', userData),
  getUser: (userId = 1) => get(`/api/users/${userId}`),
  getCurrentUser: () => get('/api/users/me'),
  updateUser: (userId, userData) => put(`/api/users/${userId}`, userData),
}

// -------------------------------------------------------------
// 2. SPENDING SERVICE
// -------------------------------------------------------------
export const spendingService = {
  createTransaction: (transaction) => post('/api/spending/transactions', transaction),
  getTransactions: (userId = 1) => get(`/api/spending/transactions/user/${userId}`),
  getTotalSpending: (userId = 1) => get(`/api/spending/total/user/${userId}`),
  getSpendingByCategory: (userId = 1) => get(`/api/spending/category/user/${userId}`),
}

// -------------------------------------------------------------
// 3. REWARDS SERVICE
// -------------------------------------------------------------
export const rewardsService = {
  getAvailableRewards: (userId = 1) => get(`/api/rewards/available/${userId}`),
  getActiveChallenges: () => get('/api/rewards/challenges'),
  redeemVoucher: (userId, voucherId) => post('/api/rewards/redeem', { userId, voucherId }),
}

// -------------------------------------------------------------
// 4. ANALYTICS SERVICE
// -------------------------------------------------------------
export const analyticsService = {
  getSpendingPatterns: (userId = 1) => get(`/api/analytics/spending-patterns/${userId}`),
  getSavingsOpportunities: (userId = 1) => get(`/api/analytics/savings-opportunities/${userId}`),
}

// -------------------------------------------------------------
// 5. RECOMMENDATION SERVICE
// -------------------------------------------------------------
export const recommendationService = {
  getSpendingRecommendations: (userId = 1) =>
    get(`/api/recommendations/spending/${userId}`).then((data) =>
      Array.isArray(data) ? data : (data?.recommendations || data?.data || [])
    ),
}

// -------------------------------------------------------------
// 6. HEALTH & WELLNESS SERVICE
// -------------------------------------------------------------
export const healthService = {
  getFinancialHealthScore: (userId = 1) => get(`/api/health/wellness-goals/${userId}`),
}

// -------------------------------------------------------------
// 7. INVESTMENT SERVICE
// -------------------------------------------------------------
export const investmentService = {
  getPortfolio: (userId = 1) => get(`/api/investments/portfolio/${userId}`),
}

export default apiClient
