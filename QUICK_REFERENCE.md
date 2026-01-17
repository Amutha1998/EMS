# Quick Reference Guide - Employee Management System

## Project Commands

### Backend Commands

**Build Project:**
```bash
cd backend/backend
mvn clean install
```

**Run Application:**
```bash
mvn spring-boot:run
```

**Run Tests:**
```bash
mvn test
```

**Create JAR for Production:**
```bash
mvn clean package
```

### Frontend Commands

**Install Dependencies:**
```bash
cd frontend
npm install
```

**Start Development Server:**
```bash
npm start
```

**Build for Production:**
```bash
npm run build
```

**Run Tests:**
```bash
npm test
```

---

## Accessing Applications

| Component | URL | Username | Password |
|-----------|-----|----------|----------|
| Frontend | http://localhost:3000 | admin | Admin@123 |
| Backend API | http://localhost:8080 | - | - |
| H2 Console | http://localhost:8080/h2-console | sa | (empty) |
| API Docs | http://localhost:8080/swagger-ui.html | - | - |

---

## Database Setup

### H2 (Development - Default)
No setup required. Database is in-memory.

### MySQL (Production)

**Create Database:**
```sql
CREATE DATABASE emsdb;
```

**Update application.properties:**
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/emsdb
spring.datasource.username=root
spring.datasource.password=your_password
spring.jpa.database-platform=org.hibernate.dialect.MySQL8Dialect
spring.jpa.hibernate.ddl-auto=create-drop
```

---

## API Testing with cURL

### Login
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"Admin@123"}'
```

### Get All Employees
```bash
curl -X GET http://localhost:8080/api/employees \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Create Employee
```bash
curl -X POST http://localhost:8080/api/employees \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "firstName":"John",
    "lastName":"Doe",
    "employeeId":"EMP001",
    "email":"john@example.com"
  }'
```

---

## Project Structure Quick Reference

```
EMS/
├── backend/backend/              # Backend application
│   ├── src/main/java/com/ems/backend/
│   │   ├── controller/           # REST API Controllers
│   │   ├── service/              # Business Logic
│   │   ├── repository/           # Data Access
│   │   ├── entity/               # Database Models
│   │   ├── security/             # JWT & Auth
│   │   ├── config/               # Configuration
│   │   └── dto/                  # Data Transfer Objects
│   ├── src/main/resources/
│   │   └── application.properties # Config
│   └── pom.xml                   # Maven Config
│
├── frontend/                      # Frontend application
│   ├── src/
│   │   ├── components/           # React Components
│   │   ├── services/             # API Services
│   │   ├── styles/               # CSS Files
│   │   ├── App.js                # Main Component
│   │   └── index.js              # Entry Point
│   ├── public/
│   │   └── index.html            # HTML Template
│   └── package.json              # npm Config
│
├── README.md                      # Main Documentation
├── SETUP_GUIDE.md                # Setup Instructions
├── IMPLEMENTATION_NOTES.md        # Technical Details
└── COMPLETION_SUMMARY.md         # What's Built
```

---

## Common File Locations

| Item | Location |
|------|----------|
| Backend Config | `backend/backend/src/main/resources/application.properties` |
| Database Entities | `backend/backend/src/main/java/com/ems/backend/entity/` |
| Controllers | `backend/backend/src/main/java/com/ems/backend/controller/` |
| Services | `backend/backend/src/main/java/com/ems/backend/service/` |
| React Components | `frontend/src/components/` |
| API Service | `frontend/src/services/api.js` |
| Frontend Styles | `frontend/src/styles/` |
| Dependencies | `frontend/package.json` |

---

## Key Endpoints Summary

### Authentication
- `POST /api/auth/login` - Login
- `POST /api/auth/register` - Register
- `GET /api/auth/validate-token` - Validate token

### Employees
- `GET /api/employees` - Get all
- `POST /api/employees` - Create
- `GET /api/employees/{id}` - Get one
- `PUT /api/employees/{id}` - Update
- `DELETE /api/employees/{id}` - Delete

### Other Modules
- `/api/departments` - Department endpoints
- `/api/designations` - Designation endpoints
- `/api/attendance` - Attendance endpoints
- `/api/leaves` - Leave endpoints
- `/api/payroll` - Payroll endpoints
- `/api/performance` - Performance endpoints
- `/api/projects` - Project & task endpoints
- `/api/notifications` - Notification endpoints

---

## Debug Information

### Backend Logs
```properties
# Enable debug logging in application.properties
logging.level.com.ems.backend=DEBUG
logging.level.org.springframework.security=DEBUG
```

### Frontend Console
- Open browser DevTools (F12)
- Go to Console tab to see errors
- Use React DevTools extension for component inspection

### Common Issues

| Issue | Solution |
|-------|----------|
| Port 8080 in use | Change port in application.properties |
| CORS error | Check SecurityConfig CORS settings |
| Token expired | Login again to get new token |
| Database error | Check application.properties DB config |
| Module not found | Run `npm install` in frontend folder |

---

## Environment Variables

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:8080/api
PORT=3000
```

