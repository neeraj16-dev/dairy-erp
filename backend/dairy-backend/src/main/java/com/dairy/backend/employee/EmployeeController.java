package com.dairy.backend.employee;

import com.dairy.backend.employee.dto.EmployeeRequest;
import com.dairy.backend.employee.dto.EmployeeResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/employees")
@RequiredArgsConstructor
public class EmployeeController {

    private final EmployeeService employeeService;

    // 🔸 ADD EMPLOYEE
    @PostMapping
    public EmployeeResponse addEmployee(@RequestBody EmployeeRequest request) {
        return employeeService.addEmployee(request);
    }

    // 🔸 GET EMPLOYEES (SEARCH + PAGINATION)
    @GetMapping
    public Page<EmployeeResponse> getEmployees(
            @RequestParam(required = false) String search,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    ) {
        return employeeService.getMyEmployees(search, page, size);
    }

    // 🔸 UPDATE EMPLOYEE
    @PutMapping("/{id}")
    public EmployeeResponse updateEmployee(
            @PathVariable Long id,
            @RequestBody EmployeeRequest request
    ) {
        return employeeService.updateEmployee(id, request);
    }

    @PatchMapping("/{id}/toggle-status")
    public EmployeeResponse toggleStatus(@PathVariable Long id) {
        return employeeService.toggleStatus(id);
    }

    @GetMapping("/{id}")
    public EmployeeResponse getEmployee(@PathVariable Long id) {
        return employeeService.getEmployeeById(id);
    }

    @GetMapping("/role/delivery")
    public List<EmployeeResponse> getDeliveryBoys() {
        return employeeService.getDeliveryBoys();
    }
}
