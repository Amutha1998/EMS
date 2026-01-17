package com.ems.backend.controller;

import com.ems.backend.entity.Payslip;
import com.ems.backend.service.PayrollService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/payroll")
@CrossOrigin(origins = "http://localhost:3000")
public class PayrollController {

    @Autowired
    private PayrollService payrollService;

    @PostMapping("/generate/{employeeId}")
    public ResponseEntity<?> generatePayslip(
            @PathVariable Long employeeId,
            @RequestParam int month,
            @RequestParam int year) {
        try {
            Payslip payslip = payrollService.generatePayslip(employeeId, month, year);
            return ResponseEntity.status(HttpStatus.CREATED).body(payslip);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    @GetMapping("/{payslipId}")
    public ResponseEntity<?> getPayslip(@PathVariable Long payslipId) {
        try {
            Payslip payslip = payrollService.getPayslip(payslipId);
            return ResponseEntity.ok(payslip);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        }
    }

    @GetMapping("/employee/{employeeId}")
    public ResponseEntity<?> getEmployeePayslips(@PathVariable Long employeeId) {
        try {
            List<Payslip> payslips = payrollService.getEmployeePayslips(employeeId);
            return ResponseEntity.ok(payslips);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(e.getMessage());
        }
    }

    @PutMapping("/{payslipId}")
    public ResponseEntity<?> updatePayslip(@PathVariable Long payslipId, @RequestBody Payslip payslip) {
        try {
            Payslip updatedPayslip = payrollService.updatePayslip(payslipId, payslip);
            return ResponseEntity.ok(updatedPayslip);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    @GetMapping("/month/{month}/year/{year}")
    public ResponseEntity<?> getPayslipsByMonth(@PathVariable int month, @PathVariable int year) {
        try {
            List<Payslip> payslips = payrollService.getPayslipsByMonth(month, year);
            return ResponseEntity.ok(payslips);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(e.getMessage());
        }
    }
}
