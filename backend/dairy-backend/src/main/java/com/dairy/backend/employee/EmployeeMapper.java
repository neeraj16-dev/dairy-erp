package com.dairy.backend.employee;

import com.dairy.backend.employee.dto.EmployeeResponse;

public class EmployeeMapper {

    public static EmployeeResponse toResponse(Employee e) {
        return EmployeeResponse.builder()
                .id(e.getId())
                .employeeCode(e.getEmployeeCode())
                .name(e.getName())
                .phone(e.getPhone())
                .address(e.getAddress())
                .role(e.getRole())
                .joinDate(e.getJoinDate())
                .salary(e.getSalary())
                .status(e.getStatus())
                .build();
    }
}
