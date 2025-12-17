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
        # Fetch transactions from Financial Service
        transactions = self._fetch_transactions(user_id, period)
        
        if not transactions:
            return {
                'user_id': user_id,
                'period': period,
                'message': 'No transactions found',
                'patterns': {}
            }
        
        # Convert to DataFrame for analysis
        df = pd.DataFrame(transactions)
        df['date'] = pd.to_datetime(df['date'])
        df['amount'] = pd.to_numeric(df['amount'])
        
        # Calculate patterns
        patterns = {
            'total_spending': float(df[df['type'] == 'expense']['amount'].sum()),
            'total_income': float(df[df['type'] == 'income']['amount'].sum()),
            'average_transaction': float(df['amount'].mean()),
            'transaction_count': len(df),
            'most_frequent_category': self._get_most_frequent_category(df),
            'spending_by_day_of_week': self._spending_by_day_of_week(df),
            'daily_average': float(df[df['type'] == 'expense']['amount'].sum() / 30),
            'largest_expense': {
                'amount': float(df[df['type'] == 'expense']['amount'].max()),
                'category': df[df['type'] == 'expense'].loc[df['amount'].idxmax(), 'category']
            }
        }
        
        return {
            'user_id': user_id,
            'period': period,
            'patterns': patterns
        }
    
    def analyze_cash_flow(self, user_id: int) -> Dict[str, Any]:
        """
        Analyze cash flow for a user
        """
        transactions = self._fetch_transactions(user_id, 'year')
        
        if not transactions:
            return {
                'user_id': user_id,
                'message': 'No transactions found',
                'cash_flow': {}
            }
        
        df = pd.DataFrame(transactions)
        df['date'] = pd.to_datetime(df['date'])
        df['amount'] = pd.to_numeric(df['amount'])
        df['month'] = df['date'].dt.to_period('M')
        
        # Calculate monthly cash flow
        monthly_flow = df.groupby(['month', 'type'])['amount'].sum().unstack(fill_value=0)
        
        cash_flow_data = {
            'monthly_summary': [],
            'net_cash_flow': 0,
            'surplus_months': 0,
            'deficit_months': 0
        }
        
        for month in monthly_flow.index:
            income = monthly_flow.loc[month, 'income'] if 'income' in monthly_flow.columns else 0
            expense = monthly_flow.loc[month, 'expense'] if 'expense' in monthly_flow.columns else 0
            net = income - expense
            
            cash_flow_data['monthly_summary'].append({
                'month': str(month),
                'income': float(income),
                'expense': float(expense),
                'net': float(net)
            })
            
            if net > 0:  # type: ignore
                cash_flow_data['surplus_months'] += 1
            else:
                cash_flow_data['deficit_months'] += 1
            
            cash_flow_data['net_cash_flow'] += float(net)  # type: ignore
        
        return {
            'user_id': user_id,
            'cash_flow': cash_flow_data
        }
    
    def calculate_financial_health_score(self, user_id: int) -> Dict[str, Any]:
        """
        Calculate financial health score (0-100)
        """
        transactions = self._fetch_transactions(user_id, 'month')
        
        if not transactions:
            return {
                'user_id': user_id,
                'score': 0,
                'rating': 'Insufficient Data',
                'factors': {}
            }
        
        df = pd.DataFrame(transactions)
        df['amount'] = pd.to_numeric(df['amount'])
        
        income = df[df['type'] == 'income']['amount'].sum()
        expense = df[df['type'] == 'expense']['amount'].sum()
        
        # Calculate score factors
        savings_rate = ((income - expense) / income * 100) if income > 0 else 0
        spending_consistency = 100 - (df[df['type'] == 'expense']['amount'].std() / df[df['type'] == 'expense']['amount'].mean() * 100 if expense > 0 else 0)
        
        # Final score (weighted average)
        score = (savings_rate * 0.6 + spending_consistency * 0.4)
        score = max(0, min(100, score))  # Clamp between 0-100
        
        # Rating
        if score >= 80:
            rating = 'Excellent'
        elif score >= 60:
            rating = 'Good'
        elif score >= 40:
            rating = 'Fair'
        else:
            rating = 'Needs Improvement'
        
        return {
            'user_id': user_id,
            'score': round(float(score), 2),
            'rating': rating,
            'factors': {
                'savings_rate': round(float(savings_rate), 2),
                'spending_consistency': round(float(spending_consistency), 2),
                'income': float(income),
                'expense': float(expense)
            }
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
