# 🌐 NMS Secure API Gateway

<div align="center">

![Network Management](https://img.shields.io/badge/Network-Management-blue?style=for-the-badge)
![RESTful API](https://img.shields.io/badge/API-RESTful-green?style=for-the-badge)
![Security](https://img.shields.io/badge/Security-JWT-red?style=for-the-badge)
![Python](https://img.shields.io/badge/Python-3.8+-yellow?style=for-the-badge&logo=python)
![Flask](https://img.shields.io/badge/Flask-3.0-black?style=for-the-badge&logo=flask)

**A professional-grade Secure API Gateway for Network Management System (NMS) Northbound Interfaces**

[Features](#-features) • [Quick Start](#-quick-start) • [Documentation](#-documentation) • [API Reference](#-api-endpoints) • [Contributing](#-contributing)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Architecture](#-architecture)
- [Technology Stack](#-technology-stack)
- [Installation](#-installation)
- [Quick Start](#-quick-start)
- [API Endpoints](#-api-endpoints)
- [Authentication](#-authentication)
- [FCAPS Framework](#-fcaps-framework)
- [Dashboard](#-dashboard)
- [Testing](#-testing)
- [Project Structure](#-project-structure)
- [Documentation](#-documentation)
- [Contributing](#-contributing)
- [License](#-license)
- [Contact](#-contact)

---

## 🎯 Overview

The **NMS Secure API Gateway** is a comprehensive RESTful API gateway designed for Network Management Systems. It provides secure northbound interfaces following **RESTCONF** principles and implements the complete **FCAPS** (Fault, Configuration, Accounting, Performance, Security) framework.

This project serves as a centralized gateway that:
- 🔐 Secures all network management operations with JWT authentication
- 🎭 Implements role-based access control (RBAC)
- 📊 Provides real-time network monitoring and management
- 🔧 Enables configuration management across network devices
- 📈 Tracks performance metrics and generates reports
- 🚨 Manages alarms and fault notifications
- 📝 Maintains comprehensive audit logs

> **Perfect for**: Network administrators, telecom operators, enterprise IT teams, and students learning network management systems.

---

## ✨ Features

### 🔒 Security & Authentication
- **JWT Token-based Authentication** - Secure token generation with 24-hour expiration
- **Role-Based Access Control (RBAC)** - Three user roles: Admin, Operator, Viewer
- **Permission-based API Access** - Fine-grained control over operations
- **Comprehensive Audit Logging** - Track all user actions and system events
- **CORS Support** - Secure cross-origin resource sharing

### 🌐 Network Management (FCAPS)
- **Fault Management** - Real-time alarm monitoring and management
- **Configuration Management** - Device configuration and backup
- **Accounting Management** - Usage tracking and billing data
- **Performance Management** - Metrics collection and analysis
- **Security Management** - Access control and security policies

### 🎨 Modern Web Interface
- **Stunning Animated Login Page** - Professional, interactive UI with glassmorphism effects
- **Responsive Dashboard** - Real-time data visualization across 6 functional tabs
- **Interactive API Tester** - Built-in tool to test API endpoints directly
- **Toast Notifications** - Real-time feedback for all operations
- **Dark Theme** - Eye-friendly modern design

### 🔌 RESTful API
- **RESTCONF-compliant** - Industry-standard API design
- **JSON Data Format** - YANG-derived structured data
- **8+ Comprehensive Endpoints** - Complete FCAPS coverage
- **Postman Collection** - Ready-to-use API testing collection
- **Detailed Error Responses** - Clear error messages and status codes

---

## 🏗️ Architecture

```
┌─────────────────┐
│  External Apps  │  (Monitoring Tools, OSS/BSS, Mobile Apps)
└────────┬────────┘
         │ HTTPS/REST
         ▼
┌─────────────────────────────────────────────┐
│         NMS Secure API Gateway              │
│  ┌──────────────────────────────────────┐   │
│  │  Authentication & Authorization      │   │
│  │  (JWT Tokens, RBAC)                  │   │
│  └──────────────────────────────────────┘   │
│  ┌──────────────────────────────────────┐   │
│  │  RESTful API Layer (RESTCONF)        │   │
│  │  - Fault APIs                        │   │
│  │  - Config APIs                       │   │
│  │  - Performance APIs                  │   │
│  │  - Accounting APIs                   │   │
│  │  - Security APIs                     │   │
│  └──────────────────────────────────────┘   │
│  ┌──────────────────────────────────────┐   │
│  │  Audit & Logging Layer               │   │
│  └──────────────────────────────────────┘   │
└────────┬────────────────────────────────────┘
         │
         ▼
┌─────────────────────────────────────────────┐
│     Network Management System (NMS)         │
│  (Network Elements, Databases, Controllers) │
└─────────────────────────────────────────────┘
```

---

## 🛠️ Technology Stack

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| **Python** | 3.8+ | Core programming language |
| **Flask** | 3.0.0 | Web framework |
| **PyJWT** | 2.8.0 | JWT token generation & validation |
| **Flask-CORS** | 4.0.0 | Cross-origin resource sharing |

### Frontend
| Technology | Purpose |
|------------|---------|
| **HTML5** | Structure & semantics |
| **CSS3** | Styling & animations |
| **JavaScript (ES6+)** | Client-side logic & API interaction |
| **Font Awesome** | Icons |

### Development Tools
- **Git** - Version control
- **Postman** - API testing
- **VS Code** - Recommended IDE

---

## 📦 Installation

### Prerequisites
- Python 3.8 or higher
- pip (Python package manager)
- Git
- Modern web browser (Chrome, Firefox, Edge)

### Step 1: Clone the Repository
```bash
git clone https://github.com/satheeshve/NMS-secure-api-gateway
cd nms-secure-api-gateway
```

### Step 2: Set Up Virtual Environment (Recommended)
```bash
# Windows
python -m venv venv
venv\Scripts\activate

# Linux/Mac
python3 -m venv venv
source venv/bin/activate
```

### Step 3: Install Dependencies
```bash
pip install -r requirements.txt
```

### Step 4: Verify Installation
```bash
python --version  # Should be 3.8+
pip list         # Verify Flask, PyJWT, Flask-CORS are installed
```

---

## 🚀 Quick Start

### Step 1: Start the Backend Server

**Windows:**
```bash
cd backend
python app.py
```

**Linux/Mac:**
```bash
cd backend
python3 app.py
```

Server runs on `http://localhost:5000`

### Step 2: Open the Dashboard

**Option A: Direct File Access**
- Open `frontend/index.html` in your web browser
- Double-click the file or right-click → Open With → Browser

**Option B: Via URL** (if serving through Flask)
- Navigate to `http://localhost:5000` in your browser

### Step 3: Login

Use these **demo credentials**:
- **Admin:** `admin` / `admin123` (Full access)
- **Operator:** `operator` / `oper123` (Limited access)
- **Viewer:** `viewer` / `view123` (Read-only)

---

## 🔌 API Endpoints

### Authentication
```http
POST /api/login
```
Generate JWT token for authentication.

**Request Body:**
```json
{
  "username": "admin",
  "password": "admin123"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "username": "admin",
    "role": "admin"
  }
}
```

---

### Fault Management

#### Get All Alarms
```http
GET /api/fcaps/fault/alarms
Authorization: Bearer <token>
```

#### Get Alarm by ID
```http
GET /api/fcaps/fault/alarms/{alarm_id}
Authorization: Bearer <token>
```

#### Acknowledge Alarm
```http
POST /api/fcaps/fault/alarms/{alarm_id}/acknowledge
Authorization: Bearer <token>
```

**Required Role:** Operator or Admin

---

### Configuration Management

#### Get Device Configurations
```http
GET /api/fcaps/config/devices
Authorization: Bearer <token>
```

#### Update Device Configuration
```http
PUT /api/fcaps/config/devices/{device_id}
Authorization: Bearer <token>

Content-Type: application/json
{
  "interface": "GigabitEthernet0/1",
  "ip_address": "192.168.1.100",
  "subnet_mask": "255.255.255.0"
}
```

**Required Role:** Admin

---

### Performance Management

#### Get Performance Metrics
```http
GET /api/fcaps/performance/metrics
Authorization: Bearer <token>
```

#### Get Device-Specific Metrics
```http
GET /api/fcaps/performance/metrics/{device_id}
Authorization: Bearer <token>
```

---

### Accounting Management

#### Get Usage Data
```http
GET /api/fcaps/accounting/usage
Authorization: Bearer <token>
```

#### Get Billing Information
```http
GET /api/fcaps/accounting/billing/{user_id}
Authorization: Bearer <token>
```

**Required Role:** Admin

---

### Security Management

#### Get Security Policies
```http
GET /api/fcaps/security/policies
Authorization: Bearer <token>
```

#### Update Security Policy
```http
PUT /api/fcaps/security/policies/{policy_id}
Authorization: Bearer <token>
```

**Required Role:** Admin

---

## 🔐 Authentication

### How It Works

1. **Login Request** - User submits credentials
2. **Token Generation** - Server validates and creates JWT token
3. **Token Storage** - Frontend stores token in `localStorage`
4. **API Requests** - Token sent in `Authorization` header
5. **Token Validation** - Server verifies token on each request
6. **Role Check** - Permission verified based on user role

### Token Format
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Token Expiration
- **Duration:** 24 hours
- **Renewal:** Re-login required after expiration

### User Roles & Permissions

| Role | Permissions |
|------|------------|
| **Admin** | Full access - All CRUD operations |
| **Operator** | Read + Acknowledge alarms + Device operations |
| **Viewer** | Read-only access to all data |

---

## 📊 FCAPS Framework

### 1️⃣ Fault Management
- **Purpose:** Detect, isolate, and resolve network faults
- **Features:**
  - Real-time alarm monitoring
  - Alarm severity levels (Critical, Major, Minor, Warning)
  - Alarm acknowledgment workflow
  - Fault history tracking

### 2️⃣ Configuration Management
- **Purpose:** Maintain network device configurations
- **Features:**
  - Device inventory management
  - Configuration backup and restore
  - Bulk configuration updates
  - Configuration version control

### 3️⃣ Accounting Management
- **Purpose:** Track resource usage and billing
- **Features:**
  - User activity tracking
  - Resource consumption monitoring
  - Billing data generation
  - Usage reports

### 4️⃣ Performance Management
- **Purpose:** Monitor and optimize network performance
- **Features:**
  - Real-time metrics collection
  - CPU, memory, bandwidth monitoring
  - Performance threshold alerts
  - Historical data analysis

### 5️⃣ Security Management
- **Purpose:** Protect network infrastructure
- **Features:**
  - Access control policies
  - Security event logging
  - User authentication
  - Authorization management

---

## 🎨 Dashboard

### Features

#### 📊 Overview Tab
- Active alarms count
- Connected devices summary
- System health status
- Quick statistics

#### 🚨 Alarms Tab
- Real-time alarm list
- Severity-based filtering
- Alarm acknowledgment
- Alarm details view

#### 💻 Devices Tab
- Device inventory
- Device status monitoring
- Configuration access
- Device metrics

#### ⚙️ Configuration Tab
- Device configuration management
- Backup/restore operations
- Bulk configuration updates

#### 🔧 API Tester Tab
- Interactive API testing
- Request builder
- Response viewer
- Token auto-inclusion

#### 📝 Logs Tab
- System audit logs
- User activity tracking
- Timestamp-based filtering
- Export capabilities

---

## 🧪 Testing

### Using Postman

1. **Import Collection**
   ```
   File: docs/NMS_API_Gateway.postman_collection.json
   ```

2. **Set Environment Variables**
   - `baseUrl`: `http://localhost:5000`
   - `token`: (Auto-set after login)

3. **Test Workflow**
   - Run "Login" request first
   - Token auto-saves to environment
   - Test other endpoints

### Using Built-in API Tester

1. Login to dashboard
2. Navigate to "API Tester" tab
3. Select endpoint and method
4. Add request body (if needed)
5. Click "Send Request"
6. View formatted response

### Manual Testing

```bash
# Login
curl -X POST http://localhost:5000/api/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'

# Get Alarms (use token from login response)
curl -X GET http://localhost:5000/api/fcaps/fault/alarms \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## 📁 Project Structure

```
nms-secure-api-gateway/
│
├── 📂 backend/                    # Backend Flask application
│   ├── app.py                     # Main Flask application
│   └── requirements.txt           # Python dependencies
│
├── 📂 frontend/                   # Frontend web application
│   ├── index.html                 # Main dashboard HTML
│   ├── 📂 css/
│   │   └── style.css             # Comprehensive styles & animations
│   └── 📂 js/
│       └── app.js                # Dashboard logic & API calls
│
├── 📂 docs/                       # Documentation & resources
│   ├── NMS_API_Gateway.postman_collection.json
│   └── NON_TECHNICAL_GUIDE.md    # Simplified explanation for non-tech users
│
├── 📂 logs/                       # Application logs (auto-generated)
│   ├── app.log
│   └── app.log.1
│
├── 📂 .github/                    # GitHub-specific files
│   └── workflows/                # CI/CD workflows (if needed)
│
├── 📄 README.md                   # This file
├── 📄 LICENSE                     # Project license
├── 📄 .gitignore                 # Git ignore rules
├── 📄 requirements.txt           # Python dependencies
├── 📄 start_server.bat           # Quick start script (Windows)
└── 📄 open_dashboard.bat         # Dashboard launcher (Windows)
```

---

## 📚 Documentation

| Document | Description |
|----------|-------------|
| **README.md** | Main project documentation (this file) |
| **NON_TECHNICAL_GUIDE.md** | Simplified guide for non-technical readers |
| **API_REFERENCE.md** | Detailed API endpoint documentation |
| **ARCHITECTURE.md** | System architecture and design decisions |
| **Postman Collection** | Import into Postman for API testing |

---

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

### Reporting Bugs
1. Check existing issues
2. Create new issue with:
   - Clear title
   - Steps to reproduce
   - Expected vs actual behavior
   - Environment details

### Suggesting Features
1. Open an issue with `[Feature Request]` tag
2. Describe the feature and use case
3. Discuss implementation approach

### Pull Requests
1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

### Code Style
- Follow PEP 8 for Python code
- Use meaningful variable names
- Add comments for complex logic
- Update documentation for API changes

---

## 📜 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

### MIT License Summary
✅ Commercial use  
✅ Modification  
✅ Distribution  
✅ Private use  
❌ Liability  
❌ Warranty  

---

## 📞 Contact

**Project Maintainer:** [Satheesh V E]

- 📧 Email: satheeshve24@gmail.com
- 🐙 GitHub: [@satheeshve](https://github.com/satheeshve)
- 💼 LinkedIn: [Satheesh V E](https://www.linkedin.com/in/satheesh-v-e-4aba49316/)

---

## 🙏 Acknowledgments

- **Flask Framework** - For the excellent web framework
- **Font Awesome** - For beautiful icons
- **IETF RESTCONF** - For API design principles
- **TMN FCAPS** - For network management framework
- **My Course Instructor** - For guidance and support

---

## 📈 Project Status

![Status](https://img.shields.io/badge/Status-Active-success?style=for-the-badge)
![Version](https://img.shields.io/badge/Version-1.0.0-blue?style=for-the-badge)
![Build](https://img.shields.io/badge/Build-Passing-brightgreen?style=for-the-badge)

**Latest Release:** v1.0.0  
**Last Updated:** November 2025  
**Development Status:** Production Ready

---

## 🎓 Educational Use

This project is perfect for:
- 📚 Learning RESTful API development
- 🔐 Understanding JWT authentication
- 🌐 Network management concepts
- 🎨 Modern web UI design
- 🏗️ API gateway architecture

---

<div align="center">

**⭐ Star this repository if you find it helpful!**

Made with ❤️ for the Network Management Community

[Back to Top](#-nms-secure-api-gateway)

</div>
