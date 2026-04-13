package com.dairy.backend.customer;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.LinkedHashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/customer")
@CrossOrigin("*")
public class CustomerController {

    private final CustomerService customerService;

    public CustomerController(CustomerService customerService) {
        this.customerService = customerService;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Customer customer) {
        try {
            Customer savedCustomer = customerService.register(customer);
            return ResponseEntity.status(HttpStatus.CREATED).body(toResponseBody(savedCustomer));
        } catch (RuntimeException ex) {
            return ResponseEntity.badRequest().body(errorBody(ex.getMessage()));
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody CustomerLoginRequest loginRequest) {
        try {
            Customer customer = customerService.login(loginRequest.getUsername(), loginRequest.getPassword());
            return ResponseEntity.ok(toResponseBody(customer));
        } catch (RuntimeException ex) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(errorBody(ex.getMessage()));
        }
    }

    private Map<String, Object> toResponseBody(Customer customer) {
        Map<String, Object> body = new LinkedHashMap<>();
        body.put("id", customer.getId());
        body.put("firstName", customer.getFirstName());
        body.put("lastName", customer.getLastName());
        body.put("dob", customer.getDob());
        body.put("email", customer.getEmail());
        body.put("phone", customer.getPhone());
        body.put("username", customer.getUsername());
        return body;
    }

    private Map<String, String> errorBody(String message) {
        return Map.of("error", message);
    }
}

