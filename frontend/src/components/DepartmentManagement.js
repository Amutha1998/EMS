import React, { useState, useEffect } from 'react';
import { departmentAPI } from '../services/api';
import '../styles/EmployeeManagement.css';

function DepartmentManagement() {
  const [departments, setDepartments] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    location: '',
  });

  useEffect(() => {
    loadDepartments();
  }, []);

  const loadDepartments = async () => {
    try {
      setLoading(true);
      const response = await departmentAPI.getAll();
      setDepartments(response.data);
    } catch (error) {
      console.error('Error loading departments:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddDepartment = async (e) => {
    e.preventDefault();
    try {
      await departmentAPI.add(formData);
      setShowForm(false);
      setFormData({ name: '', description: '', location: '' });
      loadDepartments();
      alert('Department added successfully!');
    } catch (error) {
      alert('Error adding department');
    }
  };

  const handleDeleteDepartment = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await departmentAPI.delete(id);
        loadDepartments();
      } catch (error) {
        console.error('Error deleting department:', error);
      }
    }
  };

  return (
    <div className="employee-management">
      <h2>Department Management</h2>

      <button onClick={() => setShowForm(!showForm)} className="btn-primary" style={{ marginBottom: '20px' }}>
        {showForm ? 'Cancel' : 'Add Department'}
      </button>

      {showForm && (
        <form className="form-container" onSubmit={handleAddDepartment}>
          <div className="form-row">
            <input
              type="text"
              placeholder="Department Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="Location"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            />
          </div>
          <textarea
            placeholder="Description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            style={{ width: '100%', marginBottom: '15px' }}
          />
          <button type="submit" className="btn-success">
            Add Department
          </button>
        </form>
      )}

      {loading ? (
        <p>Loading...</p>
      ) : (
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Location</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {departments.map((dept) => (
              <tr key={dept.id}>
                <td>{dept.name}</td>
                <td>{dept.location}</td>
                <td>{dept.description}</td>
                <td>
                  <button className="btn-sm">Edit</button>
                  <button
                    className="btn-sm btn-danger"
                    onClick={() => handleDeleteDepartment(dept.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default DepartmentManagement;
