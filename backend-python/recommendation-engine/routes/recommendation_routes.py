from flask import Blueprint, jsonify, request
from services.recommendation_service import RecommendationService

bp = Blueprint('recommendations', __name__)
recommendation_service = RecommendationService()

@bp.route('/spending/<int:user_id>', methods=['GET'])
@bp.route('/recommendations/spending/<int:user_id>', methods=['GET'])
def get_spending_recommendations(user_id):
    try:
        recommendations = recommendation_service.generate_spending_recommendations(user_id)
        return jsonify(recommendations), 200
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@bp.route('/investment/<int:user_id>', methods=['GET'])
@bp.route('/recommendations/investment/<int:user_id>', methods=['GET'])
def get_investment_recommendations(user_id):
    try:
        recommendations = recommendation_service.generate_investment_recommendations(user_id)
        return jsonify({'success': True, 'data': recommendations}), 200
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@bp.route('/lifestyle/<int:user_id>', methods=['GET'])
@bp.route('/recommendations/lifestyle/<int:user_id>', methods=['GET'])
def get_lifestyle_recommendations(user_id):
    try:
        recommendations = recommendation_service.generate_lifestyle_recommendations(user_id)
        return jsonify({'success': True, 'data': recommendations}), 200
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@bp.route('/discovery-optimization/<int:user_id>', methods=['GET'])
@bp.route('/recommendations/discovery-optimization/<int:user_id>', methods=['GET'])
def get_discovery_optimization(user_id):
    try:
        recommendations = recommendation_service.optimize_discovery_rewards(user_id)
        return jsonify({'success': True, 'data': recommendations}), 200
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@bp.route('/insights/<int:user_id>', methods=['GET'])
@bp.route('/recommendations/insights/<int:user_id>', methods=['GET'])
def get_personalized_insights(user_id):
    try:
        insights = recommendation_service.generate_personalized_insights(user_id)
        return jsonify({'success': True, 'data': insights}), 200
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@bp.route('/challenges/<int:user_id>', methods=['GET'])
@bp.route('/recommendations/challenges/<int:user_id>', methods=['GET'])
def get_recommended_challenges(user_id):
    try:
        challenges = recommendation_service.recommend_challenges(user_id)
        return jsonify({'success': True, 'data': challenges}), 200
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500
