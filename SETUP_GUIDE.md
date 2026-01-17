# Employee Management System - Quick Start Guide

## System Requirements

- **Java:** Version 17 or higher
- **Node.js:** Version 16 or higher
- **Maven:** Version 3.6 or higher
- **npm:** Bundled with Node.js
- **Git:** For version control (optional)

## Quick Start

### Step 1: Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend/backend
   ```

2. **Build the project:**
   ```bash
   mvn clean install
   ```

3. **Run the application:**
   ```bash
   mvn spring-boot:run
   ```

   Backend will start on: `http://localhost:8080`

   The H2 database console can be accessed at: `http://localhost:8080/h2-console`

### Step 2: Frontend Setup

1. **Open a new terminal and navigate to frontend:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

   Frontend will start on: `http://localhost:3000`

## Initial Data Setup

### Create Admin User

You can create the first admin user through the registration API:

**Using curl:**
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "email": "admin@ems.com",
    "password": "Admin@123",
    "firstName": "Admin",
    "lastName": "User",
    "phoneNumber": "9999999999"
  }'
```

Then login with:
- Username: `admin`
- Password: `Admin@123`

### Create Sample Data

Once logged in as admin, you can:

1. **Create Departments:**
   - Go to Sidebar → Look for Department Management (add this route)
   - Add departments like HR, IT, Finance, Operations

2. **Create Designations:**
   - Create roles like Manager, Developer, Analyst, etc.

3. **Add Employees:**
   - Go to Employees section
   - Add new employees with their details
   - Assign them to departments and designations

## Project Structure Details

### Backend Structure
```
backend/
├── src/main/java/com/ems/backend/
│   ├── BackendApplication.java          # Main Spring Boot Application
│   ├── controller/                      # REST API Endpoints
│   │   ├── AuthController.java
│   │   ├── EmployeeController.java
│   │   ├── DepartmentController.java
│   │   ├── DesignationController.java
│   │   ├── AttendanceController.java
│   │   ├── LeaveController.java
│   │   ├── PayrollController.java
│   │   ├── PerformanceController.java
│   │   ├── ProjectController.java
│   │   ├── NotificationController.java
│   │   └── DashboardController.java
│   ├── entity/                          # JPA Entities
│   │   ├── User.java
│   │   ├── Employee.java
│   │   ├── Department.java
│   │   ├── Designation.java
│   │   ├── Attendance.java
│   │   ├── LeaveRequest.java
│   │   ├── Payslip.java
│   │   ├── PerformanceReview.java
│   │   ├── Project.java
│   │   ├── Task.java
│   │   └── Notification.java
│   ├── service/                         # Business Logic
│   │   ├── AuthService.java
│   │   ├── EmployeeService.java
│   │   ├── DepartmentService.java
│   │   ├── DesignationService.java
│   │   ├── AttendanceService.java
│   │   ├── LeaveService.java
│   │   ├── PayrollService.java
│   │   ├── PerformanceService.java
│   │   ├── ProjectService.java
│   │   └── NotificationService.java
│   ├── repository/                      # Data Access Layer
│   │   ├── UserRepository.java
│   │   ├── EmployeeRepository.java
│   │   ├── DepartmentRepository.java
│   │   ├── DesignationRepository.java
│   │   ├── AttendanceRepository.java
│   │   ├── LeaveRequestRepository.java
│   │   ├── PayslipRepository.java
│   │   ├── PerformanceReviewRepository.java
│   │   ├── ProjectRepository.java
│   │   ├── TaskRepository.java
│   │   └── NotificationRepository.java
│   ├── security/                        # JWT Security
│   │   ├── JwtTokenProvider.java
│   │   ├── JwtAuthenticationFilter.java
│   │   └── JwtAuthentication.java
│   ├── config/                          # Configuration
│   │   └── SecurityConfig.java
│   └── dto/                             # Data Transfer Objects
│       ├── LoginRequest.java
│       ├── LoginResponse.java
│       ├── RegisterRequest.java
│       ├── EmployeeDTO.java
│       └── DepartmentDTO.java
├── src/main/resources/
│   └── application.properties            # Application Configuration
└── pom.xml                              # Maven Configuration
```

### Frontend Structure
```
frontend/
├── src/
│   ├── App.js                           # Main App Component
│   ├── index.js                         # Entry Point
│   ├── components/                      # React Components
│   │   ├── Login.js
│   │   ├── Dashboard.js
│   │   ├── EmployeeManagement.js
│   │   ├── DepartmentManagement.js
│   │   ├── AttendanceManagement.js
│   │   ├── LeaveManagement.js
│   │   ├── PayrollManagement.js
│   │   ├── PerformanceManagement.js
│   │   ├── TaskManagement.js
│   │   └── Notifications.js
│   ├── services/                        # API Service
│   │   └── api.js                       # Axios API Configuration
│   └── styles/                          # CSS Styles
│       ├── App.css
│       ├── Auth.css
│       ├── EmployeeManagement.css
│       ├── Attendance.css
│       ├── LeaveManagement.css
│       ├── Payroll.css
│       ├── TaskManagement.css
│       ├── Dashboard.css
│       └── Notifications.css
└── package.json                         # npm Dependencies
```

## Configuration Files

### Backend - application.properties
Located at: `backend/backend/src/main/resources/application.properties`

### Frontend - package.json
Located at: `frontend/package.json`

## Troubleshooting

### Port Already in Use

**If port 8080 is already in use:**
```bash
# Change in application.properties
server.port=8081
```

**If port 3000 is already in use:**
```bash
# Add to frontend/.env
PORT=3001
```

### Database Connection Issues

The application uses H2 in-memory database by default. To switch to MySQL:

1. Update `pom.xml` - add MySQL driver
2. Update `application.properties`:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/emsdb
   spring.datasource.username=root
   spring.datasource.password=your_password
   spring.jpa.database-platform=org.hibernate.dialect.MySQL8Dialect
   spring.jpa.hibernate.ddl-auto=create-drop
   ```
