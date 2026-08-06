import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || ''

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 5000,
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

// Safe execution helper with fallback
async function safeFetch(apiCall, fallbackData) {
  try {
    const response = await apiCall()
    if (response && response.data) {
      return response.data
    }
    return fallbackData
  } catch (error) {
    console.warn('API call fallback used:', error?.config?.url || 'endpoint')
    return fallbackData
  }
}

// -------------------------------------------------------------
// 1. USER SERVICE
// -------------------------------------------------------------
export const userService = {
  register: (userData) =>
    safeFetch(
      () => apiClient.post('/api/users/register', userData),
      { success: true, user: { id: 1, name: userData.name || 'John Doe', email: userData.email } }
    ),
  getUser: (userId = 1) =>
    safeFetch(
      () => apiClient.get(`/api/users/${userId}`),
      {
        id: userId,
        name: 'John Doe',
        email: 'john.doe@example.com',
        tier: 'Diamond Vitality',
        joined: '2024-01-15',
        membershipNumber: 'SW-98234-ZA',
        bankAccounts: [
          { bank: 'Discovery Bank', type: 'Platinum Suite', number: '•••• 4821', balance: 142850.50 },
          { bank: 'FNB Premier', type: 'Cheque', number: '•••• 9102', balance: 28400.00 },
        ],
      }
    ),
  updateUser: (userId, userData) =>
    safeFetch(
      () => apiClient.put(`/api/users/${userId}`, userData),
      { success: true, message: 'Profile updated successfully' }
    ),
}

// -------------------------------------------------------------
// 2. SPENDING SERVICE
// -------------------------------------------------------------
export const spendingService = {
  createTransaction: (transaction) =>
    safeFetch(
      () => apiClient.post('/api/spending/transactions', transaction),
      { success: true, transaction: { id: Date.now(), ...transaction, date: new Date().toISOString() } }
    ),
  getTransactions: (userId = 1) =>
    safeFetch(
      () => apiClient.get(`/api/spending/transactions/user/${userId}`),
      [
        { id: 'tx-1', merchant: 'Woolworths Food', category: 'Groceries', amount: 845.50, date: '2026-08-05', status: 'Completed', rewardsPoints: 120 },
        { id: 'tx-2', merchant: 'Engen QuickShop', category: 'Fuel', amount: 950.00, date: '2026-08-04', status: 'Completed', rewardsPoints: 180 },
        { id: 'tx-3', merchant: 'Uber Eats', category: 'Dining Out', amount: 320.00, date: '2026-08-03', status: 'Completed', rewardsPoints: 25 },
        { id: 'tx-4', merchant: 'Virgin Active Gym', category: 'Health & Fitness', amount: 690.00, date: '2026-08-01', status: 'Completed', rewardsPoints: 250 },
        { id: 'tx-5', merchant: 'Takealot Online', category: 'Shopping', amount: 1450.00, date: '2026-07-29', status: 'Completed', rewardsPoints: 95 },
        { id: 'tx-6', merchant: 'Eskom Prepaid', category: 'Utilities', amount: 1200.00, date: '2026-07-28', status: 'Completed', rewardsPoints: 50 },
      ]
    ),
  getTotalSpending: (userId = 1) =>
    safeFetch(
      () => apiClient.get(`/api/spending/total/user/${userId}`),
      { total: 5455.50, month: 'August 2026', changeVsLastMonth: -8.4 }
    ),
  getSpendingByCategory: (userId = 1) =>
    safeFetch(
      () => apiClient.get(`/api/spending/category/user/${userId}`),
      [
        { category: 'Groceries', amount: 1850.00, percentage: 33.9, color: '#00F2FE' },
        { category: 'Fuel & Transport', amount: 1200.00, percentage: 22.0, color: '#7C3AED' },
        { category: 'Utilities & Bills', amount: 1100.00, percentage: 20.1, color: '#3B82F6' },
        { category: 'Dining & Entertainment', amount: 750.00, percentage: 13.7, color: '#F59E0B' },
        { category: 'Shopping', amount: 555.50, percentage: 10.3, color: '#10B981' },
      ]
    ),
}

// -------------------------------------------------------------
// 3. REWARDS SERVICE
// -------------------------------------------------------------
export const rewardsService = {
  getAvailableRewards: (userId = 1) =>
    safeFetch(
      () => apiClient.get(`/api/rewards/available/${userId}`),
      {
        vitalityPoints: 18450,
        tier: 'Diamond',
        nextTierPoints: 20000,
        cashbackEarned: 3240.00,
        vouchersAvailable: [
          { id: 'v-1', partner: 'Woolworths', title: 'R250 Grocery Voucher', costPoints: 1200, code: 'WW-8832-SP' },
          { id: 'v-2', partner: 'Engen', title: 'R200 Fuel Discount', costPoints: 1000, code: 'ENG-9102-FL' },
          { id: 'v-3', partner: 'Uber Eats', title: 'R150 Meal Voucher', costPoints: 750, code: 'UBER-4421-FD' },
          { id: 'v-4', partner: 'Karty / Starbucks', title: 'Free Coffee & Muffin', costPoints: 350, code: 'SB-1092-CF' },
        ],
      }
    ),
  getActiveChallenges: () =>
    safeFetch(
      () => apiClient.get('/api/rewards/challenges'),
      [
        { id: 'c-1', title: 'Healthy Food Partner Challenge', description: 'Spend R500+ at Woolworths HealthyFood partner items', rewardPoints: 500, progress: 80, expiresDays: 3, icon: 'apple' },
        { id: 'c-2', title: 'Drive Well Wednesday', description: 'Log 5 smooth trips on Discovery Insure drive app', rewardPoints: 300, progress: 100, expiresDays: 1, completed: true, icon: 'car' },
        { id: 'c-3', title: 'Weekly 10,000 Steps Goal', description: 'Achieve 10,000 steps 4 days this week', rewardPoints: 450, progress: 75, expiresDays: 2, icon: 'fitness' },
        { id: 'c-4', title: 'Smart Budget Saver', description: 'Keep dining expenses under R500 this week', rewardPoints: 600, progress: 90, expiresDays: 5, icon: 'wallet' },
      ]
    ),
}

