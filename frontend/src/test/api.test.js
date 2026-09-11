import { describe, it, expect } from 'vitest'
import {
  userService,
  spendingService,
  rewardsService,
  analyticsService,
  healthService,
  investmentService,
} from '../services/api'

describe('API Services Export Suite', () => {
  it('defines all core microservice endpoints', () => {
    expect(typeof userService.login).toBe('function')
    expect(typeof userService.register).toBe('function')
    expect(typeof userService.getUser).toBe('function')

    expect(typeof spendingService.createTransaction).toBe('function')
    expect(typeof spendingService.getTransactions).toBe('function')
    expect(typeof spendingService.getTotalSpending).toBe('function')

    expect(typeof rewardsService.getAvailableRewards).toBe('function')
    expect(typeof rewardsService.redeemVoucher).toBe('function')

    expect(typeof analyticsService.getSpendingPatterns).toBe('function')
    expect(typeof analyticsService.getSavingsOpportunities).toBe('function')

    expect(typeof healthService.getFinancialHealthScore).toBe('function')
    expect(typeof investmentService.getPortfolio).toBe('function')
  })
})
