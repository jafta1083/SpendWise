from flask import Blueprint, jsonify, request
from services.recommendation_service import RecommendationService

bp = Blueprint('recommendations', __name__, url_prefix='/recommendations')
recommendation_service = RecommendationService()

@bp.route('/spending/<int:user_id>', methods=['GET'])
def get_spending_recommendations(user_id):
    """Get personalized spending recommendations"""
    try:
        recommendations = recommendation_service.generate_spending_recommendations(user_id)
        return jsonify({
            'success': True,
            'data': recommendations
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@bp.route('/investment/<int:user_id>', methods=['GET'])
def get_investment_recommendations(user_id):
    """Get personalized investment recommendations"""
    try:
        recommendations = recommendation_service.generate_investment_recommendations(user_id)
        return jsonify({
            'success': True,
            'data': recommendations
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@bp.route('/lifestyle/<int:user_id>', methods=['GET'])
def get_lifestyle_recommendations(user_id):
    """Get personalized lifestyle and wellness recommendations"""
    try:
        recommendations = recommendation_service.generate_lifestyle_recommendations(user_id)
        return jsonify({
            'success': True,
            'data': recommendations
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@bp.route('/discovery-optimization/<int:user_id>', methods=['GET'])
def get_discovery_optimization(user_id):
    """Get Discovery rewards optimization recommendations"""
    try:
        recommendations = recommendation_service.optimize_discovery_rewards(user_id)
        return jsonify({
            'success': True,
            'data': recommendations
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@bp.route('/insights/<int:user_id>', methods=['GET'])
def get_personalized_insights(user_id):
    """Get comprehensive personalized insights"""
    try:
        insights = recommendation_service.generate_personalized_insights(user_id)
        return jsonify({
            'success': True,
            'data': insights
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@bp.route('/challenges/<int:user_id>', methods=['GET'])
def get_recommended_challenges(user_id):
    """Get recommended challenges for the user"""
    try:
        challenges = recommendation_service.recommend_challenges(user_id)
        return jsonify({
            'success': True,
            'data': challenges
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500
