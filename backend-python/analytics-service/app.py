from flask import Flask, jsonify, request
from flask_cors import CORS
from datetime import datetime
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

app.config['DEBUG'] = os.getenv('DEBUG', 'True') == 'True'

from routes import analytics_routes

# Register for /analytics and /api/analytics
app.register_blueprint(analytics_routes.bp, url_prefix='/analytics')
app.register_blueprint(analytics_routes.bp, url_prefix='/api/analytics', name='api_analytics')

@app.route('/health', methods=['GET'])
def health():
    return jsonify({
        'status': 'healthy',
        'service': 'Analytics Service',
        'timestamp': datetime.utcnow().isoformat()
    })

if __name__ == '__main__':
    port = int(os.getenv('PORT', 5001))
    app.run(host='0.0.0.0', port=port, debug=app.config['DEBUG'])
