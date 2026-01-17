package com.ems.backend.controller;

import com.ems.backend.entity.LeaveRequest;
import com.ems.backend.service.LeaveService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/leaves")
@CrossOrigin(origins = "http://localhost:3000")
public class LeaveController {

    @Autowired
    private LeaveService leaveService;

    @PostMapping("/apply")
    public ResponseEntity<?> applyForLeave(@RequestBody LeaveRequest leaveRequest) {
        try {
            LeaveRequest newLeaveRequest = leaveService.applyForLeave(leaveRequest);
            return ResponseEntity.status(HttpStatus.CREATED).body(newLeaveRequest);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    @PostMapping("/{leaveId}/approve")
    public ResponseEntity<?> approveLeave(@PathVariable Long leaveId) {
        try {
            LeaveRequest leaveRequest = leaveService.approveLeave(leaveId);
            return ResponseEntity.ok(leaveRequest);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    @PostMapping("/{leaveId}/reject")
    public ResponseEntity<?> rejectLeave(@PathVariable Long leaveId, @RequestParam String remarks) {
        try {
            LeaveRequest leaveRequest = leaveService.rejectLeave(leaveId, remarks);
            return ResponseEntity.ok(leaveRequest);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    @GetMapping("/employee/{employeeId}")
    public ResponseEntity<?> getEmployeeLeaveRequests(@PathVariable Long employeeId) {
        try {
            List<LeaveRequest> leaveRequests = leaveService.getLeaveRequestsByEmployee(employeeId);
            return ResponseEntity.ok(leaveRequests);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(e.getMessage());
        }
    }

    @GetMapping("/pending")
    public ResponseEntity<?> getPendingLeaveRequests() {
        try {
            List<LeaveRequest> leaveRequests = leaveService.getPendingLeaveRequests();
            return ResponseEntity.ok(leaveRequests);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(e.getMessage());
        }
    }

    @GetMapping("/{leaveId}")
    public ResponseEntity<?> getLeaveRequestById(@PathVariable Long leaveId) {
        try {
            LeaveRequest leaveRequest = leaveService.getLeaveRequestById(leaveId);
            return ResponseEntity.ok(leaveRequest);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        }
    }
}
