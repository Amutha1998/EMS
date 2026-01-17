package com.ems.backend.repository;

import com.ems.backend.entity.Payslip;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PayslipRepository extends JpaRepository<Payslip, Long> {
    List<Payslip> findByEmployeeId(Long employeeId);
    Optional<Payslip> findByEmployeeIdAndMonthAndYear(Long employeeId, int month, int year);
    List<Payslip> findByMonthAndYear(int month, int year);
}
