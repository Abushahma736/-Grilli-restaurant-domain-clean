package com.grilli.restaurant;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Minimal Spring Boot Application for Testing
 */
@SpringBootApplication
public class MinimalApplication {

    public static void main(String[] args) {
        System.setProperty("spring.profiles.active", "simple");
        SpringApplication.run(MinimalApplication.class, args);
    }
}
