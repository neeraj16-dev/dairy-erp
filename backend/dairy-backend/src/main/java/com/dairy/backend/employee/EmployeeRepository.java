package com.dairy.backend.employee;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Long> {

    Page<Employee> findByUserId(Long userId, Pageable pageable);

    @Query("""
        SELECT e FROM Employee e
        WHERE e.user.id = :userId
        AND (
            LOWER(e.name) LIKE LOWER(CONCAT('%', :search, '%'))
            OR LOWER(e.phone) LIKE LOWER(CONCAT('%', :search, '%'))
            OR LOWER(e.role) LIKE LOWER(CONCAT('%', :search, '%'))
            OR LOWER(e.employeeCode) LIKE LOWER(CONCAT('%', :search, '%'))
        )
    """)
    Page<Employee> searchEmployees(Long userId, String search, Pageable pageable);

    @Query("SELECT MAX(e.employeeCode) FROM Employee e WHERE e.user.id = :userId")
    String findMaxEmployeeCode(Long userId);

    List<Employee> findByUserIdAndRoleAndStatus(Long userId, EmployeeRole role, EmployeeStatus status);
}
