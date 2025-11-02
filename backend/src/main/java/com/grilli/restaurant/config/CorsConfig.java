package com.grilli.restaurant.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import org.springframework.lang.NonNull;
import java.util.Arrays;

/**
 * CORS Configuration for Grilli Restaurant Management System
 * 
 * Configures Cross-Origin Resource Sharing (CORS) settings to allow
 * frontend applications to communicate with the backend API.
 * 
 * @author Abushahma736
 * @version 1.0.0
 */
@Configuration
public class CorsConfig implements WebMvcConfigurer {

    /**
     * CORS Configuration Source Bean
     */
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        
        // Allow requests from frontend origins
        configuration.setAllowedOriginPatterns(Arrays.asList(
            "http://localhost:4200", // Angular dev server
            "http://localhost:4201", // Angular dev server (alternative port)
            "http://localhost:8000", // Alternative dev server
            "http://127.0.0.1:4200",
            "http://127.0.0.1:4201",
            "http://127.0.0.1:8000"
        ));
        
        // Allow specific HTTP methods
        configuration.setAllowedMethods(Arrays.asList(
            "GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"
        ));
        
        // Allow specific headers
        configuration.setAllowedHeaders(Arrays.asList(
            "Authorization",
            "Content-Type",
            "X-Requested-With",
            "Accept",
            "Origin",
            "Cache-Control",
            "X-File-Name"
        ));
        
        // Allow credentials
        configuration.setAllowCredentials(true);
        
        // Set max age for preflight requests
        configuration.setMaxAge(3600L);
        
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/api/**", configuration);
        
        return source;
    }

    /**
     * CORS Registry Configuration
     */
    @Override
    public void addCorsMappings(@NonNull CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOriginPatterns("http://localhost:4200", "http://localhost:4201", "http://localhost:8000", "http://127.0.0.1:4200", "http://127.0.0.1:4201", "http://127.0.0.1:8000")
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH")
                .allowedHeaders("*")
                .allowCredentials(true)
                .maxAge(3600);
                
        registry.addMapping("/health")
                .allowedOriginPatterns("http://localhost:4200", "http://localhost:4201", "http://localhost:8000", "http://127.0.0.1:4200", "http://127.0.0.1:4201", "http://127.0.0.1:8000")
                .allowedMethods("GET", "OPTIONS")
                .allowedHeaders("*")
                .maxAge(3600);
                
        registry.addMapping("/info")
                .allowedOriginPatterns("http://localhost:4200", "http://localhost:4201", "http://localhost:8000", "http://127.0.0.1:4200", "http://127.0.0.1:4201", "http://127.0.0.1:8000")
                .allowedMethods("GET", "OPTIONS")
                .allowedHeaders("*")
                .maxAge(3600);
    }
}
