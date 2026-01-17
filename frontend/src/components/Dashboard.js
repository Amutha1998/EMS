import React, { useState, useEffect } from 'react';
import { dashboardAPI, employeeAPI, attendanceAPI } from '../services/api';
import '../styles/Dashboard.css';

function Dashboard() {
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadDashboardStats();
  }, []);

  const loadDashboardStats = async () => {
    try {
      setLoading(true);
      const response = await dashboardAPI.getStats();
      setStats(response.data);
    } catch (error) {
      console.error('Error loading dashboard stats:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard">
      <h2>Dashboard</h2>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Employees</h3>
            <p className="stat-value">{stats.totalEmployees || 0}</p>
          </div>
          <div className="stat-card">
            <h3>Active Employees</h3>
            <p className="stat-value">{stats.activeEmployees || 0}</p>
          </div>
          <div className="stat-card">
            <h3>Departments</h3>
            <p className="stat-value">-</p>
          </div>
          <div className="stat-card">
            <h3>Pending Approvals</h3>
            <p className="stat-value">-</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
