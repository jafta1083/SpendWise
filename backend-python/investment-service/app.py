from flask import Flask, jsonify, request
from flask_cors import CORS
import logging

app = Flask(__name__)
CORS(app)

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({'status': 'healthy', 'service': 'investment-service'}), 200

@app.route('/api/investments/portfolio/<int:user_id>', methods=['GET'])
def get_portfolio(user_id):
    """Get user's investment portfolio"""
    try:
        from services.investment_service import InvestmentService
        investment_service = InvestmentService()
        portfolio = investment_service.get_portfolio(user_id)
        return jsonify(portfolio), 200
    except Exception as e:
        logger.error(f"Error getting portfolio: {str(e)}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/investments/recommendations/<int:user_id>', methods=['GET'])
def get_investment_recommendations(user_id):
    """Get personalized investment recommendations"""
    try:
        from services.investment_service import InvestmentService
        investment_service = InvestmentService()
        recommendations = investment_service.get_investment_recommendations(user_id)
        return jsonify(recommendations), 200
    except Exception as e:
        logger.error(f"Error getting investment recommendations: {str(e)}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/investments/risk-assessment/<int:user_id>', methods=['GET'])
def get_risk_assessment(user_id):
    """Get user's investment risk profile"""
    try:
        from services.investment_service import InvestmentService
        investment_service = InvestmentService()
        assessment = investment_service.get_risk_assessment(user_id)
        return jsonify(assessment), 200
    except Exception as e:
        logger.error(f"Error getting risk assessment: {str(e)}")
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5004, debug=True)
