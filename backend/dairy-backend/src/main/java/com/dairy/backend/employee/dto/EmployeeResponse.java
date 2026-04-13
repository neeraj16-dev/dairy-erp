package com.dairy.backend.employee.dto;

import com.dairy.backend.employee.EmployeeStatus;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDate;

@Builder
@Getter
public class EmployeeResponse {
    private Long id;
    private String employeeCode;
    private String name;
    private String phone;
    private String address;
    private String role;
    private LocalDate joinDate;
    private Double salary;
    private EmployeeStatus status;
}
