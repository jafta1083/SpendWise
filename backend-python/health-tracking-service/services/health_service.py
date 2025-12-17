from typing import Dict, List, Any
from datetime import datetime, timedelta

class HealthService:
    """Service for tracking health and wellness activities"""

    def get_vitality_points(self, user_id: int) -> Dict[str, Any]:
        """Get user's Vitality points and status"""
        return {
            'user_id': user_id,
            'current_points': 3450,
            'vitality_status': 'Gold',
            'next_status': 'Diamond',
            'points_to_next_status': 550,
            'monthly_progress': {
                'points_earned_this_month': 420,
                'target': 500,
                'percentage': 84
            },
            'breakdown': {
                'fitness_activities': 1200,
                'health_screenings': 850,
                'wellness_activities': 900,
                'partner_purchases': 500
            }
        }

    def get_fitness_activities(self, user_id: int) -> Dict[str, Any]:
        """Get user's recent fitness activities"""
        activities = []
        for i in range(7):
            date = (datetime.now() - timedelta(days=i)).strftime('%Y-%m-%d')
            activities.append({
                'date': date,
                'activity_type': 'Running' if i % 2 == 0 else 'Gym Workout',
                'duration_minutes': 45 if i % 2 == 0 else 60,
                'calories_burned': 450 if i % 2 == 0 else 380,
                'points_earned': 50,
                'heart_rate_avg': 145 if i % 2 == 0 else 135
            })
        
        return {
            'user_id': user_id,
            'activities': activities,
            'weekly_summary': {
                'total_activities': 7,
                'total_duration': 375,
                'total_calories': 2910,
                'total_points': 350,
                'weekly_goal_achieved': True
            }
        }

    def get_wellness_goals(self, user_id: int) -> Dict[str, Any]:
        """Get user's wellness goals and progress"""
        goals = [
            {
                'goal': 'Weekly Exercise Target',
                'target': '150 minutes',
                'current': '135 minutes',
                'progress': 90,
                'status': 'In Progress',
                'deadline': (datetime.now() + timedelta(days=2)).strftime('%Y-%m-%d')
            },
            {
                'goal': 'Daily Steps',
                'target': '10,000 steps',
                'current': '8,500 steps',
                'progress': 85,
                'status': 'In Progress',
                'deadline': datetime.now().strftime('%Y-%m-%d')
            },
            {
                'goal': 'Annual Health Check',
                'target': 'Complete assessment',
                'current': 'Pending',
                'progress': 0,
                'status': 'Not Started',
                'deadline': '2025-12-31',
                'points_reward': 2000
            }
        ]
        
        return {
            'user_id': user_id,
            'goals': goals,
            'overall_progress': 58
        }
