import pytest
from services.analytics_service import AnalyticsService

@pytest.fixture
def analytics_service():
    return AnalyticsService()

def test_analyze_spending_patterns(analytics_service):
    """Test spending pattern analysis"""
    result = analytics_service.analyze_spending_patterns(1)
    
    assert result['user_id'] == 1
    assert 'patterns' in result
    assert 'behavioral_insights' in result
    assert 'average_daily_spending' in result['patterns']
    assert result['patterns']['average_daily_spending'] > 0

def test_forecast_spending(analytics_service):
    """Test spending forecast"""
    result = analytics_service.forecast_spending(1, months=3)
    
    assert result['user_id'] == 1
    assert result['forecast_period_months'] == 3
    assert len(result['forecast']) == 3
    assert all('forecasted_amount' in item for item in result['forecast'])

def test_get_category_insights(analytics_service):
    """Test category insights"""
    result = analytics_service.get_category_insights(1)
    
    assert result['user_id'] == 1
    assert 'categories' in result
    assert len(result['categories']) > 0
    assert result['total_spending'] > 0

def test_identify_savings_opportunities(analytics_service):
    """Test savings opportunities identification"""
    result = analytics_service.identify_savings_opportunities(1)
    
    assert result['user_id'] == 1
    assert 'opportunities' in result
    assert 'summary' in result
    assert len(result['opportunities']) > 0
    assert result['summary']['total_potential_savings'] >= 0
