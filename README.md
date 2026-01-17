# Employee Management System (EMS)

A comprehensive Employee Management System built with Java Spring Boot backend and React frontend.

## Features

### 1. User Authentication & Authorization
- User login and logout
- Role-based access (Admin, HR, Employee)
- JWT-based authentication
- Password encryption and validation

### 2. Employee Management
- Add new employee details
- View employee list
- Update employee information
- Delete employee records
- Search employees by name, ID, department

### 3. Department Management
- Create and manage departments
- Assign employees to departments
- Update department details
- View department-wise employees

### 4. Role & Designation Module
- Manage job roles and designations
- Assign roles to employees
- Update designation details

### 5. Attendance Management
- Daily attendance tracking
- Check-in and check-out functionality
- View attendance history
- Generate attendance reports

### 6. Leave Management
- Apply for leave
- Approve or reject leave requests
- Track leave balance
- Leave history report

### 7. Payroll Management
- Salary structure management
- Calculate monthly salary
- Generate payslips
- Manage bonuses and deductions

### 8. Performance Management
- Employee performance reviews
- Ratings and feedback
- Performance reports

### 9. Project & Task Management
- Assign tasks to employees
- Track task progress
- Project-wise employee mapping

### 10. Notification Module
- Email or in-app notifications
- Alerts for leave approval, payroll, announcements

### 11. Reports & Analytics Module
- Employee reports
- Attendance and leave reports
- Payroll summary
- Export reports (PDF/Excel)

### 12. Admin Dashboard
- Overview of employees, departments, attendance
- Graphs and statistics
- System configuration

## Tech Stack

### Backend
- **Framework:** Spring Boot 4.0.1
- **Language:** Java 17
- **Database:** H2 (Development) / MySQL (Production)
- **Authentication:** JWT (JSON Web Tokens)
- **ORM:** Hibernate JPA
- **Build Tool:** Maven

### Frontend
- **Framework:** React 19.2.3
- **Routing:** React Router v6
- **HTTP Client:** Axios
- **Styling:** CSS3

## Project Structure

```
EMS/
├── backend/
│   ├── src/main/java/com/ems/backend/
│   │   ├── entity/          # JPA Entities
│   │   ├── repository/      # Spring Data JPA Repositories
│   │   ├── service/         # Business Logic Services
│   │   ├── controller/      # REST Controllers
│   │   ├── security/        # JWT and Security Configuration
│   │   ├── config/          # Application Configuration
│   │   └── dto/             # Data Transfer Objects
│   └── pom.xml
└── frontend/
    ├── src/
    │   ├── components/      # React Components
    │   ├── services/        # API Service Layer
    │   ├── styles/          # CSS Styles
    │   └── App.js           # Main App Component
    └── package.json
```

## Setup Instructions

### Backend Setup

1. **Prerequisites:**
   - Java 17 or higher
   - Maven 3.6+
   - MySQL (optional, H2 used by default)

2. **Configuration:**
   - Update `application.properties` if using MySQL:
     ```properties
     spring.datasource.url=jdbc:mysql://localhost:3306/emsdb
     spring.datasource.username=root
     spring.datasource.password=your_password
     spring.jpa.database-platform=org.hibernate.dialect.MySQL8Dialect
     ```

3. **Build and Run:**
   ```bash
   cd backend/backend
   mvn clean install
   mvn spring-boot:run
   ```
   The backend will run on `http://localhost:8080`

### Frontend Setup

1. **Prerequisites:**
   - Node.js 16+ and npm

2. **Install Dependencies:**
   ```bash
   cd frontend
   npm install
   ```

