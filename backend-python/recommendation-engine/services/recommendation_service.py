import numpy as np
from typing import Dict, List, Any
import requests
import os

class RecommendationService:
    """
    Recommendation Engine using ML-based approaches
    """
    
    def __init__(self):
        self.analytics_service_url = os.getenv('ANALYTICS_SERVICE_URL', 'http://localhost:5001')
        self.financial_service_url = os.getenv('FINANCIAL_SERVICE_URL', 'http://localhost:8083')
        self.user_service_url = os.getenv('USER_SERVICE_URL', 'http://localhost:8081')
    
    def generate_spending_recommendations(self, user_id: int) -> Dict[str, Any]:
        """Generate smart spending recommendations"""
        
        # Fetch user's spending patterns and preferences
        # For now, using mock data
        
        recommendations = {
            'user_id': user_id,
            'recommendations': [
                {
                    'id': 1,
                    'type': 'reduce_spending',
                    'category': 'Entertainment',
                    'title': 'Reduce Entertainment Spending',
                    'description': 'You spent 25% more on entertainment this month compared to your average. Consider cutting back by R500.',
                    'potential_savings': 500.00,
                    'priority': 'high',
                    'actionable_steps': [
                        'Cancel unused streaming subscriptions',
                        'Look for free local events',
                        'Set a monthly entertainment budget of R1000'
                    ]
                },
                {
                    'id': 2,
                    'type': 'switch_vendor',
                    'category': 'Groceries',
                    'title': 'Switch to Partner Stores',
                    'description': 'Shopping at Pick n Pay or Woolworths can earn you 2x Discovery points.',
                    'potential_savings': 300.00,
                    'discovery_points': 200,
                    'priority': 'medium',
                    'actionable_steps': [
                        'Shop at Pick n Pay for everyday items',
                        'Use Woolworths for fresh produce',
                        'Link your Discovery card at checkout'
                    ]
                },
                {
                    'id': 3,
                    'type': 'optimize_timing',
                    'category': 'Transportation',
                    'title': 'Optimize Fuel Purchases',
                    'description': 'Fill up on Wednesdays at Engen to maximize Discovery savings.',
                    'potential_savings': 200.00,
                    'discovery_points': 150,
                    'priority': 'medium',
                    'actionable_steps': [
                        'Plan fuel stops for Wednesdays',
                        'Use Discovery fuel rewards',
                        'Track fuel prices with apps'
                    ]
                },
                {
                    'id': 4,
                    'type': 'avoid_fees',
                    'category': 'Banking',
                    'title': 'Avoid ATM Fees',
                    'description': 'You paid R120 in ATM fees last month. Use your bank\'s ATMs or go cashless.',
                    'potential_savings': 120.00,
                    'priority': 'low',
                    'actionable_steps': [
                        'Use your bank\'s ATMs only',
                        'Increase use of digital payments',
                        'Withdraw larger amounts less frequently'
                    ]
                }
            ],
            'total_potential_savings': 1120.00,
            'total_potential_points': 350
        }
        
        return recommendations
    
    def generate_investment_recommendations(self, user_id: int) -> Dict[str, Any]:
        """Generate personalized investment recommendations"""
        
        # Mock user profile data
        user_profile = {
            'age': 30,
            'monthly_income': 15000,
            'risk_profile': 'moderate',
            'current_savings': 50000
        }
        
        recommendations = {
            'user_id': user_id,
            'risk_profile': user_profile['risk_profile'],
            'recommendations': []
        }
        
        if user_profile['risk_profile'] == 'conservative':
            recommendations['recommendations'] = [
                {
                    'type': 'savings_account',
                    'title': 'High-Yield Savings Account',
                    'description': 'Park your emergency fund in a high-yield savings account earning 6.5% p.a.',
                    'expected_return': '6.5%',
                    'risk_level': 'Low',
                    'recommended_allocation': '40%'
                },
                {
                    'type': 'bonds',
                    'title': 'Government Bonds',
                    'description': 'Invest in RSA Retail Bonds for guaranteed returns.',
                    'expected_return': '8.0%',
                    'risk_level': 'Low',
                    'recommended_allocation': '60%'
                }
            ]
        else:
            recommendations['recommendations'] = [
                {
                    'type': 'index_fund',
                    'title': 'JSE Top 40 Index Fund',
                    'description': 'Low-cost index fund tracking the JSE Top 40 for long-term growth.',
                    'expected_return': '12-15%',
                    'risk_level': 'Medium',
                    'recommended_allocation': '50%'
                },
                {
                    'type': 'etf',
                    'title': 'Satrix 40 ETF',
                    'description': 'Diversified ETF with low fees and good historical performance.',
                    'expected_return': '12%',
                    'risk_level': 'Medium',
                    'recommended_allocation': '30%'
                },
                {
                    'type': 'savings',
                    'title': 'Emergency Fund',
                    'description': 'Maintain 3-6 months of expenses in liquid savings.',
                    'expected_return': '6.5%',
                    'risk_level': 'Low',
                    'recommended_allocation': '20%'
                }
            ]
        
        return recommendations
    
    def generate_lifestyle_recommendations(self, user_id: int) -> Dict[str, Any]:
        """Generate lifestyle and wellness recommendations"""
        
        recommendations = {
            'user_id': user_id,
            'recommendations': [
                {
                    'id': 1,
                    'category': 'Fitness',
                    'title': 'Join Planet Fitness',
                    'description': 'Earn 300 Vitality points per month and get gym membership discounts.',
                    'discovery_points': 300,
                    'frequency': 'monthly',
                    'cost_savings': 150.00,
                    'actionable_steps': [
                        'Sign up for Vitality Fitness program',
                        'Work out 4 times per week to maximize points',
                        'Track workouts with Vitality app'
                    ]
                },
                {
                    'id': 2,
                    'category': 'Nutrition',
                    'title': 'HealthyFood Benefit',
                    'description': 'Get up to 25% cash back on healthy food purchases at partner stores.',
                    'discovery_points': 150,
                    'frequency': 'weekly',
                    'cost_savings': 300.00,
                    'actionable_steps': [
                        'Activate HealthyFood benefit',
                        'Buy from approved healthy food list',
                        'Scan items at checkout'
                    ]
                },
                {
                    'id': 3,
                    'category': 'Wellness',
                    'title': 'Complete Health Check',
                    'description': 'Earn 2000 Vitality points by completing your annual health assessment.',
                    'discovery_points': 2000,
                    'frequency': 'yearly',
                    'actionable_steps': [
                        'Book health assessment at partner clinic',
                        'Complete all required tests',
                        'Review results with wellness coach'
                    ]
                },
                {
                    'id': 4,
                    'category': 'Fun Activity',
                    'title': 'Try Rock Climbing',
                    'description': 'Based on your interest in active hobbies, rock climbing offers great fitness and Discovery rewards.',
                    'discovery_points': 100,
                    'frequency': 'monthly',
                    'cost_savings': 50.00,
                    'actionable_steps': [
                        'Join CityROCK gym (Vitality partner)',
                        'Attend beginner classes',
                        'Track sessions for Vitality points'
                    ]
                }
            ],
            'total_monthly_points': 550,
            'total_monthly_savings': 500.00
        }
        
        return recommendations
    
    def optimize_discovery_rewards(self, user_id: int) -> Dict[str, Any]:
        """Optimize Discovery rewards earning"""
        
        optimization = {
            'user_id': user_id,
            'current_status': {
                'vitality_status': 'Gold',
                'points_this_month': 1250,
                'points_to_next_level': 750,
                'next_level': 'Diamond'
            },
            'quick_wins': [
                {
                    'action': 'Complete Fitness Assessment',
                    'points': 500,
                    'effort': 'Medium',
                    'deadline': 'This month'
                },
                {
                    'action': 'Log 4 Gym Visits',
                    'points': 300,
                    'effort': 'Easy',
                    'deadline': 'This week'
                },
                {
                    'action': 'Buy Healthy Groceries',
                    'points': 150,
                    'effort': 'Easy',
                    'deadline': 'Ongoing'
                }
            ],
            'partner_benefits': [
                {
                    'partner': 'Pick n Pay',
                    'benefit': '25% cash back on healthy food',
                    'status': 'Active'
                },
                {
                    'partner': 'Uber',
                    'benefit': 'Up to 25% off rides',
                    'status': 'Activate now'
                },
                {
                    'partner': 'Virgin Active',
                    'benefit': 'Discounted membership',
                    'status': 'Active'
                }
            ],
            'upcoming_events': [
                {
                    'name': 'Discovery Vitality Run',
                    'date': '2024-02-15',
                    'points': 500,
                    'location': 'Johannesburg'
                },
                {
                    'name': 'Wellness Workshop',
                    'date': '2024-01-20',
                    'points': 200,
                    'location': 'Online'
                }
            ]
        }
        
        return optimization
    
    def generate_personalized_insights(self, user_id: int) -> Dict[str, Any]:
        """Generate comprehensive personalized insights"""
        
        insights = {
            'user_id': user_id,
            'summary': 'You\'re doing great! You\'ve saved R1,200 this month and earned 1,250 Vitality points.',
            'highlights': [
                {
                    'type': 'achievement',
                    'title': 'Savings Milestone',
                    'description': 'You\'ve reached 20% of your annual savings goal!',
                    'icon': '🎯'
                },
                {
                    'type': 'warning',
                    'title': 'Overspending Alert',
                    'description': 'Entertainment spending is 30% over budget this month.',
                    'icon': '⚠️'
                },
                {
                    'type': 'opportunity',
                    'title': 'Points Expiring',
                    'description': '500 Discovery points expire next month. Redeem now!',
                    'icon': '💡'
                }
            ],
            'weekly_goals': [
                {
                    'goal': 'Work out 3 times',
                    'progress': 2,
                    'target': 3,
                    'percentage': 67
                },
                {
                    'goal': 'Stay under budget',
                    'progress': 5,
                    'target': 7,
                    'percentage': 71
                },
                {
                    'goal': 'Track all expenses',
                    'progress': 6,
                    'target': 7,
                    'percentage': 86
                }
            ],
            'smart_tips': [
                'Consider meal prepping on Sundays to save R400/week on takeout',
                'You could save R150/month by switching to a cheaper cell phone plan',
                'Buying coffee at home could save you R300/month'
            ]
        }
        
        return insights
    
    def recommend_challenges(self, user_id: int) -> Dict[str, Any]:
        """Recommend personalized challenges"""
        
        challenges = {
            'user_id': user_id,
            'available_challenges': [
                {
                    'id': 1,
                    'title': '30-Day Fitness Challenge',
                    'description': 'Work out 4 times per week for 30 days',
                    'reward_points': 1000,
                    'reward_badge': 'Fitness Warrior',
                    'difficulty': 'Medium',
                    'duration': '30 days',
                    'participants': 234
                },
                {
                    'id': 2,
                    'title': 'No-Spend Weekend',
                    'description': 'Go an entire weekend without spending money',
                    'reward_points': 200,
                    'reward_badge': 'Savings Master',
                    'difficulty': 'Easy',
                    'duration': '2 days',
                    'participants': 567
                },
                {
                    'id': 3,
                    'title': 'Healthy Eating Month',
                    'description': 'Buy only healthy foods for 30 days',
                    'reward_points': 800,
                    'reward_badge': 'Nutrition Champion',
                    'difficulty': 'Medium',
                    'duration': '30 days',
                    'participants': 189
                },
                {
                    'id': 4,
                    'title': 'Investment Kickstart',
                    'description': 'Set up and contribute to a retirement annuity',
                    'reward_points': 1500,
                    'reward_badge': 'Future Planner',
                    'difficulty': 'Hard',
                    'duration': 'Ongoing',
                    'participants': 89
                }
            ]
        }
        
        return challenges

    def get_spending_recommendations(self, user_id: int) -> Dict[str, Any]:
        """Alias for generate_spending_recommendations"""
        return self.generate_spending_recommendations(user_id)

    def get_rewards_recommendations(self, user_id: int) -> Dict[str, Any]:
        """Get rewards recommendations"""
        return {
            'user_id': user_id,
            'recommendations': [
                {
                    'id': 1,
                    'title': 'Maximize Discovery Fuel Rewards',
                    'description': 'Fill up at Engen to earn double points',
                    'potential_points': 300
                },
                {
                    'id': 2,
                    'title': 'HealthyFood Cash Back',
                    'description': 'Buy approved healthy food items at Woolworths',
                    'potential_points': 200
                }
            ],
            'total_potential_points': 500
        }

    def get_lifestyle_recommendations(self, user_id: int) -> Dict[str, Any]:
        """Alias for generate_lifestyle_recommendations"""
        return self.generate_lifestyle_recommendations(user_id)

    def get_financial_goal_recommendations(self, user_id: int) -> Dict[str, Any]:
        """Get financial goal recommendations"""
        return {
            'user_id': user_id,
            'goals': [
                {
                    'id': 1,
                    'title': 'Emergency Fund',
                    'target_amount': 30000.0,
                    'current_progress': 15000.0,
                    'percentage': 50.0
                },
                {
                    'id': 2,
                    'title': 'Vacation Savings',
                    'target_amount': 10000.0,
                    'current_progress': 4000.0,
                    'percentage': 40.0
                }
            ]
        }

