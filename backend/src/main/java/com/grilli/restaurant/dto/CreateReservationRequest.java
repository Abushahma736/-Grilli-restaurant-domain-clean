package com.grilli.restaurant.dto;

import jakarta.validation.constraints.*;
import java.time.LocalDateTime;

/**
 * DTO for creating reservation requests
 * 
 * @author Abushahma736
 * @version 1.0.0
 */
public class CreateReservationRequest {
    
    @NotNull(message = "Reservation date is required")
    @Future(message = "Reservation date must be in the future")
    private LocalDateTime reservationDate;
    
    @NotNull(message = "Party size is required")
    @Min(value = 1, message = "Party size must be at least 1")
    @Max(value = 20, message = "Party size cannot exceed 20")
    private Integer partySize;
    
    @Size(max = 500, message = "Special requests must not exceed 500 characters")
    private String specialRequests;
    
    @Size(max = 50, message = "Contact name must not exceed 50 characters")
    private String contactName;
    
    @Size(max = 20, message = "Contact phone must not exceed 20 characters")
    private String contactPhone;
    
    // Constructors
    public CreateReservationRequest() {}
    
    public CreateReservationRequest(LocalDateTime reservationDate, Integer partySize, 
                                  String specialRequests, String contactName, String contactPhone) {
        this.reservationDate = reservationDate;
        this.partySize = partySize;
        this.specialRequests = specialRequests;
        this.contactName = contactName;
        this.contactPhone = contactPhone;
    }
    
    // Getters and Setters
    public LocalDateTime getReservationDate() {
        return reservationDate;
    }
    
    public void setReservationDate(LocalDateTime reservationDate) {
        this.reservationDate = reservationDate;
    }
    
    public Integer getPartySize() {
        return partySize;
    }
    
    public void setPartySize(Integer partySize) {
        this.partySize = partySize;
    }
    
    public String getSpecialRequests() {
        return specialRequests;
    }
    
    public void setSpecialRequests(String specialRequests) {
        this.specialRequests = specialRequests;
    }
    
    public String getContactName() {
        return contactName;
    }
    
    public void setContactName(String contactName) {
        this.contactName = contactName;
    }
    
    public String getContactPhone() {
        return contactPhone;
    }
    
    public void setContactPhone(String contactPhone) {
        this.contactPhone = contactPhone;
    }
}
