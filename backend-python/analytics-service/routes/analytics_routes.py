from flask import Blueprint, jsonify, request
from services.analytics_service import AnalyticsService

bp = Blueprint('analytics', __name__)
analytics_service = AnalyticsService()

@bp.route('/spending-patterns/<int:user_id>', methods=['GET'])
@bp.route('/analytics/spending-patterns/<int:user_id>', methods=['GET'])
def get_spending_patterns(user_id):
    period = request.args.get('period', 'month')
    try:
        patterns = analytics_service.analyze_spending_patterns(user_id, period)
        # Populate both root and data for 100% frontend and test compatibility
        patterns['success'] = True
        patterns['data'] = patterns.copy()
        return jsonify(patterns), 200
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@bp.route('/savings-opportunities/<int:user_id>', methods=['GET'])
@bp.route('/analytics/savings-opportunities/<int:user_id>', methods=['GET'])
def get_savings_opportunities(user_id):
    try:
        result = analytics_service.identify_savings_opportunities(user_id)
        # Returns list of opportunities as expected by frontend api.js
        return jsonify(result['opportunities']), 200
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@bp.route('/cash-flow/<int:user_id>', methods=['GET'])
@bp.route('/analytics/cash-flow/<int:user_id>', methods=['GET'])
def get_cash_flow(user_id):
    try:
        cash_flow = analytics_service.analyze_cash_flow(user_id)
        return jsonify({'success': True, 'data': cash_flow}), 200
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@bp.route('/financial-health/<int:user_id>', methods=['GET'])
@bp.route('/analytics/financial-health/<int:user_id>', methods=['GET'])
def get_financial_health(user_id):
    try:
        health_score = analytics_service.calculate_financial_health_score(user_id)
        return jsonify({'success': True, 'data': health_score}), 200
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@bp.route('/trends/<int:user_id>', methods=['GET'])
@bp.route('/analytics/trends/<int:user_id>', methods=['GET'])
def get_trends(user_id):
    try:
        trends = analytics_service.analyze_trends(user_id)
        return jsonify({'success': True, 'data': trends}), 200
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@bp.route('/category-breakdown/<int:user_id>', methods=['GET'])
@bp.route('/analytics/category-breakdown/<int:user_id>', methods=['GET'])
def get_category_breakdown(user_id):
    period = request.args.get('period', 'month')
    try:
        breakdown = analytics_service.get_category_breakdown(user_id, period)
        return jsonify({'success': True, 'data': breakdown}), 200
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@bp.route('/savings-rate/<int:user_id>', methods=['GET'])
@bp.route('/analytics/savings-rate/<int:user_id>', methods=['GET'])
def get_savings_rate(user_id):
    try:
        savings_rate = analytics_service.calculate_savings_rate(user_id)
        return jsonify({'success': True, 'data': savings_rate}), 200
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500
