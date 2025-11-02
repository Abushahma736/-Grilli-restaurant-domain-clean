package com.grilli.restaurant.dto;

import com.grilli.restaurant.entity.OrderStatus;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

/**
 * DTO for order responses
 *
 * @author Abushahma736
 * @version 1.0.0
 */
public class OrderResponse {

    private Long id;
    private String customerName;
    private String tableNumber;
    private String contactPhone;
    private String deliveryAddress;
    private String specialInstructions;
    private BigDecimal totalAmount;
    private OrderStatus status;
    private LocalDateTime createdAt;
    private LocalDateTime estimatedDeliveryTime;
    private List<OrderItemResponse> orderItems;

    // Constructors
    public OrderResponse() {}

    public OrderResponse(Long id, String customerName, String tableNumber, String contactPhone, 
                        String deliveryAddress, String specialInstructions, BigDecimal totalAmount, 
                        OrderStatus status, LocalDateTime createdAt, LocalDateTime estimatedDeliveryTime, 
                        List<OrderItemResponse> orderItems) {
        this.id = id;
        this.customerName = customerName;
        this.tableNumber = tableNumber;
        this.contactPhone = contactPhone;
        this.deliveryAddress = deliveryAddress;
        this.specialInstructions = specialInstructions;
        this.totalAmount = totalAmount;
        this.status = status;
        this.createdAt = createdAt;
        this.estimatedDeliveryTime = estimatedDeliveryTime;
        this.orderItems = orderItems;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }

    public String getTableNumber() {
        return tableNumber;
    }

    public void setTableNumber(String tableNumber) {
        this.tableNumber = tableNumber;
    }

    public String getContactPhone() {
        return contactPhone;
    }

    public void setContactPhone(String contactPhone) {
        this.contactPhone = contactPhone;
    }

    public String getDeliveryAddress() {
        return deliveryAddress;
    }

    public void setDeliveryAddress(String deliveryAddress) {
        this.deliveryAddress = deliveryAddress;
    }

    public String getSpecialInstructions() {
        return specialInstructions;
    }

    public void setSpecialInstructions(String specialInstructions) {
        this.specialInstructions = specialInstructions;
    }

    public BigDecimal getTotalAmount() {
        return totalAmount;
    }

    public void setTotalAmount(BigDecimal totalAmount) {
        this.totalAmount = totalAmount;
    }

    public OrderStatus getStatus() {
        return status;
    }

    public void setStatus(OrderStatus status) {
        this.status = status;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getEstimatedDeliveryTime() {
        return estimatedDeliveryTime;
    }

    public void setEstimatedDeliveryTime(LocalDateTime estimatedDeliveryTime) {
        this.estimatedDeliveryTime = estimatedDeliveryTime;
    }

    public List<OrderItemResponse> getOrderItems() {
        return orderItems;
    }

    public void setOrderItems(List<OrderItemResponse> orderItems) {
        this.orderItems = orderItems;
    }
}
