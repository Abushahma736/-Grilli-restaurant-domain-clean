package com.grilli.restaurant.dto;

import com.grilli.restaurant.entity.OrderStatus;
import java.time.LocalDateTime;

/**
 * DTO for updating order requests
 *
 * @author Abushahma736
 * @version 1.0.0
 */
public class UpdateOrderRequest {

    private OrderStatus status;
    private String specialInstructions;
    private String deliveryAddress;
    private String contactPhone;
    private LocalDateTime estimatedDeliveryTime;

    // Constructors
    public UpdateOrderRequest() {}

    public UpdateOrderRequest(OrderStatus status, String specialInstructions, 
                            String deliveryAddress, String contactPhone, 
                            LocalDateTime estimatedDeliveryTime) {
        this.status = status;
        this.specialInstructions = specialInstructions;
        this.deliveryAddress = deliveryAddress;
        this.contactPhone = contactPhone;
        this.estimatedDeliveryTime = estimatedDeliveryTime;
    }

    // Getters and Setters
    public OrderStatus getStatus() {
        return status;
    }

    public void setStatus(OrderStatus status) {
        this.status = status;
    }

    public String getSpecialInstructions() {
        return specialInstructions;
    }

    public void setSpecialInstructions(String specialInstructions) {
        this.specialInstructions = specialInstructions;
    }

    public String getDeliveryAddress() {
        return deliveryAddress;
    }

    public void setDeliveryAddress(String deliveryAddress) {
        this.deliveryAddress = deliveryAddress;
    }

    public String getContactPhone() {
        return contactPhone;
    }

    public void setContactPhone(String contactPhone) {
        this.contactPhone = contactPhone;
    }

    public LocalDateTime getEstimatedDeliveryTime() {
        return estimatedDeliveryTime;
    }

    public void setEstimatedDeliveryTime(LocalDateTime estimatedDeliveryTime) {
        this.estimatedDeliveryTime = estimatedDeliveryTime;
    }
}
