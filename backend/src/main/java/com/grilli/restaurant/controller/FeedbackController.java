package com.grilli.restaurant.controller;

import com.grilli.restaurant.entity.*;
import com.grilli.restaurant.repository.*;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.*;

/**
 * Feedback Controller for Grilli Restaurant Management System
 * 
 * Handles feedback-related endpoints including submission, retrieval, and moderation.
 * Demonstrates Spring Boot REST controller with role-based access control.
 * 
 * @author Abushahma736
 * @version 1.0.0
 */
@RestController
@RequestMapping("/api/feedback")
@CrossOrigin(origins = {"http://localhost:4200", "http://127.0.0.1:4200"}, maxAge = 3600)
public class FeedbackController {
    
    @Autowired
    private FeedbackRepository feedbackRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private org.springframework.security.crypto.password.PasswordEncoder passwordEncoder;
    
    /**
     * Submit Feedback (Public - No Auth Required)
     * 
     * @param request Feedback submission request
     * @return ResponseEntity with submitted feedback
     */
    @PostMapping
    public ResponseEntity<?> submitFeedback(@RequestBody Map<String, Object> request) {
        try {
            System.out.println("=== FEEDBACK SUBMISSION ===");
            System.out.println("Request received: " + request);
            
            // Get or create default customer user
            User user = userRepository.findByEmail("customer@grilli.com")
                .orElseGet(() -> {
                    System.out.println("Creating default customer user for feedback");
                    User defaultUser = new User();
                    defaultUser.setUsername("customer_default");
                    defaultUser.setEmail("customer@grilli.com");
                    defaultUser.setPassword(passwordEncoder.encode("customer123"));
                    defaultUser.setFirstName("Customer");
                    defaultUser.setLastName("User");
                    defaultUser.setPhone("1234567890");
                    defaultUser.setRole(Role.CUSTOMER);
                    defaultUser.setIsActive(true);
                    return userRepository.save(defaultUser);
                });
            
            // Create new feedback
            Feedback feedback = new Feedback();
            feedback.setUser(user);
            feedback.setRating((Integer) request.get("rating"));
            feedback.setComment((String) request.get("comment"));
            feedback.setSubject((String) request.get("subject"));
            feedback.setStatus(FeedbackStatus.PENDING);
            feedback.setIsPublic(false);
            
            // Save feedback to database
            Feedback savedFeedback = feedbackRepository.save(feedback);
            System.out.println("Feedback saved to database with ID: " + savedFeedback.getId());
            
            // Create response
            Map<String, Object> response = new HashMap<>();
            response.put("id", savedFeedback.getId());
            response.put("status", "SUCCESS");
            response.put("message", "Feedback submitted successfully! Thank you for your review.");
            response.put("rating", savedFeedback.getRating());
            response.put("subject", savedFeedback.getSubject());
            response.put("feedbackStatus", savedFeedback.getStatus().toString());
            response.put("timestamp", LocalDateTime.now());
            
            System.out.println("Feedback submission completed successfully! ID: " + savedFeedback.getId());
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
            
        } catch (Exception e) {
            e.printStackTrace();
            System.err.println("Error in feedback submission: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error submitting feedback: " + e.getMessage()));
        }
    }
    
    /**
     * Submit Feedback (Authenticated)
     * 
     * @param request Feedback submission request
     * @return ResponseEntity with submitted feedback
     */
    @PostMapping("/submit")
    public ResponseEntity<?> submitFeedbackAuth(@Valid @RequestBody SubmitFeedbackRequest request) {
        try {
            // Get current user
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            String email = authentication.getName();
            User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
            
            // Create new feedback
            Feedback feedback = new Feedback();
            feedback.setUser(user);
            feedback.setRating(request.getRating());
            feedback.setComment(request.getComment());
            feedback.setSubject(request.getSubject());
            feedback.setStatus(FeedbackStatus.PENDING);
            feedback.setIsPublic(false);
            
            Feedback savedFeedback = feedbackRepository.save(feedback);
            return ResponseEntity.status(HttpStatus.CREATED).body(savedFeedback);
            
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error submitting feedback: " + e.getMessage()));
        }
    }
    
    /**
     * Get Public Feedback
     * 
     * @return ResponseEntity with public approved feedback
     */
    @GetMapping("/public")
    public ResponseEntity<?> getPublicFeedback() {
        try {
            List<Feedback> publicFeedback = feedbackRepository.findPublicApprovedFeedbacks();
            return ResponseEntity.ok(publicFeedback);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error fetching public feedback: " + e.getMessage()));
        }
    }
    
    /**
     * Get User's Feedback
     * 
     * @return ResponseEntity with user's feedback
     */
    @GetMapping("/my")
    public ResponseEntity<?> getUserFeedback() {
        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            String email = authentication.getName();
            User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
            
            List<Feedback> userFeedback = feedbackRepository.findByUser(user);
            return ResponseEntity.ok(userFeedback);
            
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error fetching user feedback: " + e.getMessage()));
        }
    }
    
    /**
     * Get Feedback by ID
     * 
     * @param id Feedback ID
     * @return ResponseEntity with feedback details
     */
    @GetMapping("/{id}")
    public ResponseEntity<?> getFeedbackById(@PathVariable Long id) {
        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            String email = authentication.getName();
            User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
            
            Optional<Feedback> feedback = feedbackRepository.findById(id);
            if (!feedback.isPresent()) {
                return ResponseEntity.notFound().build();
            }
            
            // Check if user owns this feedback or is admin
            if (!feedback.get().getUser().getId().equals(user.getId()) && !user.getRole().equals(Role.ADMIN)) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(createErrorResponse("Access denied! You can only view your own feedback."));
            }
            
            return ResponseEntity.ok(feedback.get());
            
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error fetching feedback: " + e.getMessage()));
        }
    }
    
    /**
     * Update Feedback
     * 
     * @param id Feedback ID
     * @param request Feedback update request
     * @return ResponseEntity with updated feedback
     */
    @PutMapping("/{id}")
    public ResponseEntity<?> updateFeedback(@PathVariable Long id, 
                                          @Valid @RequestBody UpdateFeedbackRequest request) {
        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            String email = authentication.getName();
            User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
            
            Optional<Feedback> feedbackOpt = feedbackRepository.findById(id);
            if (!feedbackOpt.isPresent()) {
                return ResponseEntity.notFound().build();
            }
            
            Feedback feedback = feedbackOpt.get();
            
            // Check if user owns this feedback
            if (!feedback.getUser().getId().equals(user.getId()) && !user.getRole().equals(Role.ADMIN)) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(createErrorResponse("Access denied! You can only update your own feedback."));
            }
            
            // Only allow updates if feedback is pending
            if (!feedback.getStatus().equals(FeedbackStatus.PENDING)) {
                return ResponseEntity.badRequest()
                    .body(createErrorResponse("Feedback cannot be updated after moderation."));
            }
            
            if (request.getRating() != null) {
                feedback.setRating(request.getRating());
            }
            if (request.getComment() != null) {
                feedback.setComment(request.getComment());
            }
            if (request.getSubject() != null) {
                feedback.setSubject(request.getSubject());
            }
            
            Feedback updatedFeedback = feedbackRepository.save(feedback);
            return ResponseEntity.ok(updatedFeedback);
            
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error updating feedback: " + e.getMessage()));
        }
    }
    
    /**
     * Delete Feedback
     * 
     * @param id Feedback ID
     * @return ResponseEntity with success message
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteFeedback(@PathVariable Long id) {
        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            String email = authentication.getName();
            User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
            
            Optional<Feedback> feedback = feedbackRepository.findById(id);
            if (!feedback.isPresent()) {
                return ResponseEntity.notFound().build();
            }
            
            // Check if user owns this feedback
            if (!feedback.get().getUser().getId().equals(user.getId()) && !user.getRole().equals(Role.ADMIN)) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(createErrorResponse("Access denied! You can only delete your own feedback."));
            }
            
            feedbackRepository.deleteById(id);
            return ResponseEntity.ok(createSuccessResponse("Feedback deleted successfully!"));
            
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error deleting feedback: " + e.getMessage()));
        }
    }
    
    /**
     * Get All Feedback (Admin Only)
     * 
     * @return ResponseEntity with all feedback
     */
    @GetMapping("/admin/all")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> getAllFeedback() {
        try {
            List<Feedback> allFeedback = feedbackRepository.findAll();
            return ResponseEntity.ok(allFeedback);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error fetching all feedback: " + e.getMessage()));
        }
    }
    
    /**
     * Get Feedback by Status (Admin Only)
     * 
     * @param status Feedback status
     * @return ResponseEntity with feedback by status
     */
    @GetMapping("/admin/status/{status}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> getFeedbackByStatus(@PathVariable FeedbackStatus status) {
        try {
            List<Feedback> feedback = feedbackRepository.findByStatus(status);
            return ResponseEntity.ok(feedback);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error fetching feedback by status: " + e.getMessage()));
        }
    }
    
    /**
     * Approve Feedback (Admin Only)
     * 
     * @param id Feedback ID
     * @return ResponseEntity with updated feedback
     */
    @PutMapping("/admin/{id}/approve")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> approveFeedback(@PathVariable Long id, 
                                           @Valid @RequestBody ApproveFeedbackRequest request) {
        try {
            Optional<Feedback> feedbackOpt = feedbackRepository.findById(id);
            if (!feedbackOpt.isPresent()) {
                return ResponseEntity.notFound().build();
            }
            
            Feedback feedback = feedbackOpt.get();
            feedback.setStatus(request.getStatus());
            feedback.setIsPublic(request.getIsPublic());
            
            Feedback updatedFeedback = feedbackRepository.save(feedback);
            return ResponseEntity.ok(updatedFeedback);
            
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error approving feedback: " + e.getMessage()));
        }
    }
    
    /**
     * Delete Feedback (Admin Only)
     * 
     * @param id Feedback ID
     * @return ResponseEntity with success message
     */
    @DeleteMapping("/admin/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> deleteFeedbackAdmin(@PathVariable Long id) {
        try {
            Optional<Feedback> feedback = feedbackRepository.findById(id);
            if (!feedback.isPresent()) {
                return ResponseEntity.notFound().build();
            }
            
            feedbackRepository.deleteById(id);
            return ResponseEntity.ok(createSuccessResponse("Feedback deleted successfully!"));
            
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error deleting feedback: " + e.getMessage()));
        }
    }
    
    /**
     * Get Feedback Statistics (Admin Only)
     * 
     * @return ResponseEntity with feedback statistics
     */
    @GetMapping("/admin/statistics")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> getFeedbackStatistics() {
        try {
            Map<String, Object> statistics = new HashMap<>();
            
            // Count feedback by status
            statistics.put("totalFeedback", feedbackRepository.count());
            statistics.put("pendingFeedback", feedbackRepository.countByStatus(FeedbackStatus.PENDING));
            statistics.put("approvedFeedback", feedbackRepository.countByStatus(FeedbackStatus.APPROVED));
            statistics.put("rejectedFeedback", feedbackRepository.countByStatus(FeedbackStatus.REJECTED));
            statistics.put("flaggedFeedback", feedbackRepository.countByStatus(FeedbackStatus.FLAGGED));
            
            // Calculate average rating
            Double averageRating = feedbackRepository.calculateAverageRating();
            statistics.put("averageRating", averageRating != null ? averageRating : 0.0);
            
            // Count by rating
            for (int i = 1; i <= 5; i++) {
                statistics.put("rating" + i, feedbackRepository.countByRating(i));
            }
            
            return ResponseEntity.ok(statistics);
            
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error fetching feedback statistics: " + e.getMessage()));
        }
    }
    
    /**
     * Create error response
     */
    private Map<String, String> createErrorResponse(String message) {
        Map<String, String> response = new HashMap<>();
        response.put("error", message);
        return response;
    }
    
    /**
     * Create success response
     */
    private Map<String, String> createSuccessResponse(String message) {
        Map<String, String> response = new HashMap<>();
        response.put("message", message);
        return response;
    }
    
    /**
     * Submit Feedback Request DTO
     */
    public static class SubmitFeedbackRequest {
        private Integer rating;
        private String comment;
        private String subject;
        
        // Getters and Setters
        public Integer getRating() { return rating; }
        public void setRating(Integer rating) { this.rating = rating; }
        
        public String getComment() { return comment; }
        public void setComment(String comment) { this.comment = comment; }
        
        public String getSubject() { return subject; }
        public void setSubject(String subject) { this.subject = subject; }
    }
    
    /**
     * Update Feedback Request DTO
     */
    public static class UpdateFeedbackRequest {
        private Integer rating;
        private String comment;
        private String subject;
        
        // Getters and Setters
        public Integer getRating() { return rating; }
        public void setRating(Integer rating) { this.rating = rating; }
        
        public String getComment() { return comment; }
        public void setComment(String comment) { this.comment = comment; }
        
        public String getSubject() { return subject; }
        public void setSubject(String subject) { this.subject = subject; }
    }
    
    /**
     * Approve Feedback Request DTO
     */
    public static class ApproveFeedbackRequest {
        private FeedbackStatus status;
        private Boolean isPublic;
        
        // Getters and Setters
        public FeedbackStatus getStatus() { return status; }
        public void setStatus(FeedbackStatus status) { this.status = status; }
        
        public Boolean getIsPublic() { return isPublic; }
        public void setIsPublic(Boolean isPublic) { this.isPublic = isPublic; }
    }
}
