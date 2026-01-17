import React, { useState, useEffect } from 'react';
import { leaveAPI, employeeAPI } from '../services/api';
import '../styles/LeaveManagement.css';

function LeaveManagement() {
  const [leaveRequests, setLeaveRequests] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const user = JSON.parse(localStorage.getItem('user'));
  const [formData, setFormData] = useState({
    startDate: '',
    endDate: '',
    leaveType: 'CASUAL_LEAVE',
    reason: '',
  });

  useEffect(() => {
    loadLeaveRequests();
  }, []);

  const loadLeaveRequests = async () => {
    try {
      setLoading(true);
      const response = await leaveAPI.getByEmployee(user.userId);
      setLeaveRequests(response.data);
    } catch (error) {
      console.error('Error loading leave requests:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApplyLeave = async (e) => {
    e.preventDefault();
    try {
      await leaveAPI.apply({
        startDate: formData.startDate,
        endDate: formData.endDate,
        leaveType: formData.leaveType,
        reason: formData.reason,
        employee: { id: user.userId },
      });
      setShowForm(false);
      setFormData({
        startDate: '',
        endDate: '',
        leaveType: 'CASUAL_LEAVE',
        reason: '',
      });
      loadLeaveRequests();
      alert('Leave request submitted successfully!');
    } catch (error) {
      alert('Failed to submit leave request!');
    }
  };

  return (
    <div className="leave-management">
      <h2>Leave Management</h2>

      <button onClick={() => setShowForm(!showForm)} className="btn-primary">
        {showForm ? 'Cancel' : 'Apply for Leave'}
      </button>

      {showForm && (
        <form className="form-container" onSubmit={handleApplyLeave}>
          <div className="form-row">
            <input
              type="date"
              value={formData.startDate}
              onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
              required
            />
            <input
              type="date"
              value={formData.endDate}
              onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
              required
            />
            <select
              value={formData.leaveType}
              onChange={(e) => setFormData({ ...formData, leaveType: e.target.value })}
            >
              <option value="CASUAL_LEAVE">Casual Leave</option>
              <option value="SICK_LEAVE">Sick Leave</option>
              <option value="EARNED_LEAVE">Earned Leave</option>
              <option value="MATERNITY_LEAVE">Maternity Leave</option>
              <option value="PATERNITY_LEAVE">Paternity Leave</option>
              <option value="UNPAID_LEAVE">Unpaid Leave</option>
            </select>
          </div>
          <textarea
            placeholder="Reason for leave"
            value={formData.reason}
            onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
            required
          />
          <button type="submit" className="btn-success">
            Submit Request
          </button>
        </form>
      )}

      {loading ? (
        <p>Loading...</p>
      ) : (
        <table className="data-table">
          <thead>
            <tr>
              <th>From Date</th>
              <th>To Date</th>
              <th>Type</th>
              <th>Status</th>
              <th>Reason</th>
            </tr>
          </thead>
          <tbody>
            {leaveRequests.map((leave) => (
              <tr key={leave.id}>
                <td>{leave.startDate}</td>
                <td>{leave.endDate}</td>
                <td>{leave.leaveType}</td>
                <td>
                  <span className={`status ${leave.status.toLowerCase()}`}>
                    {leave.status}
                  </span>
                </td>
                <td>{leave.reason}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default LeaveManagement;
