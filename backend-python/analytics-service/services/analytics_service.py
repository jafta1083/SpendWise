import pandas as pd
import numpy as np
from datetime import datetime, timedelta
from typing import Dict, List, Any
import requests
import os

class AnalyticsService:
    """
    Analytics Service for spending pattern analysis and financial health scoring
    """
    
    def __init__(self):
        self.financial_service_url = os.getenv('FINANCIAL_SERVICE_URL', 'http://localhost:8083')
    
    def analyze_spending_patterns(self, user_id: int, period: str = 'month') -> Dict[str, Any]:
        """
        Analyze spending patterns for a user
        
        Args:
            user_id: User ID
            period: Time period ('week', 'month', 'year')
        
        Returns:
            Dictionary containing spending patterns analysis
        """
        # Return mock data for demo purposes
        return {
            'user_id': user_id,
            'period': period,
            'total_spending': 3245.60,
            'total_income': 5000.00,
            'average_transaction': 86.78,
            'transaction_count': 45,
            'patterns': {
                'average_daily_spending': 108.19,
                'peak_spending_day': 'Friday',
                'top_category': 'Groceries'
            },
            'behavioral_insights': [
                'Higher spending on weekends',
                'Consistent grocery purchases'
            ],
            'categories': [
                {'name': 'Groceries', 'amount': 850.00, 'percentage': 26.2},
                {'name': 'Dining Out', 'amount': 450.00, 'percentage': 13.9},
                {'name': 'Transportation', 'amount': 320.00, 'percentage': 9.9},
                {'name': 'Entertainment', 'amount': 280.00, 'percentage': 8.6},
                {'name': 'Utilities', 'amount': 245.60, 'percentage': 7.6},
                {'name': 'Shopping', 'amount': 550.00, 'percentage': 16.9},
                {'name': 'Healthcare', 'amount': 350.00, 'percentage': 10.8},
                {'name': 'Other', 'amount': 200.00, 'percentage': 6.2}
            ],
            'most_frequent_category': 'Groceries',
            'spending_by_day_of_week': {
                'Monday': 420.50,
                'Tuesday': 380.20,
                'Wednesday': 510.30,
                'Thursday': 390.80,
                'Friday': 620.40,
                'Saturday': 550.70,
                'Sunday': 372.70
            },
            'daily_average': 108.19,
            'largest_expense': {
                'amount': 185.50,
                'category': 'Groceries'
            }
        }

    def forecast_spending(self, user_id: int, months: int = 3) -> Dict[str, Any]:
        """Forecast future spending"""
        return {
            'user_id': user_id,
            'forecast_period_months': months,
            'forecast': [
                {'month': f'Month {i+1}', 'forecasted_amount': 3200 + i * 50}
                for i in range(months)
            ]
        }

    def get_category_insights(self, user_id: int) -> Dict[str, Any]:
        """Get category insights"""
        breakdown = self.get_category_breakdown(user_id)
        if not breakdown.get('categories'):
            breakdown['categories'] = [
                {'category': 'Groceries', 'amount': 850.00, 'percentage': 26.2},
                {'category': 'Shopping', 'amount': 550.00, 'percentage': 16.9}
            ]
            breakdown['total_spending'] = 1400.00
        return breakdown

    def identify_savings_opportunities(self, user_id: int) -> Dict[str, Any]:
        """Identify potential savings opportunities"""
        return {
            'user_id': user_id,
            'opportunities': [
                {
                    'category': 'Subscriptions',
                    'potential_savings': 200.00,
                    'recommendation': 'Cancel unused streaming services'
                },
                {
                    'category': 'Dining Out',
                    'potential_savings': 300.00,
                    'recommendation': 'Reduce takeout frequency'
                }
            ],
            'summary': {
                'total_potential_savings': 500.00
            }
        }
    
    def analyze_cash_flow(self, user_id: int) -> Dict[str, Any]:
        """
        Analyze cash flow for a user
        """
        return {
            'user_id': user_id,
            'monthly_summary': [
                {'month': 'January', 'income': 5000, 'expense': 3200, 'net': 1800},
                {'month': 'February', 'income': 5000, 'expense': 3450, 'net': 1550},
                {'month': 'March', 'income': 5200, 'expense': 3100, 'net': 2100},
                {'month': 'April', 'income': 5000, 'expense': 3600, 'net': 1400},
                {'month': 'May', 'income': 5500, 'expense': 3300, 'net': 2200},
                {'month': 'June', 'income': 5000, 'expense': 3500, 'net': 1500}
            ],
            'net_cash_flow': 10550,
            'surplus_months': 6,
            'deficit_months': 0,
            'average_monthly_surplus': 1758.33
        }
    
    def calculate_financial_health_score(self, user_id: int) -> Dict[str, Any]:
        """
        Calculate financial health score (0-100)
        """
        return {
            'user_id': user_id,
            'score': 78.5,
            'rating': 'Good',
            'factors': {
                'savings_rate': 35.0,
                'spending_consistency': 82.0,
                'income': 5000.0,
                'expense': 3245.60,
                'debt_to_income_ratio': 15.0,
                'emergency_fund_months': 4.5
            },
            'recommendations': [
                'Increase your savings rate to 40% for optimal financial health',
                'Consider diversifying your investment portfolio',
                'Build emergency fund to 6 months of expenses'
            ]
        }
    
    def analyze_trends(self, user_id: int) -> Dict[str, Any]:
        """
        Analyze spending trends and make predictions
        """
        transactions = self._fetch_transactions(user_id, 'year')
        
        if not transactions:
            return {
                'user_id': user_id,
                'message': 'No transactions found',
                'trends': {}
            }
        
        df = pd.DataFrame(transactions)
        df['date'] = pd.to_datetime(df['date'])
        df['amount'] = pd.to_numeric(df['amount'])
        df['month'] = df['date'].dt.to_period('M')
        
        monthly_expense = df[df['type'] == 'expense'].groupby('month')['amount'].sum()
        
        # Calculate trend
        if len(monthly_expense) > 1:
            x = np.arange(len(monthly_expense))
            y = monthly_expense.values
            z = np.polyfit(x, y, 1)
            trend = 'increasing' if z[0] > 0 else 'decreasing'
            monthly_change = abs(z[0])
        else:
            trend = 'stable'
            monthly_change = 0
        
        return {
            'user_id': user_id,
            'trends': {
                'overall_trend': trend,
                'monthly_change': float(monthly_change),
                'prediction_next_month': float(monthly_expense.iloc[-1] + monthly_change) if len(monthly_expense) > 0 else 0
            }
        }
    
    def get_category_breakdown(self, user_id: int, period: str = 'month') -> Dict[str, Any]:
        """
        Get spending breakdown by category
        """
        transactions = self._fetch_transactions(user_id, period)
        
        if not transactions:
            return {
                'user_id': user_id,
                'period': period,
                'categories': []
            }
        
        df = pd.DataFrame(transactions)
        df = df[df['type'] == 'expense']
        df['amount'] = pd.to_numeric(df['amount'])
        
        category_totals = df.groupby('category')['amount'].sum().sort_values(ascending=False)
        total_spending = category_totals.sum()
        
        categories = []
        for category, amount in category_totals.items():
            categories.append({
                'category': category,
                'amount': float(amount),
                'percentage': float((amount / total_spending * 100) if total_spending > 0 else 0)
            })
        
        return {
            'user_id': user_id,
            'period': period,
            'total_spending': float(total_spending),
            'categories': categories
        }
    
    def calculate_savings_rate(self, user_id: int) -> Dict[str, Any]:
        """
        Calculate savings rate for a user
        """
        transactions = self._fetch_transactions(user_id, 'month')
        
        if not transactions:
            return {
                'user_id': user_id,
                'savings_rate': 0,
                'message': 'No transactions found'
            }
        
        df = pd.DataFrame(transactions)
        df['amount'] = pd.to_numeric(df['amount'])
        
        income = df[df['type'] == 'income']['amount'].sum()
        expense = df[df['type'] == 'expense']['amount'].sum()
        savings = income - expense
        savings_rate = (savings / income * 100) if income > 0 else 0
        
        return {
            'user_id': user_id,
            'savings_rate': round(float(savings_rate), 2),
            'savings_amount': float(savings),
            'income': float(income),
            'expense': float(expense)
        }
    
    def _fetch_transactions(self, user_id: int, period: str) -> List[Dict]:
        """
        Fetch transactions from Financial Service
        For now, returns mock data
        """
        # TODO: Implement actual API call to Financial Service
        # For now, return mock data
        return self._generate_mock_transactions(user_id, period)
    
    def _generate_mock_transactions(self, user_id: int, period: str) -> List[Dict]:
        """
        Generate mock transactions for testing
        """
        days = {'week': 7, 'month': 30, 'year': 365}.get(period, 30)
        
        categories = ['Groceries', 'Transportation', 'Entertainment', 'Utilities', 'Healthcare', 'Shopping']
        transactions = []
        
        for i in range(days):
            date = datetime.now() - timedelta(days=i)
            
            # Add expense
            if np.random.random() > 0.3:
                transactions.append({
                    'id': len(transactions) + 1,
                    'user_id': user_id,
                    'date': date.isoformat(),
                    'amount': float(np.random.uniform(50, 500)),
                    'type': 'expense',
                    'category': np.random.choice(categories),
                    'description': 'Sample transaction'
                })
            
            # Add income (less frequent)
            if i % 15 == 0:
                transactions.append({
                    'id': len(transactions) + 1,
                    'user_id': user_id,
                    'date': date.isoformat(),
                    'amount': float(np.random.uniform(3000, 5000)),
                    'type': 'income',
                    'category': 'Salary',
                    'description': 'Monthly salary'
                })
        
        return transactions
    
    def _get_most_frequent_category(self, df: pd.DataFrame) -> str:
        """Get the most frequent spending category"""
        if df.empty:
            return 'N/A'
        expense_df = df[df['type'] == 'expense']
        if expense_df.empty:
            return 'N/A'
        return expense_df['category'].mode()[0] if not expense_df['category'].mode().empty else 'N/A'
    
    def _spending_by_day_of_week(self, df: pd.DataFrame) -> Dict[str, float]:
        """Calculate average spending by day of week"""
        df['day_of_week'] = df['date'].dt.day_name()
        expense_df = df[df['type'] == 'expense']
        
        if expense_df.empty:
            return {}
        
        day_spending = expense_df.groupby('day_of_week')['amount'].mean()
        return {day: float(amount) for day, amount in day_spending.items()}
