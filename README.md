# Grilli Restaurant - Domain Project

## Spring Boot + Angular Restaurant Management System

A comprehensive restaurant management system built with **Spring Boot** (Backend) and **Angular** (Frontend) as per domain project requirements.

### 🏗️ **Project Architecture**

```
grilli-restaurant-domain/
├── backend/                 # Spring Boot Backend
│   ├── src/main/java/      # Java source code
│   ├── src/main/resources/ # Configuration files
│   └── pom.xml            # Maven configuration
├── frontend/               # Angular Frontend
│   ├── src/app/           # Angular application
│   ├── src/assets/        # Static assets
│   └── package.json       # NPM configuration
├── database/              # Database scripts
└── docs/                  # Documentation
```

### 🚀 **Technology Stack**

#### **Backend (Spring Boot)**
- **Framework**: Spring Boot 3.2.0
- **Language**: Java 17+
- **Security**: Spring Security + JWT
- **Database**: MySQL 8.0
- **ORM**: Spring Data JPA
- **Build Tool**: Maven

#### **Frontend (Angular)**
- **Framework**: Angular 17
- **Language**: TypeScript
- **Styling**: CSS3 + Bootstrap
- **HTTP Client**: Angular HttpClient
- **Build Tool**: Angular CLI

### 📋 **Features**

- **User Management**: Registration, Login, Role-based Access
- **Menu Management**: Categories, Items, Pricing
- **Order Management**: Order Creation, Status Tracking
- **Reservation System**: Table Booking, Time Management
- **Feedback System**: Customer Reviews, Rating System
- **Admin Panel**: Complete Restaurant Management

### 🛠️ **Quick Start**

#### **Prerequisites**
- Java 17+, Node.js 18+, MySQL 8.0, Maven 3.6+

#### **Easiest Way - Automated Setup with Test Data (Recommended)**
```powershell
# Run this script to automatically start everything and create test data
.\start-with-test-data.ps1

# OR use batch file
.\create-test-data.bat
```

This will:
- ✅ Check if backend is running
- ✅ Create test orders and reservations
- ✅ Verify all data is created
- ✅ Open admin panel in browser automatically

#### **Manual Backend Setup**
```bash
cd backend
mvn clean install
mvn spring-boot:run
```

#### **Manual Frontend Setup**
```bash
cd frontend
npm install
ng serve
```

#### **Test Admin Panel**
```bash
# Test if admin endpoints are working
.\test-admin-endpoints.ps1

# OR use batch file
.\test-admin-panel.bat
```

#### **Using Startup Scripts (Windows)**
```bash
# Start both backend and frontend
start-dev.bat

# Start only backend
start-backend.bat

# Start only frontend
start-frontend.bat
```

### 📊 **Admin Panel**

The admin panel allows complete management of the restaurant system:

**Access Admin Panel:**
- Orders Management: `http://localhost:4200/admin/orders`
- Reservations Management: `http://localhost:4200/admin/reservations`
- Menu Management: `http://localhost:4200/admin/menu`
- User Management: `http://localhost:4200/admin/users`

**Admin Features:**
- ✅ View all orders and reservations in real-time
- ✅ Update order status (PENDING → PREPARING → COMPLETED)
- ✅ Confirm/cancel reservations
- ✅ Manage menu items (add, edit, delete)
- ✅ User management and permissions
- ✅ Filter and search functionality
- ✅ Detailed view for each record

**Testing Admin Panel:**
If you don't see data in admin panel, run:
```bash
.\create-test-data.bat
```
This creates sample orders and reservations for testing.

### 📊 **API Endpoints**

**Public Endpoints:**
- `POST /api/auth/register` - User Registration
- `POST /api/auth/login` - User Login
- `GET /api/menu` - Get Menu Items
- `POST /api/orders` - Create Order
- `POST /api/reservations` - Create Reservation

**Admin Endpoints:**
- `GET /api/admin/orders` - Get All Orders
- `PUT /api/admin/orders/{id}/status` - Update Order Status
- `GET /api/admin/reservations` - Get All Reservations
- `PUT /api/admin/reservations/{id}/status` - Update Reservation Status
- `GET /api/admin/menu` - Manage Menu Items
- `GET /api/admin/users` - Manage Users

### 👥 **User Roles**

- **ADMIN**: Full system access
- **CUSTOMER**: Order and reservation management
- **STAFF**: Order processing and customer service

### 🎯 **Domain Project Compliance**

✅ **Spring Boot Advanced Java**
✅ **Angular Frontend Framework**
✅ **RESTful API Architecture**
✅ **JWT Authentication**
✅ **Database Integration**
✅ **Role-based Security**

### 📚 **Documentation**

- [Setup Guide](docs/SETUP_GUIDE.md) - Detailed setup instructions
- [API Documentation](docs/API_DOCUMENTATION.md) - Complete API reference

### 🚀 **Development**

```bash
# Install all dependencies
npm run install-all

# Start development servers
npm start

# Build for production
npm run build

# Run tests
npm test
```

---

**Author**: Abushahma736  
**Version**: 1.0.0  
**Domain**: Software Engineering  
**Repository**: [GitHub](https://github.com/Abushahma736/grilli-restaurant)
