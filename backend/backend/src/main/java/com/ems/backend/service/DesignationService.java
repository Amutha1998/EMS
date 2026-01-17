package com.ems.backend.service;

import com.ems.backend.entity.Designation;
import com.ems.backend.repository.DesignationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DesignationService {

    @Autowired
    private DesignationRepository designationRepository;

    public Designation createDesignation(Designation designation) {
        return designationRepository.save(designation);
    }

    public List<Designation> getAllDesignations() {
        return designationRepository.findAll();
    }

    public Designation getDesignationById(Long id) {
        return designationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Designation not found"));
    }

    public Designation updateDesignation(Long id, Designation designationDetails) {
        Designation designation = getDesignationById(id);
        designation.setTitle(designationDetails.getTitle());
        designation.setDescription(designationDetails.getDescription());
        designation.setBaseSalary(designationDetails.getBaseSalary());
        return designationRepository.save(designation);
    }

    public void deleteDesignation(Long id) {
        designationRepository.deleteById(id);
    }
}
