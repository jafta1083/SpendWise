from flask import Flask, jsonify, request
from flask_cors import CORS
from datetime import datetime
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Initialize Flask app
app = Flask(__name__)
CORS(app)

# Configuration
app.config['MONGO_URI'] = os.getenv('MONGO_URI', 'mongodb://localhost:27017/analytics')
app.config['DEBUG'] = os.getenv('DEBUG', 'True') == 'True'

# Import routes
from routes import analytics_routes

# Register blueprints
app.register_blueprint(analytics_routes.bp)

@app.route('/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'service': 'Analytics Service',
        'timestamp': datetime.utcnow().isoformat()
    })

@app.route('/', methods=['GET'])
def home():
    """Root endpoint"""
    return jsonify({
        'service': 'SpendWise Analytics Service',
        'version': '1.0.0',
        'description': 'Spending pattern analysis and financial health scoring',
        'endpoints': {
            'health': '/health',
            'spending_patterns': '/analytics/spending-patterns/<user_id>',
            'cash_flow': '/analytics/cash-flow/<user_id>',
            'financial_health': '/analytics/financial-health/<user_id>',
            'trends': '/analytics/trends/<user_id>'
        }
    })

if __name__ == '__main__':
    port = int(os.getenv('PORT', 5001))
    app.run(host='0.0.0.0', port=port, debug=app.config['DEBUG'])
