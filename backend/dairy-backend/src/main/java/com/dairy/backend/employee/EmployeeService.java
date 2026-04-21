package com.dairy.backend.employee;

import com.dairy.backend.auth.User;
import com.dairy.backend.auth.UserRepository;
import com.dairy.backend.employee.dto.EmployeeRequest;
import com.dairy.backend.employee.dto.EmployeeResponse;
import com.dairy.backend.exception.BadRequestException;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import com.dairy.backend.employee.EmployeeRole;

import java.util.List;

@Service
@RequiredArgsConstructor
public class EmployeeService {

    private final EmployeeRepository employeeRepository;
    private final UserRepository userRepository;

    private User getCurrentUser() {
        String username = SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getName();

        return userRepository.findByUsername(username)
                .orElseThrow(() -> new BadRequestException("User not found"));
    }

    // 🔸 ADD EMPLOYEE
    public EmployeeResponse addEmployee(EmployeeRequest request) {
        User user = getCurrentUser();

        if (request.getName() == null || request.getName().isBlank()) {
            throw new BadRequestException("Employee name is required");
        }

        Employee employee = Employee.builder()
                .name(request.getName())
                .phone(request.getPhone())
                .address(request.getAddress())
                .role(parseRole(request.getRole()))
                .joinDate(request.getJoinDate())
                .salary(request.getSalary())
                .status(request.getStatus() != null ? request.getStatus() : EmployeeStatus.ACTIVE)
                .employeeCode(generateEmployeeCode(user))
                .user(user)
                .build();

        return EmployeeMapper.toResponse(employeeRepository.save(employee));
    }

    // 🔸 GET EMPLOYEES
    public Page<EmployeeResponse> getMyEmployees(String search, int page, int size) {

        User user = getCurrentUser();

        // 🔒 Safety (avoid negative values)
        int safePage = Math.max(page, 0);
        int safeSize = Math.min(Math.max(size, 1), 50); // limit max size to 50

        Pageable pageable = PageRequest.of(safePage, safeSize);

        // 🔍 Clean search input
        String searchText = (search == null) ? "" : search.trim();

        Page<Employee> employeesPage;

        if (!searchText.isEmpty()) {
            employeesPage = employeeRepository.searchEmployees(
                    user.getId(),
                    searchText,
                    pageable
            );
        } else {
            employeesPage = employeeRepository.findByUserId(user.getId(), pageable);
        }

        return employeesPage.map(EmployeeMapper::toResponse);
    }

    // 🔸 UPDATE EMPLOYEE
    public EmployeeResponse updateEmployee(Long id, EmployeeRequest request) {
        User user = getCurrentUser();

        Employee existing = employeeRepository.findById(id)
                .orElseThrow(() -> new BadRequestException("Employee not found"));

        if (!existing.getUser().getId().equals(user.getId())) {
            throw new BadRequestException("Not allowed");
        }

        if (request.getName() == null || request.getName().isBlank()) {
            throw new BadRequestException("Employee name is required");
        }

        existing.setName(request.getName());
        existing.setPhone(request.getPhone());
        existing.setAddress(request.getAddress());
        existing.setRole(parseRole(request.getRole())                   );
        existing.setJoinDate(request.getJoinDate());
        existing.setSalary(request.getSalary());
        existing.setStatus(request.getStatus());

        return EmployeeMapper.toResponse(employeeRepository.save(existing));
    }

    public EmployeeResponse toggleStatus(Long id) {
        User user = getCurrentUser();

        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new BadRequestException("Employee not found"));

        if (!employee.getUser().getId().equals(user.getId())) {
            throw new BadRequestException("Not allowed");
        }

        if (employee.getStatus() == EmployeeStatus.ACTIVE) {
            employee.setStatus(EmployeeStatus.INACTIVE);
        } else {
            employee.setStatus(EmployeeStatus.ACTIVE);
        }

        return EmployeeMapper.toResponse(employeeRepository.save(employee));
    }

    // 🔥 CODE GENERATOR
    private String generateEmployeeCode(User user) {
        String maxCode = employeeRepository.findMaxEmployeeCode(user.getId());

        if (maxCode == null) {
            return "E001";
        }

        int num = Integer.parseInt(maxCode.substring(1));
        return "E" + String.format("%03d", num + 1);
    }

    public EmployeeResponse getEmployeeById(Long id) {
        User user = getCurrentUser();

        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new BadRequestException("Employee not found"));

        if (!employee.getUser().getId().equals(user.getId())) {
            throw new BadRequestException("Not allowed");
        }

        return EmployeeMapper.toResponse(employee);
    }

    private EmployeeRole parseRole(String role) {

        if (role == null || role.isBlank()) {
            throw new BadRequestException("Role is required");
        }

        try {
            return EmployeeRole.valueOf(role.toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new BadRequestException("Invalid role: " + role);
        }
    }

    public List<EmployeeResponse> getDeliveryBoys() {

        User user = getCurrentUser();

        List<Employee> deliveryBoys =
                employeeRepository.findByUserIdAndRoleAndStatus(user.getId(), EmployeeRole.DELIVERY, EmployeeStatus.ACTIVE);

        return deliveryBoys.stream()
                .map(EmployeeMapper::toResponse)
                .toList();
    }
}
