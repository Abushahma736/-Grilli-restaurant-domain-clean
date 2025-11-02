package com.grilli.restaurant;

// Test Application
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.RestController;

@SpringBootApplication
@RestController
public class TestApplication {

    public static void main(String[] args) {
        
        System.setProperty("server.port", "8080");
        System.setProperty("spring.profiles.active", "simple");
        SpringApplication.run(TestApplication.class, args);
    }



}
