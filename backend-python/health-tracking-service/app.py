from flask import Flask, jsonify, request
from flask_cors import CORS
import logging

app = Flask(__name__)
CORS(app)

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({'status': 'healthy', 'service': 'health-tracking-service'}), 200

@app.route('/api/health/vitality-points/<int:user_id>', methods=['GET'])
def get_vitality_points(user_id):
    """Get user's Vitality points and status"""
    try:
        from services.health_service import HealthService
        health_service = HealthService()
        points = health_service.get_vitality_points(user_id)
        return jsonify(points), 200
    except Exception as e:
        logger.error(f"Error getting vitality points: {str(e)}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/health/fitness-activities/<int:user_id>', methods=['GET'])
def get_fitness_activities(user_id):
    """Get user's fitness activities"""
    try:
        from services.health_service import HealthService
        health_service = HealthService()
        activities = health_service.get_fitness_activities(user_id)
        return jsonify(activities), 200
    except Exception as e:
        logger.error(f"Error getting fitness activities: {str(e)}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/health/wellness-goals/<int:user_id>', methods=['GET'])
def get_wellness_goals(user_id):
    """Get user's wellness goals and progress"""
    try:
        from services.health_service import HealthService
        health_service = HealthService()
        goals = health_service.get_wellness_goals(user_id)
        return jsonify(goals), 200
    except Exception as e:
        logger.error(f"Error getting wellness goals: {str(e)}")
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5003, debug=True)
