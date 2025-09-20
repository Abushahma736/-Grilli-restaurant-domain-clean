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
 * Reservation Controller for Grilli Restaurant Management System
 * 
 * Handles reservation-related endpoints including booking, retrieval, and management.
 * Demonstrates Spring Boot REST controller with validation and business logic.
 * 
 * @author Abushahma736
 * @version 1.0.0
 */
@RestController
@RequestMapping("/api/reservations")
@CrossOrigin(origins = "*", maxAge = 3600)
public class ReservationController {
    
    @Autowired
    private ReservationRepository reservationRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    /**
     * Create New Reservation
     * 
     * @param request Reservation creation request
     * @return ResponseEntity with created reservation
     */
    @PostMapping
    public ResponseEntity<?> createReservation(@Valid @RequestBody CreateReservationRequest request) {
        try {
            // Get current user
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            String email = authentication.getName();
            User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
            
            // Validate reservation date (must be in the future)
            if (request.getReservationDate().isBefore(LocalDateTime.now())) {
                return ResponseEntity.badRequest()
                    .body(createErrorResponse("Reservation date must be in the future!"));
            }
            
            // Check for existing reservation at the same time
            List<Reservation> existingReservations = reservationRepository.findByReservationDateBetween(
                request.getReservationDate().minusHours(1),
                request.getReservationDate().plusHours(1)
            );
            
            if (!existingReservations.isEmpty()) {
                return ResponseEntity.badRequest()
                    .body(createErrorResponse("Time slot is not available. Please choose a different time."));
            }
            
            // Create new reservation
            Reservation reservation = new Reservation();
            reservation.setUser(user);
            reservation.setReservationDate(request.getReservationDate());
            reservation.setPartySize(request.getPartySize());
            reservation.setSpecialRequests(request.getSpecialRequests());
            reservation.setContactName(request.getContactName());
            reservation.setContactPhone(request.getContactPhone());
            reservation.setStatus(ReservationStatus.PENDING);
            
            Reservation savedReservation = reservationRepository.save(reservation);
            return ResponseEntity.status(HttpStatus.CREATED).body(savedReservation);
            
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error creating reservation: " + e.getMessage()));
        }
    }
    
