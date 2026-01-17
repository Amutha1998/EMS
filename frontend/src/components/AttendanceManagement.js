import React, { useState, useEffect } from 'react';
import { attendanceAPI } from '../services/api';
import '../styles/Attendance.css';

function AttendanceManagement() {
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [employeeId, setEmployeeId] = useState('');
  const [loading, setLoading] = useState(false);
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    if (user) {
      loadAttendance(user.userId);
    }
  }, []);

  const loadAttendance = async (empId) => {
    try {
      setLoading(true);
      const response = await attendanceAPI.getHistory(empId);
      setAttendanceRecords(response.data);
    } catch (error) {
      console.error('Error loading attendance:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCheckIn = async () => {
    try {
      await attendanceAPI.checkIn(user.userId);
      alert('Check-in successful!');
      loadAttendance(user.userId);
    } catch (error) {
      alert('Check-in failed!');
    }
  };

  const handleCheckOut = async () => {
    try {
      await attendanceAPI.checkOut(user.userId);
      alert('Check-out successful!');
      loadAttendance(user.userId);
    } catch (error) {
      alert('Check-out failed!');
    }
  };

  return (
    <div className="attendance-management">
      <h2>Attendance Management</h2>

      <div className="attendance-actions">
        <button onClick={handleCheckIn} className="btn-success">
          Check In
        </button>
        <button onClick={handleCheckOut} className="btn-warning">
          Check Out
        </button>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <table className="data-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Check In</th>
              <th>Check Out</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {attendanceRecords.map((record) => (
              <tr key={record.id}>
                <td>{record.attendanceDate}</td>
                <td>{record.checkInTime ? new Date(record.checkInTime).toLocaleTimeString() : '-'}</td>
                <td>{record.checkOutTime ? new Date(record.checkOutTime).toLocaleTimeString() : '-'}</td>
                <td>{record.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AttendanceManagement;
