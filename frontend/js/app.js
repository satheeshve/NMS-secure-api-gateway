/*
 * Secure API Gateway Dashboard - Main JavaScript
 * Handles authentication, API calls, and UI interactions
 */

// Configuration
const API_BASE_URL = 'http://localhost:5000';
let authToken = null;
let currentUser = null;
let refreshInterval = null;

// ============================================
// Authentication Functions
// ============================================

document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorDiv = document.getElementById('loginError');
    
    try {
        const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, password })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            authToken = data.token;
            currentUser = data.user;
            
            // Store in session storage
            sessionStorage.setItem('authToken', authToken);
            sessionStorage.setItem('currentUser', JSON.stringify(currentUser));
            
            // Show dashboard
            showDashboard();
            
            // Show success toast
            showToast('Login successful! Welcome to NMS Gateway', 'success');
            
            // Add log entry
            addLog('success', `User ${username} logged in successfully`);
            
        } else {
            errorDiv.textContent = data.message || 'Login failed';
            errorDiv.classList.add('show');
            setTimeout(() => errorDiv.classList.remove('show'), 3000);
        }
        
    } catch (error) {
        errorDiv.textContent = 'Connection error. Make sure the backend server is running.';
        errorDiv.classList.add('show');
        console.error('Login error:', error);
    }
});

// Logout function
document.getElementById('logoutBtn').addEventListener('click', () => {
    // Clear auth data
    authToken = null;
    currentUser = null;
    sessionStorage.clear();
    
    // Stop refresh interval
    if (refreshInterval) {
        clearInterval(refreshInterval);
    }
    
    // Show login screen
    document.getElementById('dashboardScreen').classList.remove('active');
    document.getElementById('loginScreen').classList.add('active');
    
    showToast('Logged out successfully', 'info');
});

// Check for existing session
window.addEventListener('load', () => {
    const storedToken = sessionStorage.getItem('authToken');
    const storedUser = sessionStorage.getItem('currentUser');
    
    if (storedToken && storedUser) {
        authToken = storedToken;
        currentUser = JSON.parse(storedUser);
        showDashboard();
    }
});

function showDashboard() {
    document.getElementById('loginScreen').classList.remove('active');
    document.getElementById('dashboardScreen').classList.add('active');
    
    // Update user info
    document.getElementById('currentUser').textContent = currentUser.username;
    document.getElementById('currentRole').textContent = currentUser.role;
    
    // Load initial data
    loadDashboardData();
    
    // Set up auto-refresh every 10 seconds
    refreshInterval = setInterval(loadDashboardData, 10000);
}

// ============================================
// API Helper Functions
// ============================================