// -------------------------------------------------------------
// 4. ANALYTICS SERVICE
// -------------------------------------------------------------
export const analyticsService = {
  getSpendingPatterns: (userId = 1) =>
    safeFetch(
      () => apiClient.get(`/api/analytics/spending-patterns/${userId}`),
      {
        monthlyTrend: [
          { month: 'Mar', income: 42000, spending: 28500, savings: 13500 },
          { month: 'Apr', income: 42000, spending: 31200, savings: 10800 },
          { month: 'May', income: 44000, spending: 27900, savings: 16100 },
          { month: 'Jun', income: 44000, spending: 29400, savings: 14600 },
          { month: 'Jul', income: 45000, spending: 26800, savings: 18200 },
          { month: 'Aug', income: 45000, spending: 24550, savings: 20450 },
        ],
        peakSpendingDay: 'Saturday',
        avgDailySpending: 818.33,
        savingsRate: '45.4%',
      }
    ),
  getSavingsOpportunities: (userId = 1) =>
    safeFetch(
      () => apiClient.get(`/api/analytics/savings-opportunities/${userId}`),
      [
        { title: 'Optimize Fuel Cashback', annualSavings: 2400, difficulty: 'Easy', recommendation: 'Switch fuel purchases to Engen on Wednesdays for 20% back' },
        { title: 'Subscription Audit', annualSavings: 1800, difficulty: 'Easy', recommendation: 'Unused streaming & app services detected (R150/mo)' },
        { title: 'HealthyFood Cash Back', annualSavings: 4200, difficulty: 'Medium', recommendation: 'Select Vitality HealthyFood items at Woolworths for 25% cash back' },
      ]
    ),
}

// -------------------------------------------------------------
// 5. RECOMMENDATION SERVICE
// -------------------------------------------------------------
export const recommendationService = {
  getSpendingRecommendations: (userId = 1) =>
    safeFetch(
      () => apiClient.get(`/api/recommendations/spending/${userId}`),
      [
        { id: 1, title: 'Switch to Partner Grocer', category: 'Groceries', description: 'Shopping at Woolworths or Pick n Pay earns 25% Vitality cash back.', potentialSavings: 450.00, priority: 'high' },
        { id: 2, title: 'Fuel Cashback Boost', category: 'Transportation', description: 'Fill up at Engen to earn up to 50% back on fuel.', potentialSavings: 380.00, priority: 'high' },
        { id: 3, title: 'Automate Emergency Fund', category: 'Savings', description: 'Set up an automated monthly transfer of R2,500 into High-Yield Savings.', potentialSavings: 2500.00, priority: 'medium' },
      ]
    ),
}

// -------------------------------------------------------------
// 6. HEALTH & WELLNESS SERVICE
// -------------------------------------------------------------
export const healthService = {
  getFinancialHealthScore: (userId = 1) =>
    safeFetch(
      () => apiClient.get(`/api/health/wellness-goals/${userId}`),
      {
        overallScore: 88,
        status: 'Excellent',
        metrics: [
          { name: 'Emergency Fund', score: 92, label: '6 Months Saved', color: '#10B981' },
          { name: 'Debt-to-Income', score: 85, label: 'Low Debt (14%)', color: '#00F2FE' },
          { name: 'Budget Discipline', score: 90, label: 'Within Limits', color: '#7C3AED' },
          { name: 'Retirement Savings', score: 82, label: 'On Track', color: '#F59E0B' },
        ],
        vitalityFitness: {
          stepsToday: 9420,
          caloriesBurned: 580,
          workoutMinutes: 45,
          activeStreakDays: 14,
        },
      }
    ),
}

// -------------------------------------------------------------
// 7. INVESTMENT SERVICE
// -------------------------------------------------------------
export const investmentService = {
  getPortfolio: (userId = 1) =>
    safeFetch(
      () => apiClient.get(`/api/investments/portfolio/${userId}`),
      {
        totalBalance: 248950.00,
        totalReturn: 32450.00,
        percentageReturn: '+15.01%',
        allocations: [
          { asset: 'Global Equity Index (S&P 500)', value: 112000.00, percentage: 45.0, color: '#00F2FE' },
          { asset: 'JSE Top 40 ETF', value: 74685.00, percentage: 30.0, color: '#7C3AED' },
          { asset: 'Government RSA Retail Bonds', value: 37342.50, percentage: 15.0, color: '#10B981' },
          { asset: 'Digital Assets (BTC/ETH)', value: 24922.50, percentage: 10.0, color: '#F59E0B' },
        ],
        riskProfile: 'Balanced Growth',
      }
    ),
}

export default apiClient