### Backend (application.properties)
```
spring.application.name=EMS-Backend
server.port=8080
spring.datasource.url=jdbc:h2:mem:emsdb
jwt.secret=mysecretkeyforthisapplication
jwt.expiration=86400000
```

---

## Dependencies Checklist

### Backend (Maven)
- [x] Spring Boot Web
- [x] Spring Data JPA
- [x] Spring Security
- [x] JWT (jjwt)
- [x] MySQL Connector
- [x] H2 Database
- [x] Lombok
- [x] Mail Starter
- [x] iText (PDF)
- [x] Apache POI (Excel)

### Frontend (npm)
- [x] React 19.2.3
- [x] React Router v6
- [x] Axios
- [x] React Scripts 5.0.1

---

## Performance Tips

1. **Database Optimization:**
   - Add indexes to frequently searched columns
   - Use pagination for large result sets

2. **Frontend Optimization:**
   - Use React.memo for expensive components
   - Implement code splitting with React Router
   - Minify CSS and JavaScript

3. **Backend Optimization:**
   - Implement caching for frequently accessed data
   - Use database connection pooling
   - Optimize JPA queries

---

## Security Checklist

- [x] Password encryption (BCrypt)
- [x] JWT authentication
- [x] CORS configuration
- [x] Role-based access control
- [x] Input validation
- [x] SQL injection prevention
- [x] Token expiration
- [ ] Rate limiting (Optional)
- [ ] Logging & monitoring (Optional)
- [ ] HTTPS/SSL (Production only)

---

## Deployment Checklist

### Backend
- [ ] Change database to MySQL
- [ ] Enable HTTPS
- [ ] Set strong JWT secret
- [ ] Configure email service
- [ ] Set up logging
- [ ] Configure backups
- [ ] Load testing

### Frontend
- [ ] Build production bundle
- [ ] Set correct API URL
- [ ] Enable service workers
- [ ] Optimize images
- [ ] Set up CDN
- [ ] Configure caching

---

## Support & Resources

### Documentation Files
- `README.md` - Full documentation
- `SETUP_GUIDE.md` - Step-by-step setup
- `IMPLEMENTATION_NOTES.md` - Technical details
- `COMPLETION_SUMMARY.md` - What's included

### Code Comments
- All services have method-level documentation
- Entity classes have field explanations
- Controller endpoints are documented

---

## Testing Endpoints

### Test User Creation
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username":"testuser",
    "email":"test@ems.com",
    "password":"Test@123",
    "firstName":"Test",
    "lastName":"User"
  }'
```

### Test Login
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username":"testuser",
    "password":"Test@123"
  }'
```

---

## Next Steps After Setup

1. ✅ Setup backend and frontend
2. ✅ Create test user account
3. ✅ Explore all modules
4. ✅ Test API endpoints
5. ✅ Customize as needed
6. ✅ Add more features
7. ✅ Deploy to production

---

**Happy Coding! 🚀**

For detailed information, refer to the complete documentation files included in the project.
