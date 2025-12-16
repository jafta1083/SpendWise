from flask import Blueprint, jsonify, request
from services.analytics_service import AnalyticsService
from datetime import datetime, timedelta

bp = Blueprint('analytics', __name__, url_prefix='/analytics')
analytics_service = AnalyticsService()

@bp.route('/spending-patterns/<int:user_id>', methods=['GET'])
def get_spending_patterns(user_id):
    """
    Get spending patterns analysis for a user
    Query params: period (optional) - 'week', 'month', 'year'
    """
    period = request.args.get('period', 'month')
    
    try:
        patterns = analytics_service.analyze_spending_patterns(user_id, period)
        return jsonify({
            'success': True,
            'data': patterns
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@bp.route('/cash-flow/<int:user_id>', methods=['GET'])
def get_cash_flow(user_id):
    """
    Get cash flow analysis for a user
    """
    try:
        cash_flow = analytics_service.analyze_cash_flow(user_id)
        return jsonify({
            'success': True,
            'data': cash_flow
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@bp.route('/financial-health/<int:user_id>', methods=['GET'])
def get_financial_health(user_id):
    """
    Get financial health score for a user
    """
    try:
        health_score = analytics_service.calculate_financial_health_score(user_id)
        return jsonify({
            'success': True,
            'data': health_score
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@bp.route('/trends/<int:user_id>', methods=['GET'])
def get_trends(user_id):
    """
    Get spending trends and predictions
    """
    try:
        trends = analytics_service.analyze_trends(user_id)
        return jsonify({
            'success': True,
            'data': trends
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@bp.route('/category-breakdown/<int:user_id>', methods=['GET'])
def get_category_breakdown(user_id):
    """
    Get spending breakdown by category
    """
    period = request.args.get('period', 'month')
    
    try:
        breakdown = analytics_service.get_category_breakdown(user_id, period)
        return jsonify({
            'success': True,
            'data': breakdown
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@bp.route('/savings-rate/<int:user_id>', methods=['GET'])
def get_savings_rate(user_id):
    """
    Calculate savings rate for a user
    """
    try:
        savings_rate = analytics_service.calculate_savings_rate(user_id)
        return jsonify({
            'success': True,
            'data': savings_rate
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500
