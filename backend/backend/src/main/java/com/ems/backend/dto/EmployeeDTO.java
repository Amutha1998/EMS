package com.ems.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class EmployeeDTO {
    private Long id;
    private String firstName;
    private String lastName;
    private String employeeId;
    private String email;
    private String phoneNumber;
    private String address;
    private String dateOfBirth;
    private String dateOfJoining;
    private String gender;
    private double salary;
    private Long departmentId;
    private Long designationId;
}
