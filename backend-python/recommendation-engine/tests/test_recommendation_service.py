import pytest
from services.recommendation_service import RecommendationService

@pytest.fixture
def rec_service():
    return RecommendationService()

def test_get_spending_recommendations(rec_service):
    """Test spending recommendations generation"""
    result = rec_service.get_spending_recommendations(1)
    
    assert result['user_id'] == 1
    assert 'recommendations' in result
    assert len(result['recommendations']) > 0
    assert 'total_potential_savings' in result
    assert result['total_potential_savings'] > 0

def test_get_rewards_recommendations(rec_service):
    """Test rewards recommendations generation"""
    result = rec_service.get_rewards_recommendations(1)
    
    assert result['user_id'] == 1
    assert 'recommendations' in result
    assert len(result['recommendations']) > 0
    assert 'total_potential_points' in result

def test_get_lifestyle_recommendations(rec_service):
    """Test lifestyle recommendations generation"""
    result = rec_service.get_lifestyle_recommendations(1)
    
    assert result['user_id'] == 1
    assert 'recommendations' in result
    assert len(result['recommendations']) > 0
    assert all('category' in rec for rec in result['recommendations'])

def test_get_financial_goal_recommendations(rec_service):
    """Test financial goal recommendations generation"""
    result = rec_service.get_financial_goal_recommendations(1)
    
    assert result['user_id'] == 1
    assert 'goals' in result
    assert len(result['goals']) > 0
    assert all('current_progress' in goal for goal in result['goals'])
