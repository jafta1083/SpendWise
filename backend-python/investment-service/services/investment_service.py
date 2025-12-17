from typing import Dict, List, Any
from datetime import datetime

class InvestmentService:
    """Service for investment advisory and portfolio management"""

    def get_portfolio(self, user_id: int) -> Dict[str, Any]:
        """Get user's current investment portfolio"""
        portfolio = {
            'total_value': 485000.00,
            'total_invested': 420000.00,
            'total_returns': 65000.00,
            'return_percentage': 15.48,
            'investments': [
                {
                    'name': 'Discovery Equity Fund',
                    'type': 'Mutual Fund',
                    'value': 185000.00,
                    'invested': 150000.00,
                    'returns': 35000.00,
                    'return_percentage': 23.33,
                    'allocation': 38.14
                },
                {
                    'name': 'Tax-Free Savings Account',
                    'type': 'TFSA',
                    'value': 95000.00,
                    'invested': 90000.00,
                    'returns': 5000.00,
                    'return_percentage': 5.56,
                    'allocation': 19.59
                },
                {
                    'name': 'Retirement Annuity',
                    'type': 'Retirement',
                    'value': 155000.00,
                    'invested': 135000.00,
                    'returns': 20000.00,
                    'return_percentage': 14.81,
                    'allocation': 31.96
                },
                {
                    'name': 'Emergency Fund',
                    'type': 'Money Market',
                    'value': 50000.00,
                    'invested': 45000.00,
                    'returns': 5000.00,
                    'return_percentage': 11.11,
                    'allocation': 10.31
                }
            ],
            'asset_allocation': {
                'equities': 55,
                'bonds': 25,
                'cash': 15,
                'alternative': 5
            }
        }
        
        return {
            'user_id': user_id,
            'as_of_date': datetime.now().strftime('%Y-%m-%d'),
            'portfolio': portfolio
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
