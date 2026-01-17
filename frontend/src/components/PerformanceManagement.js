import React, { useState, useEffect } from 'react';
import { performanceAPI, employeeAPI } from '../services/api';
import '../styles/EmployeeManagement.css';

function PerformanceManagement() {
  const [reviews, setReviews] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    employeeId: '',
    rating: 5,
    feedback: '',
    strengths: '',
    areasOfImprovement: '',
  });

  useEffect(() => {
    loadReviews();
    loadEmployees();
  }, []);

  const loadReviews = async () => {
    try {
      setLoading(true);
      // This would need to be implemented in the backend to get all reviews
      // For now, we'll just set an empty array
      setReviews([]);
    } catch (error) {
      console.error('Error loading reviews:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadEmployees = async () => {
    try {
      const response = await employeeAPI.getAll();
      setEmployees(response.data);
    } catch (error) {
      console.error('Error loading employees:', error);
    }
  };

  const handleAddReview = async (e) => {
    e.preventDefault();
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      await performanceAPI.create({
        employee: { id: formData.employeeId },
        reviewer: { id: user.userId },
        reviewDate: new Date().toISOString().split('T')[0],
        rating: formData.rating,
        feedback: formData.feedback,
        strengths: formData.strengths,
        areasOfImprovement: formData.areasOfImprovement,
      });
      setShowForm(false);
      setFormData({
        employeeId: '',
        rating: 5,
        feedback: '',
        strengths: '',
        areasOfImprovement: '',
      });
      loadReviews();
      alert('Performance review added successfully!');
    } catch (error) {
      alert('Error adding review');
    }
  };

  return (
    <div className="employee-management">
      <h2>Performance Management</h2>

      <button onClick={() => setShowForm(!showForm)} className="btn-primary" style={{ marginBottom: '20px' }}>
        {showForm ? 'Cancel' : 'Add Performance Review'}
      </button>

      {showForm && (
        <form className="form-container" onSubmit={handleAddReview}>
          <div className="form-row">
            <select
              value={formData.employeeId}
              onChange={(e) => setFormData({ ...formData, employeeId: e.target.value })}
              required
            >
              <option value="">Select Employee</option>
              {employees.map((emp) => (
                <option key={emp.id} value={emp.id}>
                  {emp.firstName} {emp.lastName}
                </option>
              ))}
            </select>
            <input
              type="number"
              min="1"
              max="5"
              placeholder="Rating (1-5)"
              value={formData.rating}
              onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
            />
          </div>
          <textarea
            placeholder="Feedback"
            value={formData.feedback}
            onChange={(e) => setFormData({ ...formData, feedback: e.target.value })}
            style={{ width: '100%', marginBottom: '10px' }}
          />
          <textarea
            placeholder="Strengths"
            value={formData.strengths}
            onChange={(e) => setFormData({ ...formData, strengths: e.target.value })}
            style={{ width: '100%', marginBottom: '10px' }}
          />
          <textarea
            placeholder="Areas of Improvement"
            value={formData.areasOfImprovement}
            onChange={(e) => setFormData({ ...formData, areasOfImprovement: e.target.value })}
            style={{ width: '100%', marginBottom: '15px' }}
          />
          <button type="submit" className="btn-success">
            Add Review
          </button>
        </form>
      )}

      {reviews.length === 0 ? (
        <p>No performance reviews yet</p>
      ) : (
        <table className="data-table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Rating</th>
              <th>Feedback</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {reviews.map((review) => (
              <tr key={review.id}>
                <td>{review.employee?.firstName} {review.employee?.lastName}</td>
                <td>{review.rating}/5</td>
                <td>{review.feedback}</td>
                <td>{review.reviewDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default PerformanceManagement;
