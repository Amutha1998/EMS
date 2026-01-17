package com.ems.backend.service;

import com.ems.backend.entity.Payslip;
import com.ems.backend.repository.PayslipRepository;
import com.ems.backend.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class PayrollService {

    @Autowired
    private PayslipRepository payslipRepository;

    @Autowired
    private EmployeeRepository employeeRepository;

    public Payslip generatePayslip(Long employeeId, int month, int year) {
        var employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        Payslip payslip = new Payslip();
        payslip.setEmployee(employee);
        payslip.setMonth(month);
        payslip.setYear(year);
        payslip.setBasicSalary(employee.getSalary());
        payslip.setPayslipDate(LocalDate.now());

        // Default allowances and deductions
        payslip.setAllowances(employee.getSalary() * 0.1);
        payslip.setDeductions(employee.getSalary() * 0.05);
        payslip.setBonus(0);

        double netSalary = payslip.getBasicSalary() + payslip.getAllowances() - payslip.getDeductions() + payslip.getBonus();
        payslip.setNetSalary(netSalary);

        return payslipRepository.save(payslip);
    }

    public Payslip getPayslip(Long payslipId) {
        return payslipRepository.findById(payslipId)
                .orElseThrow(() -> new RuntimeException("Payslip not found"));
    }

    public List<Payslip> getEmployeePayslips(Long employeeId) {
        return payslipRepository.findByEmployeeId(employeeId);
    }

    public Payslip updatePayslip(Long payslipId, Payslip payslipDetails) {
        Payslip payslip = getPayslip(payslipId);
        payslip.setAllowances(payslipDetails.getAllowances());
        payslip.setDeductions(payslipDetails.getDeductions());
        payslip.setBonus(payslipDetails.getBonus());

        double netSalary = payslip.getBasicSalary() + payslip.getAllowances() - payslip.getDeductions() + payslip.getBonus();
        payslip.setNetSalary(netSalary);

        return payslipRepository.save(payslip);
    }

    public List<Payslip> getPayslipsByMonth(int month, int year) {
        return payslipRepository.findByMonthAndYear(month, year);
    }
}
