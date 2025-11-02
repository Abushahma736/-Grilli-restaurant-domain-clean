package com.grilli.restaurant.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.sql.DataSource;
import java.sql.Connection;
import java.util.HashMap;
import java.util.Map;

/**
 * Health Controller for Grilli Restaurant Management System
 * 
 * Provides health check endpoints for monitoring the application status.
 * Demonstrates Spring Boot REST controller with database connectivity checks.
 * 
 * @author Abushahma736
 * @version 1.0.0
 */
@RestController
@RequestMapping("/api")
@CrossOrigin(origins = {"http://localhost:4200", "http://127.0.0.1:4200"}, maxAge = 3600)
public class HealthController {
    
    @Autowired
    private DataSource dataSource;
    
    /**
     * Health Check Endpoint
     * 
     * @return ResponseEntity with application health status
     */
    @GetMapping("/health")
    public ResponseEntity<?> healthCheck() {
        try {
            Map<String, Object> health = new HashMap<>();
            health.put("status", "UP");
            health.put("application", "Grilli Restaurant Management System");
            health.put("version", "1.0.0");
            health.put("timestamp", System.currentTimeMillis());
            
            // Check database connectivity
            try (Connection connection = dataSource.getConnection()) {
                if (connection.isValid(5)) {
                    health.put("database", "UP");
                } else {
                    health.put("database", "DOWN");
                    health.put("status", "DOWN");
                }
            } catch (Exception e) {
                health.put("database", "DOWN");
                health.put("status", "DOWN");
                health.put("databaseError", e.getMessage());
            }
            
            return ResponseEntity.ok(health);
            
        } catch (Exception e) {
            Map<String, Object> error = new HashMap<>();
            error.put("status", "DOWN");
            error.put("error", e.getMessage());
            return ResponseEntity.status(500).body(error);
        }
    }
    
    /**
     * Application Info Endpoint
     * 
     * @return ResponseEntity with application information
     */
    @GetMapping("/info")
    public ResponseEntity<?> getInfo() {
        Map<String, Object> info = new HashMap<>();
        info.put("application", "Grilli Restaurant Management System");
        info.put("version", "1.0.0");
        info.put("description", "Full Stack Restaurant Management System with Spring Boot and Angular");
        info.put("author", "Abushahma736");
        info.put("technologies", new String[]{
            "Spring Boot 3.2.0",
            "Java 17",
            "Angular 17",
            "TypeScript",
            "MySQL 8.0",
            "Spring Security",
            "JWT Authentication"
        });
        info.put("features", new String[]{
            "User Authentication & Authorization",
            "Menu Management",
            "Order Processing",
            "Table Reservations",
            "Customer Feedback",
            "Admin Dashboard"
        });
        
        return ResponseEntity.ok(info);
    }
}
