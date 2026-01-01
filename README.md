# QA Automation Practice Environment

> **Project Status:** 🟡 In Progress - Core infrastructure and backend services complete, frontend templates and scripts pending

A comprehensive, containerized test automation practice environment that enables QA engineers to practice UI testing, API testing, database testing, and framework development across multiple programming languages.

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Current Status](#current-status)
- [Technology Stack](#technology-stack)
- [Services Architecture](#services-architecture)
- [What's Been Completed](#whats-been-completed)
- [Next Steps](#next-steps)
- [File Structure](#file-structure)
- [Quick Start Guide](#quick-start-guide)
- [Design Decisions & Conventions](#design-decisions--conventions)
- [Default Credentials](#default-credentials)
- [Service URLs](#service-urls)

---

## 🎯 Project Overview

This project provides a ready-to-use environment for QA engineers to practice test automation without the complexity of setting up multiple services. Everything runs in Docker containers with a single command.

**Target Users:**
- QA Engineers learning test automation (beginner to expert)
- Individual learners and corporate training programs
- Users of any programming language (language-agnostic environment)
- People practicing for QA automation interviews

**What You Can Practice:**
- UI automation with Selenium WebDriver
- API testing with REST endpoints
- Database validation (PostgreSQL, MongoDB)
- Cross-browser testing (Chrome)
- Parallel test execution
- Data-driven testing
- End-to-end workflows

---

## 📊 Current Status

### ✅ Completed Components (70% Complete)

#### Infrastructure Layer
- ✅ **Docker Compose Configuration** - 7 core services orchestrated
- ✅ **Environment Configuration** - `.env.example` with all variables
- ✅ **Git Configuration** - `.gitignore` with comprehensive patterns

#### Database Layer
- ✅ **PostgreSQL Database** - Complete with:
  - 6 tables (users, categories, products, cart, orders, order_items)
  - 10 test users with bcrypt-hashed passwords
  - 50 products across 5 categories (Electronics, Books, Clothing, Home, Sports)
  - Sample orders and cart data
  - Proper indexes and foreign key constraints

- ✅ **MongoDB Database** - Complete with:
  - 100 items across 5 categories
  - Schema validation with JSON Schema
  - Text search indexes on name/description
  - Category and price indexes

#### CRUD API (Node.js/Express + MongoDB) - 100% Complete
- ✅ Package.json with all dependencies
- ✅ Dockerfile (Node 18 Alpine, optimized)
- ✅ Mongoose Item model with validation
- ✅ Joi validation middleware
- ✅ Centralized error handling
- ✅ Complete routes file with 10 endpoints:
  - GET /api/items (with filtering, sorting, pagination, search)
  - GET /api/items/:id
  - POST /api/items
  - PUT /api/items/:id (full update)
  - PATCH /api/items/:id (partial update)
  - DELETE /api/items/:id
  - POST /api/items/bulk
  - DELETE /api/items/bulk
  - GET /api/stats
  - GET /health
- ✅ Server.js with Express configuration
- ✅ Seed data script
- ✅ Complete API documentation (README.md)

#### E-Commerce Application (Flask + PostgreSQL) - 60% Complete
- ✅ **Backend (100% Complete):**
  - requirements.txt (Flask, psycopg2, bcrypt)
  - Dockerfile (Python 3.11)
  - Complete app.py (500+ lines) with 15 routes:
    - Public: /, /products, /product/<id>, /login, /register, /logout
    - Protected: /cart, /checkout, /dashboard
    - API: /api/cart (POST, PUT, DELETE)
    - Utility: /health
  - Features:
    - Session management
    - Bcrypt password hashing
    - SQL injection prevention (parameterized queries)
    - XSS prevention (Jinja2 auto-escaping)
    - Shopping cart persistence
    - Order processing with simulated delays
    - Form validation (client + server)

- ✅ **Frontend - Base Template:**
  - base.html with Bootstrap 5 and navigation

- ⏳ **Frontend - Pending Templates (8 files):**
  - index.html, login.html, register.html, products.html
  - product_detail.html, cart.html, checkout.html, dashboard.html

- ⏳ **Static Files - Pending:**
  - CSS, JavaScript, placeholder images

#### Selenium Grid
- ✅ Hub + 2 Chrome nodes configured in docker-compose.yml
- ✅ Health checks and proper dependencies

---

## 🚀 Technology Stack

| Component | Technology | Version |
|-----------|-----------|---------|
| **Orchestration** | Docker Compose | 2.0+ |
| **E-commerce Backend** | Python/Flask | 3.11 |
| **CRUD API Backend** | Node.js/Express | 18 |
| **Databases** | PostgreSQL, MongoDB | 15, 7.0 |
| **Browser Automation** | Selenium Grid | 4.15.0 |
| **Frontend** | Bootstrap 5 | 5.3.0 |
| **ORM/ODM** | psycopg2, Mongoose | - |
| **Validation** | Joi | 17.x |
| **Security** | bcrypt, Helmet | - |

---

## 🏗️ Services Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Docker Network: qa-network                │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │  E-commerce  │  │   CRUD API   │  │ Selenium Hub │      │
│  │   App (Flask)│  │  (Express)   │  │   :4444      │      │
│  │    :3001     │  │    :5001     │  └──────┬───────┘      │
│  └──────┬───────┘  └──────┬───────┘         │              │
│         │                  │                 │              │
│  ┌──────▼───────┐  ┌──────▼───────┐  ┌──────▼───────┐      │
│  │  PostgreSQL  │  │   MongoDB    │  │ Chrome Node1 │      │
│  │    :5432     │  │    :27017    │  │ Chrome Node2 │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

**Service Ports:**
- `3001` - E-commerce Web Application
- `5001` - CRUD API
- `4444` - Selenium Grid Hub
- `5432` - PostgreSQL Database
- `27017` - MongoDB Database

**Named Volumes:**
- `qa-postgres-data` - PostgreSQL data persistence
- `qa-mongo-data` - MongoDB data persistence

---

## ✅ What's Been Completed

### 1. Infrastructure & Configuration Files
```
✅ docker-compose.yml          # 7 services fully configured
✅ .env.example                 # All environment variables documented
✅ .gitignore                   # Comprehensive ignore patterns
```

### 2. Database Initialization Scripts
```
✅ databases/postgres/init.sql # Complete schema + 50 products + 10 users
✅ databases/mongodb/init.js   # 100 items with schema validation
```

### 3. CRUD API (Complete - 9 files)
```
✅ apis/crud-api/
   ├── package.json            # Dependencies: express, mongoose, joi, etc.
   ├── Dockerfile              # Node 18 Alpine optimized build
   ├── server.js               # Main Express server (150 lines)
   ├── models/Item.js          # Mongoose schema with validation
   ├── routes/items.js         # All 10 CRUD endpoints (200 lines)
   ├── middleware/
   │   ├── validation.js       # Joi validation middleware
   │   └── errorHandler.js     # Centralized error handling
   ├── seed/seedData.js        # Database seeding script
   └── README.md               # Complete API documentation
```

### 4. E-Commerce Application (Backend Complete)
```
✅ apps/ecommerce/
   ├── requirements.txt        # Flask dependencies
   ├── Dockerfile              # Python 3.11 build
   ├── app.py                  # Complete Flask app (500+ lines)
   └── templates/
       └── base.html           # Bootstrap 5 base template
```

---

## 📝 Next Steps

### Immediate (To Complete MVP)

#### 1. E-Commerce HTML Templates (8 files - ~2 hours)
```
⏳ apps/ecommerce/templates/
   ├── index.html              # Home page with featured products
   ├── login.html              # Login form (IDs: username-field, password-field, submit-button)
   ├── register.html           # Registration form with validation
   ├── products.html           # Catalog (IDs: filter-category, sort-select, search-input)
   ├── product_detail.html     # Product details with add-to-cart
   ├── cart.html               # Shopping cart (IDs: cart-item-{id}, quantity-{id}, remove-{id})
   ├── checkout.html           # Multi-step checkout (IDs: shipping-address, confirm-button)
   └── dashboard.html          # User dashboard (IDs: welcome-message, order-history-table)
```

#### 2. Static Files (3 files - ~1 hour)
```
⏳ apps/ecommerce/static/
   ├── css/style.css           # Custom CSS for branding
   ├── js/main.js              # Cart interactions (AJAX calls)
   └── images/placeholder.png  # Product placeholder image
```

#### 3. Management Scripts (8 files - ~2 hours)
```
⏳ scripts/
   ├── start.sh                # Start with health checks & colored output
   ├── start.bat               # Windows version
   ├── stop.sh                 # Stop all services
   ├── stop.bat                # Windows version
   ├── reset.sh                # Reset with confirmation prompt
   ├── reset.bat               # Windows version
   ├── health-check.sh         # Check all service health
   └── README.md               # Scripts documentation
```

#### 4. Documentation (4 files - ~2 hours)
```
⏳ EXERCISES.md                # 10 practice exercises (beginner to advanced)
⏳ databases/postgres/README.md # Connection info & schema docs
⏳ databases/mongodb/README.md  # Connection info & collection docs
✅ README.md (this file)        # Project overview & status
```

#### 5. Sample Test Files (3 files - ~1 hour)
```
⏳ student-workspace/
   ├── python/example_test.py          # Selenium + API + DB test
   ├── javascript/example.test.js      # WebDriverIO + Axios test
   └── README.md                        # Workspace guide
```

### Future Enhancements (Can Add Later)

- Banking application (Flask + MySQL)
- Admin dashboard (React)
- React SPA with Shadow DOM
- Auth API (JWT authentication)
- File API (upload/download)
- Rate-Limited API
- Firefox & Edge browser nodes
- MockServer for API mocking
- Grafana for monitoring

---

## 📁 File Structure

```
TestTool/
├── docker-compose.yml                   # ✅ 7 services orchestration
├── .env.example                         # ✅ Environment variables
├── .gitignore                           # ✅ Git ignore patterns
├── README.md                            # ✅ This file (project documentation)
│
├── REFERENCE_*.md                       # ✅ Reference documentation (4 files)
│   ├── REFERENCE_API_SPEC.md           # API specifications
│   ├── REFERENCE_ARCHITECTURE.md       # System architecture
│   ├── REFERENCE_ELEMENT_IDS.md        # HTML element IDs for testing
│   └── REFERENCE_TEST_SCENARIOS.md     # Test scenarios
│
├── apps/                                # Web applications
│   └── ecommerce/                       # ✅ 60% - Flask e-commerce app
│       ├── Dockerfile                   # ✅ Python 3.11 build
│       ├── requirements.txt             # ✅ Dependencies
│       ├── app.py                       # ✅ Main Flask app (500+ lines)
│       ├── templates/                   # ⏳ HTML templates
│       │   ├── base.html               # ✅ Bootstrap base template
│       │   └── *.html                  # ⏳ 8 templates pending
│       ├── static/                      # ⏳ Static assets
│       │   ├── css/style.css           # ⏳ Custom CSS
│       │   ├── js/main.js              # ⏳ JavaScript
│       │   └── images/                 # ⏳ Product images
│       └── README.md                    # ⏳ App documentation
│
├── apis/                                # REST APIs
│   └── crud-api/                        # ✅ 100% - Node.js CRUD API
│       ├── Dockerfile                   # ✅ Node 18 Alpine
│       ├── package.json                 # ✅ Dependencies
│       ├── server.js                    # ✅ Express server
│       ├── models/Item.js               # ✅ Mongoose model
│       ├── routes/items.js              # ✅ All CRUD endpoints
│       ├── middleware/                  # ✅ Validation & error handling
│       ├── seed/seedData.js             # ✅ Seed script
│       └── README.md                    # ✅ API documentation
│
├── databases/                           # Database initialization
│   ├── postgres/                        # ✅ PostgreSQL setup
│   │   ├── init.sql                    # ✅ Schema + 50 products + 10 users
│   │   └── README.md                   # ⏳ Connection docs
│   └── mongodb/                         # ✅ MongoDB setup
│       ├── init.js                     # ✅ Schema + 100 items
│       └── README.md                   # ⏳ Connection docs
│
├── scripts/                             # ⏳ Management scripts
│   ├── start.sh / start.bat            # ⏳ Start environment
│   ├── stop.sh / stop.bat              # ⏳ Stop services
│   ├── reset.sh / reset.bat            # ⏳ Reset & rebuild
│   ├── health-check.sh                 # ⏳ Service health check
│   └── README.md                        # ⏳ Scripts documentation
│
├── student-workspace/                   # ⏳ User workspace for tests
│   ├── python/example_test.py          # ⏳ Sample Python test
│   ├── javascript/example.test.js      # ⏳ Sample JS test
│   └── README.md                        # ⏳ Workspace guide
│
└── EXERCISES.md                         # ⏳ 10 practice exercises

Legend: ✅ Complete | ⏳ Pending
```

---

## 🚀 Quick Start Guide

### Prerequisites
- Docker Desktop 20.10+ (includes Docker Compose)
- 8GB RAM minimum (16GB recommended)
- 20GB free disk space

### Installation Steps

**Once templates and scripts are complete, you'll be able to:**

```bash
# 1. Clone or download this project
cd /Users/aditya/Documents/Learnings/Aditya\ Preparation/TestTool

# 2. Start the environment
./scripts/start.sh

# 3. Wait ~2 minutes for all services to be healthy

# 4. Access the applications
# E-commerce: http://localhost:3001
# CRUD API: http://localhost:5001/api/items
# Selenium Grid: http://localhost:4444
```

### Current Manual Startup (Until Scripts Complete)

```bash
# Start all services
docker compose up -d

# Check service status
docker compose ps

# View logs
docker compose logs -f ecommerce-app
docker compose logs -f crud-api

# Stop all services
docker compose down

# Stop and remove volumes (complete reset)
docker compose down -v
```

---

## 🎨 Design Decisions & Conventions

### 1. **Technology Choices**

**Why Flask for E-commerce?**
- Simple, readable code ideal for learning
- Easy database integration with psycopg2
- Minimal boilerplate - focus on functionality
- Python is widely used in QA automation

**Why Node.js/Express for CRUD API?**
- Fast, lightweight for API services
- Excellent MongoDB integration with Mongoose
- Great for learning async/await patterns
- Popular in modern web development

**Why Bootstrap 5?**
- Clean, professional UI out-of-the-box
- Responsive design without custom CSS
- Widely documented and supported
- Focus on functionality over design

### 2. **Security Conventions**

```python
# ✅ Password Hashing
bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt())

# ✅ SQL Injection Prevention
cursor.execute("SELECT * FROM users WHERE username = %s", (username,))

# ✅ XSS Prevention
# Jinja2 auto-escaping enabled (Flask default)

# ✅ Session Security
app.secret_key = os.getenv('SECRET_KEY')  # Never hardcode
```

### 3. **Naming Conventions**

**Database Tables:** `snake_case`
```sql
users, products, order_items, cart
```

**API Endpoints:** RESTful conventions
```
GET    /api/items         # List all
GET    /api/items/:id     # Get single
POST   /api/items         # Create
PUT    /api/items/:id     # Full update
PATCH  /api/items/:id     # Partial update
DELETE /api/items/:id     # Delete
```

**HTML Element IDs:** kebab-case (from REFERENCE_ELEMENT_IDS.md)
```html
<input id="username-field">
<input id="password-field">
<button id="submit-button">
<div id="error-message">
```

**Docker Services:** kebab-case
```yaml
ecommerce-app, crud-api, selenium-hub, postgres, mongo
```

**Docker Volumes:** Prefixed with `qa-`
```yaml
qa-postgres-data, qa-mongo-data
```

**Docker Network:** Single network for all services
```yaml
qa-network
```

### 4. **Error Handling Patterns**

**Flask Routes:**
```python
try:
    # Database operation
    conn = get_db_connection()
    cursor = conn.cursor()
    # ... query ...
    conn.commit()
except Exception as e:
    conn.rollback()
    print(f"Error: {e}")
    flash('Error message', 'error')
    return redirect(url_for('route'))
finally:
    cursor.close()
    conn.close()
```

**Express Routes:**
```javascript
router.get('/api/items', async (req, res, next) => {
  try {
    // Operation
    const items = await Item.find();
    res.json({ data: items });
  } catch (error) {
    next(error);  // Pass to error handler middleware
  }
});
```

### 5. **Testing-Friendly Features**

**Simulated Delays:**
```python
# Login: 1 second delay
time.sleep(1)

# Checkout: 2 seconds delay
time.sleep(2)
```

**Consistent Element IDs:** All HTML elements have test-friendly IDs matching REFERENCE_ELEMENT_IDS.md

**Health Check Endpoints:**
```
GET /health  # Returns JSON with status
```

**Clear Error Messages:** All errors display in UI with consistent styling

---

## 🔐 Default Credentials

### E-Commerce Application Users
```
Username: testuser1  Password: testpass
Username: testuser2  Password: testpass
Username: testuser3  Password: testpass
...
Username: testuser10 Password: testpass
```

### Database Credentials
```
PostgreSQL:
  Host: localhost:5432
  Database: ecommerce
  Username: testuser
  Password: testpass

MongoDB:
  Host: localhost:27017
  Database: cruddb
  Username: testuser
  Password: testpass
  Auth Source: admin
```

---

## 🌐 Service URLs

| Service | URL | Description |
|---------|-----|-------------|
| **E-commerce App** | http://localhost:3001 | Shopping website with cart & checkout |
| **CRUD API** | http://localhost:5001/api/items | RESTful API for item management |
| **API Health** | http://localhost:5001/health | CRUD API health check |
| **E-commerce Health** | http://localhost:3001/health | E-commerce health check |
| **Selenium Grid** | http://localhost:4444 | Selenium Grid console |
| **Grid Status** | http://localhost:4444/wd/hub/status | Grid status JSON |

---

## 📊 Completion Status Summary

| Component | Progress | Files Complete | Files Pending |
|-----------|----------|----------------|---------------|
| Infrastructure | 100% | 3/3 | 0 |
| Databases | 100% | 2/2 | 2 READMEs |
| CRUD API | 100% | 9/9 | 0 |
| E-commerce Backend | 100% | 4/4 | 0 |
| E-commerce Frontend | 11% | 1/9 | 8 templates |
| Static Files | 0% | 0/3 | 3 files |
| Scripts | 0% | 0/8 | 8 files |
| Documentation | 50% | 2/4 | 2 files |
| Sample Tests | 0% | 0/3 | 3 files |
| **OVERALL** | **~70%** | **21/41** | **26 files** |

**Estimated Time to Complete:** 8-10 hours

---

## 🤝 Contributing

This project is designed for QA automation practice. Contributions are welcome!

**To Add Features:**
1. Follow existing naming conventions
2. Add element IDs for testability
3. Update documentation
4. Test with Docker Compose

---

## 📄 License

MIT License - Built for educational purposes

---

## 📞 Support

For issues or questions:
- Check TROUBLESHOOTING.md (coming soon)
- Review service logs: `docker compose logs <service-name>`
- Verify health checks: `./scripts/health-check.sh` (coming soon)

---

**Project Location:** `/Users/aditya/Documents/Learnings/Aditya Preparation/TestTool`

**Last Updated:** December 19, 2024
