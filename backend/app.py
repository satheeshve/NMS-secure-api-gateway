"""
Secure API Gateway for NMS Northbound Interfaces
Main Flask Application with RESTCONF endpoints
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
from functools import wraps
import jwt
import datetime
import json
import logging
from logging.handlers import RotatingFileHandler
import os
from typing import Dict, Any

app = Flask(__name__)
CORS(app)  # Enable Cross-Origin Resource Sharing for frontend

# Configuration
app.config['SECRET_KEY'] = 'nms-secure-gateway-2025-secret-key'
app.config['JWT_EXPIRATION_HOURS'] = 24

# Setup logging
log_dir = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'logs')
os.makedirs(log_dir, exist_ok=True)

# Configure rotating file handler
handler = RotatingFileHandler(
    os.path.join(log_dir, 'api_gateway.log'),
    maxBytes=10485760,  # 10MB
    backupCount=10
)
handler.setFormatter(logging.Formatter(
    '%(asctime)s - %(levelname)s - [%(remote_addr)s] %(method)s %(path)s - %(message)s'
))

app.logger.addHandler(handler)
app.logger.setLevel(logging.INFO)

# Mock NMS Database (simulating real NMS data)
NMS_DATA = {
    'network_status': {
        'status': 'Healthy',
        'active_links': 12,
        'total_devices': 8,
        'faults': 0,
        'uptime_percentage': 99.7,
        'last_updated': datetime.datetime.now().isoformat()
    },
    'alarms': [
        {
            'id': 1,
            'severity': 'warning',
            'device': 'Router-01',
            'message': 'High CPU utilization (78%)',
            'timestamp': (datetime.datetime.now() - datetime.timedelta(hours=2)).isoformat(),
            'status': 'active'
        },
        {
            'id': 2,
            'severity': 'critical',
            'device': 'Switch-03',
            'message': 'Interface GigabitEthernet0/1 down',
            'timestamp': (datetime.datetime.now() - datetime.timedelta(minutes=30)).isoformat(),
            'status': 'active'
        },
        {
            'id': 3,
            'severity': 'info',
            'device': 'Router-02',
            'message': 'Configuration updated successfully',
            'timestamp': (datetime.datetime.now() - datetime.timedelta(minutes=5)).isoformat(),
            'status': 'cleared'
        }
    ],
    'devices': [
        {
            'id': 1,
            'name': 'Router-01',
            'type': 'Router',
            'ip': '192.168.1.1',
            'status': 'online',
            'cpu_usage': 78,
            'memory_usage': 45,
            'uptime': '45 days'
        },
        {
            'id': 2,
            'name': 'Router-02',
            'type': 'Router',
            'ip': '192.168.1.2',
            'status': 'online',
            'cpu_usage': 23,
            'memory_usage': 32,
            'uptime': '30 days'
        },
        {
            'id': 3,
            'name': 'Switch-03',
            'type': 'Switch',
            'ip': '192.168.1.10',
            'status': 'warning',
            'cpu_usage': 15,
            'memory_usage': 28,
            'uptime': '60 days'
        },
        {
            'id': 4,
            'name': 'Switch-04',
            'type': 'Switch',
            'ip': '192.168.1.11',
            'status': 'online',
            'cpu_usage': 12,
            'memory_usage': 25,
            'uptime': '90 days'
        }
    ],
    'config': {
        'snmp_enabled': True,
        'monitoring_interval': 60,
        'alert_threshold': 80,
        'backup_enabled': True,
        'syslog_server': '192.168.1.100'
    },
    'performance': {
        'bandwidth_utilization': 65.5,
        'packet_loss': 0.02,
        'latency_ms': 12.5,
        'throughput_mbps': 850.3,
        'total_traffic_gb': 1247.8
    }
}

# Valid API credentials (in production, use database)
VALID_USERS = {
    'admin': {
        'password': 'admin123',
        'role': 'administrator',
        'permissions': ['read', 'write', 'delete']
    },
    'operator': {
        'password': 'operator123',
        'role': 'operator',
        'permissions': ['read', 'write']
    },
    'viewer': {
        'password': 'viewer123',
        'role': 'viewer',
        'permissions': ['read']
    }
}

# Request statistics
REQUEST_STATS = {
    'total_requests': 0,
    'successful_requests': 0,
    'failed_requests': 0,
    'unauthorized_attempts': 0,
    'last_reset': datetime.datetime.now().isoformat()
}


def log_request(success=True, message=''):
    """Log API request with details"""
    REQUEST_STATS['total_requests'] += 1
    if success:
        REQUEST_STATS['successful_requests'] += 1
    else:
        REQUEST_STATS['failed_requests'] += 1
    
    # Log with request details
    log_message = f"{message} - {request.remote_addr} - {request.method} {request.path}"
    
    if success:
        app.logger.info(log_message)
    else:
        app.logger.warning(log_message)


def token_required(f):
    """Decorator to require valid JWT token"""
    @wraps(f)
    def decorated(*args, **kwargs):
        token = None
        
        # Check for token in Authorization header
        if 'Authorization' in request.headers:
            auth_header = request.headers['Authorization']
            try:
                token = auth_header.split(" ")[1]  # Bearer <token>
            except IndexError:
                pass
        
        if not token:
            REQUEST_STATS['unauthorized_attempts'] += 1
            log_request(False, 'Missing authentication token')
            return jsonify({
                'error': 'Unauthorized Access',
                'message': 'Authentication token is missing',
                'code': 401
            }), 401
        
        try:
            # Decode token
            data = jwt.decode(token, app.config['SECRET_KEY'], algorithms=['HS256'])
            current_user = data['user']
            request.current_user = current_user
            
        except jwt.ExpiredSignatureError:
            REQUEST_STATS['unauthorized_attempts'] += 1
            log_request(False, 'Expired authentication token')
            return jsonify({
                'error': 'Token Expired',
                'message': 'Your session has expired. Please login again.',
                'code': 401
            }), 401
            
        except jwt.InvalidTokenError:
            REQUEST_STATS['unauthorized_attempts'] += 1
            log_request(False, 'Invalid authentication token')
            return jsonify({
                'error': 'Invalid Token',
                'message': 'Authentication token is invalid',
                'code': 401
            }), 401
        
        return f(*args, **kwargs)
    
    return decorated


def permission_required(permission):
    """Decorator to check user permissions"""
    def decorator(f):
        @wraps(f)
        def decorated(*args, **kwargs):
            user = request.current_user
            user_data = VALID_USERS.get(user)
            
            if not user_data or permission not in user_data['permissions']:
                log_request(False, f'Permission denied for user {user}')
                return jsonify({
                    'error': 'Permission Denied',
                    'message': f'You do not have {permission} permission',
                    'code': 403
                }), 403
            
            return f(*args, **kwargs)
        return decorated
    return decorator


# ============================================
# Authentication Endpoints
# ============================================

@app.route('/api/auth/login', methods=['POST'])
def login():
    """Authenticate user and generate JWT token"""
    data = request.get_json()
    
    if not data or 'username' not in data or 'password' not in data:
        log_request(False, 'Invalid login request - missing credentials')
        return jsonify({
            'error': 'Bad Request',
            'message': 'Username and password are required',
            'code': 400
        }), 400
    
    username = data['username']
    password = data['password']
    
    # Validate credentials
    if username in VALID_USERS and VALID_USERS[username]['password'] == password:
        # Generate JWT token
        token = jwt.encode({
            'user': username,
            'role': VALID_USERS[username]['role'],
            'permissions': VALID_USERS[username]['permissions'],
            'exp': datetime.datetime.now(datetime.UTC) + datetime.timedelta(hours=app.config['JWT_EXPIRATION_HOURS'])
        }, app.config['SECRET_KEY'], algorithm='HS256')
        
        log_request(True, f'Successful login for user: {username}')
        
        return jsonify({
            'success': True,
            'message': 'Login successful',
            'token': token,
            'user': {
                'username': username,
                'role': VALID_USERS[username]['role'],
                'permissions': VALID_USERS[username]['permissions']
            },
            'expires_in': app.config['JWT_EXPIRATION_HOURS'] * 3600  # seconds
        }), 200
    
    else:
        REQUEST_STATS['unauthorized_attempts'] += 1
        log_request(False, f'Failed login attempt for user: {username}')
        return jsonify({
            'error': 'Authentication Failed',
            'message': 'Invalid username or password',
            'code': 401
        }), 401


@app.route('/api/auth/validate', methods=['GET'])
@token_required
def validate_token():
    """Validate if token is still valid"""
    log_request(True, f'Token validated for user: {request.current_user}')
    return jsonify({
        'valid': True,
        'user': request.current_user
    }), 200


# ============================================
# NMS Data Endpoints (RESTCONF Style)
# ============================================

@app.route('/api/nms/status', methods=['GET'])
@token_required
def get_network_status():
    """Get overall network status (FCAPS - Fault & Performance)"""
    # Update timestamp
    NMS_DATA['network_status']['last_updated'] = datetime.datetime.now().isoformat()
    NMS_DATA['network_status']['faults'] = len([a for a in NMS_DATA['alarms'] if a['status'] == 'active'])
    
    log_request(True, f'Network status retrieved by {request.current_user}')
    return jsonify({
        'success': True,
        'data': NMS_DATA['network_status'],
        'timestamp': datetime.datetime.now().isoformat()
    }), 200


@app.route('/api/nms/alarms', methods=['GET'])
@token_required
def get_alarms():
    """Get all network alarms (FCAPS - Fault Management)"""
    # Filter by severity if provided
    severity = request.args.get('severity')
    status = request.args.get('status')
    
    alarms = NMS_DATA['alarms']
    
    if severity:
        alarms = [a for a in alarms if a['severity'] == severity]
    
    if status:
        alarms = [a for a in alarms if a['status'] == status]
    
    log_request(True, f'Alarms retrieved by {request.current_user}')
    return jsonify({
        'success': True,
        'count': len(alarms),
        'data': alarms,
        'timestamp': datetime.datetime.now().isoformat()
    }), 200


@app.route('/api/nms/alarms/<int:alarm_id>', methods=['PUT'])
@token_required
@permission_required('write')
def update_alarm(alarm_id):
    """Update alarm status (FCAPS - Fault Management)"""
    data = request.get_json()
    
    alarm = next((a for a in NMS_DATA['alarms'] if a['id'] == alarm_id), None)
    
    if not alarm:
        log_request(False, f'Alarm {alarm_id} not found')
        return jsonify({
            'error': 'Not Found',
            'message': f'Alarm with ID {alarm_id} not found',
            'code': 404
        }), 404
    
    if 'status' in data:
        alarm['status'] = data['status']
    
    log_request(True, f'Alarm {alarm_id} updated by {request.current_user}')
    return jsonify({
        'success': True,
        'message': 'Alarm updated successfully',
        'data': alarm
    }), 200


@app.route('/api/nms/devices', methods=['GET'])
@token_required
def get_devices():
    """Get all network devices"""
    log_request(True, f'Devices list retrieved by {request.current_user}')
    return jsonify({
        'success': True,
        'count': len(NMS_DATA['devices']),
        'data': NMS_DATA['devices'],
        'timestamp': datetime.datetime.now().isoformat()
    }), 200


@app.route('/api/nms/devices/<int:device_id>', methods=['GET'])
@token_required
def get_device(device_id):
    """Get specific device details"""
    device = next((d for d in NMS_DATA['devices'] if d['id'] == device_id), None)
    
    if not device:
        log_request(False, f'Device {device_id} not found')
        return jsonify({
            'error': 'Not Found',
            'message': f'Device with ID {device_id} not found',
            'code': 404
        }), 404
    
    log_request(True, f'Device {device_id} retrieved by {request.current_user}')
    return jsonify({
        'success': True,
        'data': device
    }), 200


@app.route('/api/nms/config', methods=['GET'])
@token_required
def get_config():
    """Get NMS configuration (FCAPS - Configuration Management)"""
    log_request(True, f'Configuration retrieved by {request.current_user}')
    return jsonify({
        'success': True,
        'data': NMS_DATA['config'],
        'timestamp': datetime.datetime.now().isoformat()
    }), 200


@app.route('/api/nms/config', methods=['PUT'])
@token_required
@permission_required('write')
def update_config():
    """Update NMS configuration (FCAPS - Configuration Management)"""
    data = request.get_json()
    
    if not data:
        log_request(False, 'Empty configuration update request')
        return jsonify({
            'error': 'Bad Request',
            'message': 'No configuration data provided',
            'code': 400
        }), 400
    
    # Update configuration
    NMS_DATA['config'].update(data)
    
    log_request(True, f'Configuration updated by {request.current_user}')
    return jsonify({
        'success': True,
        'message': 'Configuration updated successfully',
        'data': NMS_DATA['config']
    }), 200


@app.route('/api/nms/performance', methods=['GET'])
@token_required
def get_performance():
    """Get network performance metrics (FCAPS - Performance Management)"""
    log_request(True, f'Performance metrics retrieved by {request.current_user}')
    return jsonify({
        'success': True,
        'data': NMS_DATA['performance'],
        'timestamp': datetime.datetime.now().isoformat()
    }), 200


@app.route('/api/nms/stats', methods=['GET'])
@token_required
def get_stats():
    """Get API gateway statistics (FCAPS - Accounting)"""
    log_request(True, f'Gateway statistics retrieved by {request.current_user}')
    return jsonify({
        'success': True,
        'data': REQUEST_STATS,
        'timestamp': datetime.datetime.now().isoformat()
    }), 200


# ============================================
# Health Check & Documentation
# ============================================

@app.route('/', methods=['GET'])
def index():
    """API Gateway welcome message"""
    return jsonify({
        'service': 'Secure API Gateway for NMS Northbound Interfaces',
        'version': '1.0.0',
        'status': 'running',
        'endpoints': {
            'authentication': '/api/auth/login',
            'network_status': '/api/nms/status',
            'alarms': '/api/nms/alarms',
            'devices': '/api/nms/devices',
            'configuration': '/api/nms/config',
            'performance': '/api/nms/performance',
            'statistics': '/api/nms/stats'
        },
        'documentation': 'See /docs for API documentation'
    }), 200


@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'timestamp': datetime.datetime.now().isoformat()
    }), 200


# Error handlers
@app.errorhandler(404)
def not_found(error):
    return jsonify({
        'error': 'Not Found',
        'message': 'The requested endpoint does not exist',
        'code': 404
    }), 404


@app.errorhandler(500)
def internal_error(error):
    app.logger.error(f'Internal server error: {str(error)}')
    return jsonify({
        'error': 'Internal Server Error',
        'message': 'An unexpected error occurred',
        'code': 500
    }), 500


if __name__ == '__main__':
    print("=" * 60)
    print("🛰️  Secure API Gateway for NMS Northbound Interfaces")
    print("=" * 60)
    print("Starting server on http://localhost:5000")
    print("\n📋 Default Credentials:")
    print("  Admin:    admin / admin123")
    print("  Operator: operator / operator123")
    print("  Viewer:   viewer / viewer123")
    print("\n📂 Logs: ./logs/api_gateway.log")
    print("=" * 60)
    
    app.run(debug=True, host='0.0.0.0', port=5000)
