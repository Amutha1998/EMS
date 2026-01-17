package com.ems.backend.controller;

import com.ems.backend.service.EmployeeService;
import com.ems.backend.service.AttendanceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/dashboard")
@CrossOrigin(origins = "http://localhost:3000")
public class DashboardController {

    @Autowired
    private EmployeeService employeeService;

    @Autowired
    private AttendanceService attendanceService;

    @GetMapping("/stats")
    public ResponseEntity<?> getDashboardStats() {
        try {
            Map<String, Object> stats = new HashMap<>();
            stats.put("totalEmployees", employeeService.getAllEmployees().size());
            stats.put("activeEmployees", employeeService.getAllEmployees().stream()
                    .filter(e -> e.isActive()).count());
            return ResponseEntity.ok(stats);
        } catch (Exception e) {
            return ResponseEntity.ok(new HashMap<>());
        }
    }
}