3. **Run Development Server:**
   ```bash
   npm start
   ```
   The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/logout` - User logout
- `GET /api/auth/validate-token` - Validate JWT token

### Employees
- `GET /api/employees` - Get all employees
- `POST /api/employees` - Add new employee
- `GET /api/employees/{id}` - Get employee by ID
- `PUT /api/employees/{id}` - Update employee
- `DELETE /api/employees/{id}` - Delete employee
- `GET /api/employees/search?name=xyz` - Search employees
- `GET /api/employees/department/{deptId}` - Get employees by department

### Departments
- `GET /api/departments` - Get all departments
- `POST /api/departments` - Create department
- `GET /api/departments/{id}` - Get department by ID
- `PUT /api/departments/{id}` - Update department
- `DELETE /api/departments/{id}` - Delete department

### Designations
- `GET /api/designations` - Get all designations
- `POST /api/designations` - Create designation
- `GET /api/designations/{id}` - Get designation by ID
- `PUT /api/designations/{id}` - Update designation
- `DELETE /api/designations/{id}` - Delete designation

### Attendance
- `POST /api/attendance/check-in/{employeeId}` - Check in
- `POST /api/attendance/check-out/{employeeId}` - Check out
- `GET /api/attendance/{employeeId}` - Get attendance history
- `GET /api/attendance/{employeeId}/range` - Get attendance by date range
- `POST /api/attendance/mark/{employeeId}` - Mark attendance

### Leave
- `POST /api/leaves/apply` - Apply for leave
- `POST /api/leaves/{leaveId}/approve` - Approve leave
- `POST /api/leaves/{leaveId}/reject` - Reject leave
- `GET /api/leaves/employee/{employeeId}` - Get employee leave requests
- `GET /api/leaves/pending` - Get pending leave requests

### Payroll
- `POST /api/payroll/generate/{employeeId}` - Generate payslip
- `GET /api/payroll/{payslipId}` - Get payslip
- `GET /api/payroll/employee/{employeeId}` - Get employee payslips
- `PUT /api/payroll/{payslipId}` - Update payslip
- `GET /api/payroll/month/{month}/year/{year}` - Get payslips by month

### Performance
- `POST /api/performance` - Create performance review
- `PUT /api/performance/{reviewId}` - Update performance review
- `GET /api/performance/{reviewId}` - Get performance review
- `GET /api/performance/employee/{employeeId}` - Get employee reviews
- `GET /api/performance/reviewer/{reviewerId}` - Get reviews by reviewer

### Projects & Tasks
- `GET /api/projects` - Get all projects
- `POST /api/projects` - Create project
- `GET /api/projects/{projectId}` - Get project
- `PUT /api/projects/{projectId}` - Update project
- `POST /api/projects/{projectId}/tasks` - Create task
- `GET /api/projects/{projectId}/tasks` - Get project tasks
- `GET /api/projects/employee/{employeeId}/tasks` - Get employee tasks
- `PUT /api/projects/tasks/{taskId}` - Update task
- `DELETE /api/projects/tasks/{taskId}` - Delete task

### Notifications
- `POST /api/notifications` - Create notification
- `GET /api/notifications/user/{userId}/unread` - Get unread notifications
- `GET /api/notifications/user/{userId}/count` - Get unread count
- `PUT /api/notifications/{notificationId}/read` - Mark as read
- `GET /api/notifications/user/{userId}` - Get all notifications

### Dashboard
- `GET /api/admin/dashboard/stats` - Get dashboard statistics

## Default Login Credentials

To test the application, you can create test data or use:
- Username: `admin`
- Password: Will be created upon registration

## Database Schema

The application uses the following main entities:
- **User** - System users with roles
- **Employee** - Employee information
- **Department** - Department management
- **Designation** - Job roles and designations
- **Attendance** - Attendance records
- **LeaveRequest** - Leave applications
- **Payslip** - Salary information
- **PerformanceReview** - Performance evaluations
- **Project** - Project management
- **Task** - Task assignments
- **Notification** - System notifications

## Security Features

- JWT-based authentication
- Password encryption using BCrypt
- Role-based access control
- CORS configuration
- Input validation
- SQL injection prevention

## Future Enhancements

- Email notification integration
- PDF/Excel export functionality
- Advanced reporting and analytics
- Performance charts and graphs
- Mobile app development
- Multi-language support
- Two-factor authentication
- Audit logging

## Contributing

Feel free to fork this project and submit pull requests.

## License

This project is licensed under the MIT License - see LICENSE file for details.

## Support

For issues and questions, please open an issue in the repository.

---

**Note:** This is a template application. For production use, ensure proper database configuration, security hardening, and data validation.
