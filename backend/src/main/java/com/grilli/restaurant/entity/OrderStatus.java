package com.grilli.restaurant.entity;

/**
 * Order Status Enum for Order Management
 * 
 * Defines the different states an order can be in during its lifecycle
 * in the Grilli Restaurant Management System.
 * 
 * @author Abushahma736
 * @version 1.0.0
 */
public enum OrderStatus {
    /**
     * Order has been placed but not yet confirmed
     */
    PENDING,
    
    /**
     * Order has been confirmed and is being prepared
     */
    CONFIRMED,
    
    /**
     * Order is currently being prepared in the kitchen
     */
    PREPARING,
    
    /**
     * Order is ready for pickup or delivery
     */
    READY,
    
    /**
     * Order has been delivered or picked up
     */
    DELIVERED,
    
    /**
     * Order has been cancelled
     */
    CANCELLED
}
