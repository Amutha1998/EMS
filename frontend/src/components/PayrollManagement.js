import React, { useState, useEffect } from 'react';
import { payrollAPI } from '../services/api';
import '../styles/Payroll.css';

function PayrollManagement() {
  const [payslips, setPayslips] = useState([]);
  const [loading, setLoading] = useState(false);
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    loadPayslips();
  }, []);

  const loadPayslips = async () => {
    try {
      setLoading(true);
      const response = await payrollAPI.getByEmployee(user.userId);
      setPayslips(response.data);
    } catch (error) {
      console.error('Error loading payslips:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="payroll-management">
      <h2>Payroll Management</h2>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <table className="data-table">
          <thead>
            <tr>
              <th>Month/Year</th>
              <th>Basic Salary</th>
              <th>Allowances</th>
              <th>Deductions</th>
              <th>Bonus</th>
              <th>Net Salary</th>
            </tr>
          </thead>
          <tbody>
            {payslips.map((payslip) => (
              <tr key={payslip.id}>
                <td>{payslip.month}/{payslip.year}</td>
                <td>₹{payslip.basicSalary.toFixed(2)}</td>
                <td>₹{payslip.allowances.toFixed(2)}</td>
                <td>₹{payslip.deductions.toFixed(2)}</td>
                <td>₹{payslip.bonus.toFixed(2)}</td>
                <td>
                  <strong>₹{payslip.netSalary.toFixed(2)}</strong>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default PayrollManagement;