async function apiCall(endpoint, method = 'GET', body = null) {
    const options = {
        method,
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${authToken}`
        }
    };
    
    if (body) {
        options.body = JSON.stringify(body);
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, options);
        const data = await response.json();
        
        if (response.status === 401) {
            // Token expired or invalid
            showToast('Session expired. Please login again.', 'error');
            setTimeout(() => {
                document.getElementById('logoutBtn').click();
            }, 2000);
            return null;
        }
        
        return { success: response.ok, data, status: response.status };
        
    } catch (error) {
        console.error('API call error:', error);
        showToast('Network error. Please check your connection.', 'error');
        return null;
    }
}

// ============================================
// Dashboard Data Loading
// ============================================

async function loadDashboardData() {
    await Promise.all([
        loadNetworkStatus(),
        loadAlarms(),
        loadDevices(),
        loadConfiguration(),
        loadPerformance(),
        loadStatistics()
    ]);
    
    updateLastUpdateTime();
}

async function loadNetworkStatus() {
    const result = await apiCall('/api/nms/status');
    
    if (result && result.success) {
        const status = result.data.data;
        
        document.getElementById('networkStatus').textContent = status.status;
        document.getElementById('totalDevices').textContent = status.total_devices;
        document.getElementById('activeLinks').textContent = status.active_links;
        document.getElementById('activeFaults').textContent = status.faults;
        
        // Update uptime progress
        const uptimeProgress = document.getElementById('uptimeProgress');
        const uptimeValue = document.getElementById('uptimeValue');
        uptimeProgress.style.width = status.uptime_percentage + '%';
        uptimeValue.textContent = status.uptime_percentage + '%';
    }
}

async function loadAlarms() {
    const result = await apiCall('/api/nms/alarms');
    
    if (result && result.success) {
        const alarms = result.data.data;
        const activeAlarms = alarms.filter(a => a.status === 'active');
        
        // Update badge
        document.getElementById('alarmBadge').textContent = activeAlarms.length;
        
        // Render alarms
        renderAlarms(alarms);
    }
}

function renderAlarms(alarms) {
    const container = document.getElementById('alarmsContainer');
    
    if (alarms.length === 0) {
        container.innerHTML = '<div class="loading">No alarms to display</div>';
        return;
    }
    
    container.innerHTML = alarms.map(alarm => `
        <div class="alarm-item ${alarm.severity}">
            <div class="alarm-header">
                <span class="alarm-device">
                    <i class="fas fa-server"></i> ${alarm.device}
                </span>
                <span class="alarm-severity ${alarm.severity}">${alarm.severity}</span>
            </div>
            <div class="alarm-message">${alarm.message}</div>
            <div class="alarm-footer">
                <span><i class="far fa-clock"></i> ${formatTimestamp(alarm.timestamp)}</span>
                <div class="alarm-actions">
                    ${alarm.status === 'active' ? 
                        `<button onclick="clearAlarm(${alarm.id})">Clear</button>` : 
                        '<span style="color: var(--success-color);">✓ Cleared</span>'
                    }
                </div>
            </div>
        </div>
    `).join('');
}

async function clearAlarm(alarmId) {
    const result = await apiCall(`/api/nms/alarms/${alarmId}`, 'PUT', { status: 'cleared' });
    
    if (result && result.success) {
        showToast('Alarm cleared successfully', 'success');
        addLog('info', `Alarm ${alarmId} cleared by ${currentUser.username}`);
        loadAlarms();
    } else {
        showToast('Failed to clear alarm', 'error');
    }
}

async function loadDevices() {
    const result = await apiCall('/api/nms/devices');
    
    if (result && result.success) {
        const devices = result.data.data;
        renderDevices(devices);
    }
}

function renderDevices(devices) {
    const container = document.getElementById('devicesContainer');
    
    container.innerHTML = devices.map(device => `
        <div class="device-card">
            <div class="device-header">
                <span class="device-name">
                    <i class="fas fa-${device.type === 'Router' ? 'project-diagram' : 'network-wired'}"></i>
                    ${device.name}
                </span>
                <span class="device-status ${device.status}"></span>
            </div>
            <div class="device-info">
                <div class="device-info-item">
                    <span class="label">Type:</span>
                    <span>${device.type}</span>
                </div>
                <div class="device-info-item">
                    <span class="label">IP Address:</span>
                    <span>${device.ip}</span>
                </div>
                <div class="device-info-item">
                    <span class="label">Uptime:</span>
                    <span>${device.uptime}</span>
                </div>
            </div>
            <div class="device-metrics">
                <div class="device-metric">
                    <div class="value">${device.cpu_usage}%</div>
                    <div class="label">CPU Usage</div>
                </div>
                <div class="device-metric">
                    <div class="value">${device.memory_usage}%</div>
                    <div class="label">Memory</div>
                </div>
            </div>
        </div>
    `).join('');
}

async function loadConfiguration() {
    const result = await apiCall('/api/nms/config');
    
    if (result && result.success) {
        const config = result.data.data;
        
        document.getElementById('snmpEnabled').checked = config.snmp_enabled;
        document.getElementById('backupEnabled').checked = config.backup_enabled;
        document.getElementById('monitoringInterval').value = config.monitoring_interval;
        document.getElementById('alertThreshold').value = config.alert_threshold;
        document.getElementById('syslogServer').value = config.syslog_server;
    }
}

async function loadPerformance() {
    const result = await apiCall('/api/nms/performance');
    
    if (result && result.success) {
        const perf = result.data.data;
        
        // Update bandwidth
        const bandwidthProgress = document.getElementById('bandwidthProgress');
        const bandwidthValue = document.getElementById('bandwidthValue');
        bandwidthProgress.style.width = perf.bandwidth_utilization + '%';
        bandwidthValue.textContent = perf.bandwidth_utilization.toFixed(1) + '%';
        
        // Update other metrics
        document.getElementById('throughputValue').textContent = perf.throughput_mbps.toFixed(1) + ' Mbps';
        document.getElementById('latencyValue').textContent = perf.latency_ms.toFixed(1) + ' ms';
    }
}

async function loadStatistics() {
    const result = await apiCall('/api/nms/stats');
    
    if (result && result.success) {
        const stats = result.data.data;
        
        document.getElementById('totalRequests').textContent = stats.total_requests;
        document.getElementById('successRequests').textContent = stats.successful_requests;
        document.getElementById('failedRequests').textContent = stats.failed_requests;
        document.getElementById('unauthorizedRequests').textContent = stats.unauthorized_attempts;
    }
}

// ============================================
// Configuration Management
// ============================================

document.getElementById('saveConfigBtn').addEventListener('click', async () => {
    const config = {
        snmp_enabled: document.getElementById('snmpEnabled').checked,
        backup_enabled: document.getElementById('backupEnabled').checked,
        monitoring_interval: parseInt(document.getElementById('monitoringInterval').value),
        alert_threshold: parseInt(document.getElementById('alertThreshold').value),
        syslog_server: document.getElementById('syslogServer').value
    };
    
    const result = await apiCall('/api/nms/config', 'PUT', config);
    
    if (result && result.success) {
        showToast('Configuration saved successfully', 'success');
        addLog('info', `Configuration updated by ${currentUser.username}`);
    } else {
        showToast('Failed to save configuration', 'error');
    }
});

// ============================================
// API Tester
// ============================================

document.getElementById('sendRequestBtn').addEventListener('click', async () => {
    const method = document.getElementById('apiMethod').value;
    const endpoint = document.getElementById('apiEndpoint').value;
    const requestBody = document.getElementById('apiRequestBody').value;
    
    let body = null;
    if (method !== 'GET' && requestBody.trim()) {
        try {
            body = JSON.parse(requestBody);
        } catch (e) {
            showToast('Invalid JSON in request body', 'error');
            return;
        }
    }
    
    addLog('info', `API Request: ${method} ${endpoint}`);
    
    const result = await apiCall(endpoint, method, body);
    
    if (result) {
        const responseDiv = document.getElementById('apiResponse');
        const statusBadge = document.getElementById('responseStatus');
        
        responseDiv.textContent = JSON.stringify(result.data, null, 2);
        
        statusBadge.textContent = `${result.status} ${result.success ? 'OK' : 'ERROR'}`;
        statusBadge.className = `status-badge ${result.success ? 'success' : 'error'}`;
        
        addLog(result.success ? 'success' : 'error', `API Response: ${result.status}`);
    }
});

// Quick endpoint buttons
document.querySelectorAll('.endpoint-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.getElementById('apiMethod').value = btn.dataset.method;
        document.getElementById('apiEndpoint').value = btn.dataset.endpoint;
        document.getElementById('sendRequestBtn').click();
    });
});

// ============================================
// Tab Navigation
// ============================================

document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const tabName = btn.dataset.tab;
        
        // Update active tab button
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Update active tab pane
        document.querySelectorAll('.tab-pane').forEach(pane => pane.classList.remove('active'));
        document.getElementById(tabName).classList.add('active');
        
        addLog('info', `Switched to ${tabName} tab`);
    });
});

// ============================================
// Alarm Filtering
// ============================================

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
        const filter = btn.dataset.filter;
        
        // Update active filter
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Load filtered alarms
        let endpoint = '/api/nms/alarms';
        if (filter !== 'all') {
            endpoint += `?severity=${filter}`;
        }
        
        const result = await apiCall(endpoint);
        if (result && result.success) {
            renderAlarms(result.data.data);
        }
    });
});

// ============================================
// Logging System
// ============================================

function addLog(type, message) {
    const logsContainer = document.getElementById('logsContainer');
    const timestamp = new Date().toLocaleTimeString();
    
    const logEntry = document.createElement('div');
    logEntry.className = `log-entry ${type}`;
    logEntry.innerHTML = `
        <span class="log-time">${timestamp}</span>
        <span class="log-message">${message}</span>
    `;
    
    logsContainer.insertBefore(logEntry, logsContainer.firstChild);
    
    // Keep only last 100 logs
    while (logsContainer.children.length > 100) {
        logsContainer.removeChild(logsContainer.lastChild);
    }
}

document.getElementById('clearLogsBtn').addEventListener('click', () => {
    const logsContainer = document.getElementById('logsContainer');
    logsContainer.innerHTML = '<div class="log-entry info"><span class="log-time">' + 
        new Date().toLocaleTimeString() + '</span><span class="log-message">Logs cleared</span></div>';
});

// ============================================
// Toast Notifications
// ============================================

function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icon = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    }[type] || 'fa-info-circle';
    
    toast.innerHTML = `
        <i class="fas ${icon}"></i>
        <span>${message}</span>
    `;
    
    container.appendChild(toast);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        toast.style.animation = 'slideInRight 0.3s ease reverse';
        setTimeout(() => {
            container.removeChild(toast);
        }, 300);
    }, 4000);
}

// ============================================
// Utility Functions
// ============================================

function formatTimestamp(timestamp) {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now - date;
    
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes} min ago`;
    if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    return `${days} day${days > 1 ? 's' : ''} ago`;
}

function updateLastUpdateTime() {
    document.getElementById('lastUpdate').textContent = new Date().toLocaleTimeString();
}

// ============================================
// Keyboard Shortcuts
// ============================================

document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K: Focus API endpoint input
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        document.querySelector('.tab-btn[data-tab="api"]').click();
        setTimeout(() => {
            document.getElementById('apiEndpoint').focus();
        }, 100);
    }
});

// ============================================
// Initialize
// ============================================

console.log('🛰️ NMS Secure API Gateway Dashboard Loaded');
console.log('Version: 1.0.0');
console.log('Ready to connect to backend at:', API_BASE_URL);
