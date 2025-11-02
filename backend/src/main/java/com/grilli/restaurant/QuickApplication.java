package com.grilli.restaurant;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@SpringBootApplication
@RestController
public class QuickApplication {

    public static void main(String[] args) {
        System.setProperty("server.port", "8080");
        System.setProperty("spring.profiles.active", "simple");
        SpringApplication.run(QuickApplication.class, args);
        System.out.println("🍽️ Grilli Restaurant Backend - QUICK START!");
        System.out.println("🌐 Running on: http://localhost:8080");
        System.out.println("✅ API Health: http://localhost:8080/health");
    }

    @GetMapping("/health")
    public String health() {
        return "{\"status\":\"UP\",\"application\":\"Grilli Restaurant\",\"port\":8080}";
    }

}
