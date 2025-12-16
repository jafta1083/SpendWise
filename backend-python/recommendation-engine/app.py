from flask import Flask, jsonify
from flask_cors import CORS
from datetime import datetime
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

app.config['MONGO_URI'] = os.getenv('MONGO_URI', 'mongodb://localhost:27017/recommendations')
app.config['DEBUG'] = os.getenv('DEBUG', 'True') == 'True'

from routes import recommendation_routes

app.register_blueprint(recommendation_routes.bp)

@app.route('/health', methods=['GET'])
def health():
    return jsonify({
        'status': 'healthy',
        'service': 'Recommendation Engine',
        'timestamp': datetime.utcnow().isoformat()
    })

@app.route('/', methods=['GET'])
def home():
    return jsonify({
        'service': 'SpendWise Recommendation Engine',
        'version': '1.0.0',
        'description': 'ML-based personalized recommendations for spending and lifestyle',
        'endpoints': {
            'health': '/health',
            'spending_recommendations': '/recommendations/spending/<user_id>',
            'investment_recommendations': '/recommendations/investment/<user_id>',
            'lifestyle_recommendations': '/recommendations/lifestyle/<user_id>',
            'discovery_optimization': '/recommendations/discovery-optimization/<user_id>',
            'personalized_insights': '/recommendations/insights/<user_id>'
        }
    })

if __name__ == '__main__':
    port = int(os.getenv('PORT', 5002))
    app.run(host='0.0.0.0', port=port, debug=app.config['DEBUG'])