3. Create the database:
   ```sql
   CREATE DATABASE emsdb;
   ```

### CORS Issues

If you encounter CORS issues, ensure both servers are running and the proxy configuration in `package.json` is set correctly.

## Testing the APIs

### Using Postman

1. Register a user:
   ```
   POST http://localhost:8080/api/auth/register
   Body: {
     "username": "testuser",
     "email": "test@ems.com",
     "password": "Test@123",
     "firstName": "Test",
     "lastName": "User"
   }
   ```

2. Login:
   ```
   POST http://localhost:8080/api/auth/login
   Body: {
     "username": "testuser",
     "password": "Test@123"
   }
   ```

3. Use the returned token in Authorization header:
   ```
   Authorization: Bearer <token>
   ```

## Common Features

### Login
- Username/Email based authentication
- JWT token generation
- Role-based access control

### Employee Management
- CRUD operations
- Search and filter
- Department and designation assignment

### Attendance
- Check-in/Check-out functionality
- Attendance history tracking
- Date range filtering

### Leave Management
- Leave application
- Leave approval workflow
- Status tracking (PENDING, APPROVED, REJECTED)

### Payroll
- Payslip generation
- Salary calculation
- Monthly payroll reports

### Tasks
- Task assignment
- Progress tracking
- Priority and status management

### Notifications
- Real-time notifications
- Read/Unread status
- Notification filtering

## Next Steps

1. Add more test data
2. Test all CRUD operations
3. Implement email notifications
4. Add PDF/Excel export functionality
5. Deploy to production environment

## Support & Documentation

- For API documentation, refer to the main README.md
- For component documentation, check component comments
- For troubleshooting, check console logs in both terminal and browser

---

**Happy coding! 🎉**
