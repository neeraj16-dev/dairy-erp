package com.dairy.backend.employee;

import com.dairy.backend.auth.User;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;

@Entity
@Builder
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Employee {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String employeeCode; // E001, E002...

    private String name;
    private String phone;
    private String address;

    private LocalDate joinDate;

    private Double salary;

    @Enumerated(EnumType.STRING)
    private EmployeeStatus status;

    @ManyToOne
    private User user;

    @Enumerated(EnumType.STRING)
    private EmployeeRole role;
}
