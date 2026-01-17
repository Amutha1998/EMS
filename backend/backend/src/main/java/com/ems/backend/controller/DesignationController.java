package com.ems.backend.controller;

import com.ems.backend.entity.Designation;
import com.ems.backend.service.DesignationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/designations")
@CrossOrigin(origins = "http://localhost:3000")
public class DesignationController {

    @Autowired
    private DesignationService designationService;

    @PostMapping
    public ResponseEntity<?> createDesignation(@RequestBody Designation designation) {
        try {
            Designation newDesignation = designationService.createDesignation(designation);
            return ResponseEntity.status(HttpStatus.CREATED).body(newDesignation);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    @GetMapping
    public ResponseEntity<?> getAllDesignations() {
        try {
            List<Designation> designations = designationService.getAllDesignations();
            return ResponseEntity.ok(designations);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(e.getMessage());
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getDesignationById(@PathVariable Long id) {
        try {
            Designation designation = designationService.getDesignationById(id);
            return ResponseEntity.ok(designation);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateDesignation(@PathVariable Long id, @RequestBody Designation designation) {
        try {
            Designation updatedDesignation = designationService.updateDesignation(id, designation);
            return ResponseEntity.ok(updatedDesignation);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteDesignation(@PathVariable Long id) {
        try {
            designationService.deleteDesignation(id);
            return ResponseEntity.ok("Designation deleted successfully");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }
}
