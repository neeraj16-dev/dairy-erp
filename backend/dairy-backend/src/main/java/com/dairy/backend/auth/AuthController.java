package com.dairy.backend.auth;

import com.dairy.backend.auth.User;
import com.dairy.backend.auth.AuthService;

import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:9002")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public Map<String, String> login(@RequestBody User user) {

        String token = authService.login(user);

        return Map.of("token", token);
    }
}
