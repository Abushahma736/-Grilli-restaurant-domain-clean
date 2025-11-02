package com.grilli.restaurant.dto;

import com.grilli.restaurant.entity.ReservationStatus;
import jakarta.validation.constraints.NotNull;

/**
 * DTO for updating reservation status requests
 * 
 * @author Abushahma736
 * @version 1.0.0
 */
public class UpdateReservationStatusRequest {
    
    @NotNull(message = "Status is required")
    private ReservationStatus status;
    
    // Constructors
    public UpdateReservationStatusRequest() {}
    
    public UpdateReservationStatusRequest(ReservationStatus status) {
        this.status = status;
    }
    
    // Getters and Setters
    public ReservationStatus getStatus() {
        return status;
    }
    
    public void setStatus(ReservationStatus status) {
        this.status = status;
    }
}
