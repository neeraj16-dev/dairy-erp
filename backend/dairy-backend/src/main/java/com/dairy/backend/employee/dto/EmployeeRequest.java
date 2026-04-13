package com.dairy.backend.employee.dto;

import com.dairy.backend.employee.EmployeeStatus;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Getter
@Setter
public class EmployeeRequest {
    private String name;
    private String phone;
    private String address;
    private String role;
    private LocalDate joinDate;
    private Double salary;
    private EmployeeStatus status;
}
