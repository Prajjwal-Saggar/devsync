package com.devsync.auth_service.controller;


import com.devsync.auth_service.dto.AuthResponse;
import com.devsync.auth_service.dto.LoginRequest;
import com.devsync.auth_service.dto.RegisterRequest;
import com.devsync.auth_service.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@Slf4j
public class AuthController {
    private final UserService service;
    @PostMapping("/register")
    public ResponseEntity<AuthResponse>register( @Valid @RequestBody RegisterRequest request){
        log.info("Register request received for email: {}", request.getEmail());
        AuthResponse response = service.register(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
    @PostMapping("/login")
    public ResponseEntity<AuthResponse>login(@Valid @RequestBody LoginRequest request){
        log.info("Login request received for email: {}", request.getEmail());
        AuthResponse response = service.login(request);
        return ResponseEntity.ok(response);
    }
    // health check — hit this to verify service is running
    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {
        Map<String, String> response = new HashMap<>();
        response.put("status", "UP");
        response.put("service", "auth-service");
        return ResponseEntity.ok(response);
    }
}
