package com.grilli.restaurant;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;

/**
 * Main Spring Boot Application Class for Grilli Restaurant Management System
 * 
 * This application provides a comprehensive restaurant management system
 * with features including:
 * - User authentication and authorization
 * - Menu management
 * - Order processing
 * - Table reservations
 * - Customer feedback system
 * - Admin dashboard
 * 
 * @author Abushahma736
 * @version 1.0.0
 * @since 2024
 */
@SpringBootApplication
@EnableJpaAuditing
public class GrilliRestaurantApplication {

    public static void main(String[] args) {
        SpringApplication.run(GrilliRestaurantApplication.class, args);
        System.out.println("🍽️ Grilli Restaurant Management System Started Successfully!");
        System.out.println("🌐 API Documentation: http://localhost:8080/swagger-ui.html");
        System.out.println("🔗 Health Check: http://localhost:8080/actuator/health");
    }
}