    /**
     * Get User's Reservations
     * 
     * @return ResponseEntity with user's reservations
     */
    @GetMapping
    public ResponseEntity<?> getUserReservations() {
        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            String email = authentication.getName();
            User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
            
            List<Reservation> reservations = reservationRepository.findByUser(user);
            return ResponseEntity.ok(reservations);
            
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error fetching reservations: " + e.getMessage()));
        }
    }
    
    /**
     * Get Reservation by ID
     * 
     * @param id Reservation ID
     * @return ResponseEntity with reservation details
     */
    @GetMapping("/{id}")
    public ResponseEntity<?> getReservationById(@PathVariable Long id) {
        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            String email = authentication.getName();
            User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
            
            Optional<Reservation> reservation = reservationRepository.findById(id);
            if (!reservation.isPresent()) {
                return ResponseEntity.notFound().build();
            }
            
            // Check if user owns this reservation or is admin
            if (!reservation.get().getUser().getId().equals(user.getId()) && !user.getRole().equals(Role.ADMIN)) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(createErrorResponse("Access denied! You can only view your own reservations."));
            }
            
            return ResponseEntity.ok(reservation.get());
            
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error fetching reservation: " + e.getMessage()));
        }
    }
    
    /**
     * Update Reservation
     * 
     * @param id Reservation ID
     * @param request Reservation update request
     * @return ResponseEntity with updated reservation
     */
    @PutMapping("/{id}")
    public ResponseEntity<?> updateReservation(@PathVariable Long id, 
                                             @Valid @RequestBody UpdateReservationRequest request) {
        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            String email = authentication.getName();
            User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
            
            Optional<Reservation> reservationOpt = reservationRepository.findById(id);
            if (!reservationOpt.isPresent()) {
                return ResponseEntity.notFound().build();
            }
            
            Reservation reservation = reservationOpt.get();
            
            // Check if user owns this reservation
            if (!reservation.getUser().getId().equals(user.getId()) && !user.getRole().equals(Role.ADMIN)) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(createErrorResponse("Access denied! You can only update your own reservations."));
            }
            
            // Validate reservation date if provided
            if (request.getReservationDate() != null) {
                if (request.getReservationDate().isBefore(LocalDateTime.now())) {
                    return ResponseEntity.badRequest()
                        .body(createErrorResponse("Reservation date must be in the future!"));
                }
                reservation.setReservationDate(request.getReservationDate());
            }
            
            if (request.getPartySize() != null) {
                reservation.setPartySize(request.getPartySize());
            }
            if (request.getSpecialRequests() != null) {
                reservation.setSpecialRequests(request.getSpecialRequests());
            }
            if (request.getContactName() != null) {
                reservation.setContactName(request.getContactName());
            }
            if (request.getContactPhone() != null) {
                reservation.setContactPhone(request.getContactPhone());
            }
            
            Reservation updatedReservation = reservationRepository.save(reservation);
            return ResponseEntity.ok(updatedReservation);
            
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error updating reservation: " + e.getMessage()));
        }
    }
    
    /**
     * Cancel Reservation
     * 
     * @param id Reservation ID
     * @return ResponseEntity with success message
     */
    @PutMapping("/{id}/cancel")
    public ResponseEntity<?> cancelReservation(@PathVariable Long id) {
        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            String email = authentication.getName();
            User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
            
            Optional<Reservation> reservationOpt = reservationRepository.findById(id);
            if (!reservationOpt.isPresent()) {
                return ResponseEntity.notFound().build();
            }
            
            Reservation reservation = reservationOpt.get();
            
            // Check if user owns this reservation
            if (!reservation.getUser().getId().equals(user.getId()) && !user.getRole().equals(Role.ADMIN)) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(createErrorResponse("Access denied! You can only cancel your own reservations."));
            }
            
            // Only allow cancellation if reservation is pending or confirmed
            if (!reservation.getStatus().equals(ReservationStatus.PENDING) && 
                !reservation.getStatus().equals(ReservationStatus.CONFIRMED)) {
                return ResponseEntity.badRequest()
                    .body(createErrorResponse("Reservation cannot be cancelled at this stage."));
            }
            
            reservation.setStatus(ReservationStatus.CANCELLED);
            reservationRepository.save(reservation);
            
            return ResponseEntity.ok(createSuccessResponse("Reservation cancelled successfully!"));
            
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error cancelling reservation: " + e.getMessage()));
        }
    }
    
    /**
     * Get All Reservations (Admin Only)
     * 
     * @return ResponseEntity with all reservations
     */
    @GetMapping("/admin/all")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> getAllReservations() {
        try {
            List<Reservation> reservations = reservationRepository.findAll();
            return ResponseEntity.ok(reservations);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error fetching all reservations: " + e.getMessage()));
        }
    }
    
    /**
     * Get Upcoming Reservations (Admin Only)
     * 
     * @return ResponseEntity with upcoming reservations
     */
    @GetMapping("/admin/upcoming")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> getUpcomingReservations() {
        try {
            List<Reservation> upcomingReservations = reservationRepository.findUpcomingReservations(LocalDateTime.now());
            return ResponseEntity.ok(upcomingReservations);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error fetching upcoming reservations: " + e.getMessage()));
        }
    }
    
    /**
     * Get Reservations by Status (Admin Only)
     * 
     * @param status Reservation status
     * @return ResponseEntity with reservations by status
     */
    @GetMapping("/admin/status/{status}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> getReservationsByStatus(@PathVariable ReservationStatus status) {
        try {
            List<Reservation> reservations = reservationRepository.findByStatus(status);
            return ResponseEntity.ok(reservations);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error fetching reservations by status: " + e.getMessage()));
        }
    }
    
    /**
     * Update Reservation Status (Admin Only)
     * 
     * @param id Reservation ID
     * @param request Status update request
     * @return ResponseEntity with updated reservation
     */
    @PutMapping("/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> updateReservationStatus(@PathVariable Long id, 
                                                   @Valid @RequestBody UpdateReservationStatusRequest request) {
        try {
            Optional<Reservation> reservationOpt = reservationRepository.findById(id);
            if (!reservationOpt.isPresent()) {
                return ResponseEntity.notFound().build();
            }
            
            Reservation reservation = reservationOpt.get();
            reservation.setStatus(request.getStatus());
            
            Reservation updatedReservation = reservationRepository.save(reservation);
            return ResponseEntity.ok(updatedReservation);
            
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error updating reservation status: " + e.getMessage()));
        }
    }
    
    /**
     * Get Reservation Statistics (Admin Only)
     * 
     * @return ResponseEntity with reservation statistics
     */
    @GetMapping("/admin/statistics")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> getReservationStatistics() {
        try {
            Map<String, Object> statistics = new HashMap<>();
            
            // Count reservations by status
            statistics.put("totalReservations", reservationRepository.count());
            statistics.put("pendingReservations", reservationRepository.countByStatus(ReservationStatus.PENDING));
            statistics.put("confirmedReservations", reservationRepository.countByStatus(ReservationStatus.CONFIRMED));
            statistics.put("checkedInReservations", reservationRepository.countByStatus(ReservationStatus.CHECKED_IN));
            statistics.put("completedReservations", reservationRepository.countByStatus(ReservationStatus.COMPLETED));
            statistics.put("cancelledReservations", reservationRepository.countByStatus(ReservationStatus.CANCELLED));
            statistics.put("noShowReservations", reservationRepository.countByStatus(ReservationStatus.NO_SHOW));
            
            return ResponseEntity.ok(statistics);
            
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error fetching reservation statistics: " + e.getMessage()));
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
     * Create Reservation Request DTO
     */
    public static class CreateReservationRequest {
        private LocalDateTime reservationDate;
        private Integer partySize;
        private String specialRequests;
        private String contactName;
        private String contactPhone;
        
        // Getters and Setters
        public LocalDateTime getReservationDate() { return reservationDate; }
        public void setReservationDate(LocalDateTime reservationDate) { this.reservationDate = reservationDate; }
        
        public Integer getPartySize() { return partySize; }
        public void setPartySize(Integer partySize) { this.partySize = partySize; }
        
        public String getSpecialRequests() { return specialRequests; }
        public void setSpecialRequests(String specialRequests) { this.specialRequests = specialRequests; }
        
        public String getContactName() { return contactName; }
        public void setContactName(String contactName) { this.contactName = contactName; }
        
        public String getContactPhone() { return contactPhone; }
        public void setContactPhone(String contactPhone) { this.contactPhone = contactPhone; }
    }
    
    /**
     * Update Reservation Request DTO
     */
    public static class UpdateReservationRequest {
        private LocalDateTime reservationDate;
        private Integer partySize;
        private String specialRequests;
        private String contactName;
        private String contactPhone;
        
        // Getters and Setters
        public LocalDateTime getReservationDate() { return reservationDate; }
        public void setReservationDate(LocalDateTime reservationDate) { this.reservationDate = reservationDate; }
        
        public Integer getPartySize() { return partySize; }
        public void setPartySize(Integer partySize) { this.partySize = partySize; }
        
        public String getSpecialRequests() { return specialRequests; }
        public void setSpecialRequests(String specialRequests) { this.specialRequests = specialRequests; }
        
        public String getContactName() { return contactName; }
        public void setContactName(String contactName) { this.contactName = contactName; }
        
        public String getContactPhone() { return contactPhone; }
        public void setContactPhone(String contactPhone) { this.contactPhone = contactPhone; }
    }
    
    /**
     * Update Reservation Status Request DTO
     */
    public static class UpdateReservationStatusRequest {
        private ReservationStatus status;
        
        // Getters and Setters
        public ReservationStatus getStatus() { return status; }
        public void setStatus(ReservationStatus status) { this.status = status; }
    }
}
