from typing import Dict, List, Any
from datetime import datetime

class RecommendationService:
    """Service for generating ML & rule-based recommendations for spending, rewards, and lifestyle"""

    def get_spending_recommendations(self, user_id: int) -> Dict[str, Any]:
        """Generate spending recommendations"""
        recs = [
            {
                'id': 1,
                'title': 'Switch to Partner Grocer',
                'category': 'Groceries',
                'description': 'Shopping at Woolworths or Pick n Pay earns 25% Vitality cash back.',
                'potentialSavings': 450.00,
                'priority': 'high'
            },
            {
                'id': 2,
                'title': 'Fuel Cashback Boost',
                'category': 'Transportation',
                'description': 'Fill up at Engen to earn up to 50% back on fuel.',
                'potentialSavings': 380.00,
                'priority': 'high'
            },
            {
                'id': 3,
                'title': 'Automate Emergency Fund',
                'category': 'Savings',
                'description': 'Set up an automated monthly transfer of R2,500 into High-Yield Savings.',
                'potentialSavings': 2500.00,
                'priority': 'medium'
            }
        ]
        return {
            'user_id': user_id,
            'recommendations': recs,
            'total_potential_savings': 3330.00
        }

    def generate_spending_recommendations(self, user_id: int) -> List[Dict[str, Any]]:
        """Direct list of spending recommendations matching frontend format"""
        return self.get_spending_recommendations(user_id)['recommendations']

    def get_rewards_recommendations(self, user_id: int) -> Dict[str, Any]:
        """Generate rewards recommendations"""
        return {
            'user_id': user_id,
            'recommendations': [
                {'partner': 'Woolworths', 'action': 'Buy HealthyFood items', 'points': 500},
                {'partner': 'Engen', 'action': 'Fill up on Wednesdays', 'points': 300}
            ],
            'total_potential_points': 800
        }

    def get_lifestyle_recommendations(self, user_id: int) -> Dict[str, Any]:
        """Generate lifestyle recommendations"""
        return {
            'user_id': user_id,
            'recommendations': [
                {'title': '10,000 Daily Steps', 'category': 'Fitness', 'impact': 'High'},
                {'title': 'Sleep 8 Hours', 'category': 'Wellness', 'impact': 'Medium'}
            ]
        }

    def get_financial_goal_recommendations(self, user_id: int) -> Dict[str, Any]:
        """Generate financial goal recommendations"""
        return {
            'user_id': user_id,
            'goals': [
                {'name': 'Emergency Fund', 'target': 50000, 'current_progress': 75},
                {'name': 'Holiday Savings', 'target': 20000, 'current_progress': 60}
            ]
        }

    def generate_investment_recommendations(self, user_id: int):
        return [
            {'title': 'Retirement Boost', 'amount': 2000, 'impact': 'High'}
        ]

    def generate_lifestyle_recommendations(self, user_id: int):
        return self.get_lifestyle_recommendations(user_id)['recommendations']

    def optimize_discovery_rewards(self, user_id: int):
        return self.get_rewards_recommendations(user_id)

    def generate_personalized_insights(self, user_id: int):
        return {
            'user_id': user_id,
            'top_recommendation': 'Maximize groceries cashback at Woolworths'
        }

    def recommend_challenges(self, user_id: int):
        return [
            {'title': 'Weekly Steps Goal', 'points': 450}
        ]
