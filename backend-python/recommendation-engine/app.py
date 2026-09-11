from flask import Flask, jsonify
from flask_cors import CORS
from datetime import datetime
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

app.config['DEBUG'] = os.getenv('DEBUG', 'True') == 'True'

from routes import recommendation_routes

app.register_blueprint(recommendation_routes.bp, url_prefix='/recommendations')
app.register_blueprint(recommendation_routes.bp, url_prefix='/api/recommendations', name='api_recommendations')

@app.route('/health', methods=['GET'])
def health():
    return jsonify({
        'status': 'healthy',
        'service': 'Recommendation Engine',
        'timestamp': datetime.utcnow().isoformat()
    })

if __name__ == '__main__':
    port = int(os.getenv('PORT', 5002))
    app.run(host='0.0.0.0', port=port, debug=app.config['DEBUG'])
