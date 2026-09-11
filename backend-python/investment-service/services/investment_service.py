from typing import Dict, List, Any
from datetime import datetime

class InvestmentService:
    """Service for investment advisory and portfolio management"""

    def get_portfolio(self, user_id: int) -> Dict[str, Any]:
        """
        Get user's current investment portfolio
        Aligned with frontend contract in api.js and Investments.jsx
        """
        allocations = [
            {'asset': 'Global Equity Index (S&P 500)', 'value': 112000.00, 'percentage': 45.0, 'color': '#00F2FE'},
            {'asset': 'JSE Top 40 ETF', 'value': 74685.00, 'percentage': 30.0, 'color': '#7C3AED'},
            {'asset': 'Government RSA Retail Bonds', 'value': 37342.50, 'percentage': 15.0, 'color': '#10B981'},
            {'asset': 'Digital Assets (BTC/ETH)', 'value': 24922.50, 'percentage': 10.0, 'color': '#F59E0B'}
        ]

        portfolio_breakdown = {
            'total_value': 248950.00,
            'total_invested': 216500.00,
            'total_returns': 32450.00,
            'return_percentage': 15.01,
            'investments': [
                {
                    'name': 'Global Equity Index (S&P 500)',
                    'type': 'ETF',
                    'value': 112000.00,
                    'invested': 95000.00,
                    'returns': 17000.00,
                    'return_percentage': 17.89,
                    'allocation': 45.0
                },
                {
                    'name': 'JSE Top 40 ETF',
                    'type': 'Mutual Fund',
                    'value': 74685.00,
                    'invested': 66000.00,
                    'returns': 8685.00,
                    'return_percentage': 13.16,
                    'allocation': 30.0
                },
                {
                    'name': 'Government RSA Retail Bonds',
                    'type': 'Fixed Income',
                    'value': 37342.50,
                    'invested': 34500.00,
                    'returns': 2842.50,
                    'return_percentage': 8.24,
                    'allocation': 15.0
                },
                {
                    'name': 'Digital Assets (BTC/ETH)',
                    'type': 'Crypto',
                    'value': 24922.50,
                    'invested': 21000.00,
                    'returns': 3922.50,
                    'return_percentage': 18.68,
                    'allocation': 10.0
                }
            ],
            'asset_allocation': {
                'equities': 75,
                'bonds': 15,
                'crypto': 10
            }
        }
        
        return {
            'user_id': user_id,
            'as_of_date': datetime.now().strftime('%Y-%m-%d'),
            'totalBalance': 248950.00,
            'totalReturn': 32450.00,
            'percentageReturn': '+15.01%',
            'allocations': allocations,
            'riskProfile': 'Balanced Growth',
            'portfolio': portfolio_breakdown
        }

    def get_investment_recommendations(self, user_id: int) -> Dict[str, Any]:
        """Generate personalized investment recommendations"""
        recommendations = [
            {
                'title': 'Increase Retirement Contributions',
                'description': 'Boost your retirement annuity by 2% to maximize tax benefits',
                'category': 'Retirement',
                'priority': 'High',
                'potential_benefit': 'Save R24,000 in taxes annually',
                'risk_level': 'Low',
                'time_horizon': 'Long-term (20+ years)',
                'action_steps': [
                    'Contact Discovery Invest',
                    'Increase contribution by R2,000/month',
                    'Review after 6 months'
                ]
            },
            {
                'title': 'Diversify with Index Funds',
                'description': 'Add low-cost S&P 500 index fund to portfolio',
                'category': 'Growth',
                'priority': 'Medium',
                'potential_benefit': 'Reduce fees by 0.5% annually',
                'risk_level': 'Medium',
                'time_horizon': 'Medium-term (5-10 years)',
                'action_steps': [
                    'Research suitable index funds',
                    'Allocate 10% of portfolio',
                    'Rebalance quarterly'
                ]
            },
            {
                'title': 'Max Out Tax-Free Savings',
                'description': 'Contribute remaining R6,000 to reach annual limit',
                'category': 'Tax Optimization',
                'priority': 'High',
                'potential_benefit': 'Save R2,040 in taxes',
                'risk_level': 'Low',
                'time_horizon': 'Short-term (1 year)',
                'action_steps': [
                    'Transfer R6,000 before year-end',
                    'Set up monthly auto-transfers for next year'
                ]
            }
        ]
        
        return {
            'user_id': user_id,
            'generated_at': datetime.now().isoformat(),
            'recommendations': recommendations,
            'disclaimer': 'These are general recommendations. Consult a financial advisor for personalized advice.'
        }

    def get_risk_assessment(self, user_id: int) -> Dict[str, Any]:
        """Assess user's investment risk profile"""
        return {
            'user_id': user_id,
            'risk_profile': 'Moderate',
            'risk_score': 6.5,
            'risk_capacity': 'High',
            'risk_tolerance': 'Moderate',
            'time_horizon': '15-20 years',
            'assessment': {
                'age_factor': 'Favorable - sufficient time for growth',
                'income_stability': 'Strong - steady income',
                'financial_obligations': 'Moderate - manageable debt',
                'emergency_fund': 'Adequate - 6 months expenses',
                'investment_knowledge': 'Good understanding'
            },
            'recommended_allocation': {
                'equities': '60-70%',
                'bonds': '20-30%',
                'cash': '5-10%',
                'alternative': '5-10%'
            },
            'current_alignment': 'Well-aligned with risk profile',
            'adjustments_needed': False
        }
