// API service for handling all HTTP requests
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth APIs
export const authAPI = {
  login: (username, password) => api.post('/auth/login', { username, password }),
  register: (data) => api.post('/auth/register', data),
  logout: () => api.post('/auth/logout'),
  validateToken: () => api.get('/auth/validate-token'),
};

// Employee APIs
export const employeeAPI = {
  getAll: () => api.get('/employees'),
  getById: (id) => api.get(`/employees/${id}`),
  add: (employee) => api.post('/employees', employee),
  update: (id, employee) => api.put(`/employees/${id}`, employee),
  delete: (id) => api.delete(`/employees/${id}`),
  search: (name) => api.get('/employees/search', { params: { name } }),
  getByDepartment: (departmentId) => api.get(`/employees/department/${departmentId}`),
  getByDesignation: (designationId) => api.get(`/employees/designation/${designationId}`),
};

// Department APIs
export const departmentAPI = {
  getAll: () => api.get('/departments'),
  getById: (id) => api.get(`/departments/${id}`),
  add: (department) => api.post('/departments', department),
  update: (id, department) => api.put(`/departments/${id}`, department),
  delete: (id) => api.delete(`/departments/${id}`),
};

// Designation APIs
export const designationAPI = {
  getAll: () => api.get('/designations'),
  getById: (id) => api.get(`/designations/${id}`),
  add: (designation) => api.post('/designations', designation),
  update: (id, designation) => api.put(`/designations/${id}`, designation),
  delete: (id) => api.delete(`/designations/${id}`),
};

// Attendance APIs
export const attendanceAPI = {
  checkIn: (employeeId) => api.post(`/attendance/check-in/${employeeId}`),
  checkOut: (employeeId) => api.post(`/attendance/check-out/${employeeId}`),
  getHistory: (employeeId) => api.get(`/attendance/${employeeId}`),
  getByDateRange: (employeeId, startDate, endDate) =>
    api.get(`/attendance/${employeeId}/range`, { params: { startDate, endDate } }),
  mark: (employeeId, date, status) =>
    api.post(`/attendance/mark/${employeeId}`, {}, { params: { date, status } }),
};

// Leave APIs
export const leaveAPI = {
  apply: (leaveRequest) => api.post('/leaves/apply', leaveRequest),
  approve: (leaveId) => api.post(`/leaves/${leaveId}/approve`),
  reject: (leaveId, remarks) => api.post(`/leaves/${leaveId}/reject`, {}, { params: { remarks } }),
  getByEmployee: (employeeId) => api.get(`/leaves/employee/${employeeId}`),
  getPending: () => api.get('/leaves/pending'),
  getById: (leaveId) => api.get(`/leaves/${leaveId}`),
};

// Payroll APIs
export const payrollAPI = {
  generate: (employeeId, month, year) =>
    api.post(`/payroll/generate/${employeeId}`, {}, { params: { month, year } }),
  getById: (payslipId) => api.get(`/payroll/${payslipId}`),
  getByEmployee: (employeeId) => api.get(`/payroll/employee/${employeeId}`),
  update: (payslipId, payslip) => api.put(`/payroll/${payslipId}`, payslip),
  getByMonth: (month, year) => api.get(`/payroll/month/${month}/year/${year}`),
};

// Performance APIs
export const performanceAPI = {
  create: (review) => api.post('/performance', review),
  update: (reviewId, review) => api.put(`/performance/${reviewId}`, review),
  getById: (reviewId) => api.get(`/performance/${reviewId}`),
  getByEmployee: (employeeId) => api.get(`/performance/employee/${employeeId}`),
  getByReviewer: (reviewerId) => api.get(`/performance/reviewer/${reviewerId}`),
  delete: (reviewId) => api.delete(`/performance/${reviewId}`),
};

// Project APIs
export const projectAPI = {
  getAll: () => api.get('/projects'),
  getById: (projectId) => api.get(`/projects/${projectId}`),
  add: (project) => api.post('/projects', project),
  update: (projectId, project) => api.put(`/projects/${projectId}`, project),
  delete: (projectId) => api.delete(`/projects/${projectId}`),
  
  // Task APIs
  createTask: (projectId, task) => api.post(`/projects/${projectId}/tasks`, task),
  updateTask: (taskId, task) => api.put(`/projects/tasks/${taskId}`, task),
  getProjectTasks: (projectId) => api.get(`/projects/${projectId}/tasks`),
  getEmployeeTasks: (employeeId) => api.get(`/projects/employee/${employeeId}/tasks`),
  deleteTask: (taskId) => api.delete(`/projects/tasks/${taskId}`),
};

// Notification APIs
export const notificationAPI = {
  create: (userId, title, message, type) =>
    api.post('/notifications', {}, { params: { userId, title, message, type } }),
  getUnread: (userId) => api.get(`/notifications/user/${userId}/unread`),
  getCount: (userId) => api.get(`/notifications/user/${userId}/count`),
  markAsRead: (notificationId) => api.put(`/notifications/${notificationId}/read`),
  getAll: (userId) => api.get(`/notifications/user/${userId}`),
};

// Dashboard APIs
export const dashboardAPI = {
  getStats: () => api.get('/admin/dashboard/stats'),
};

export default api;
