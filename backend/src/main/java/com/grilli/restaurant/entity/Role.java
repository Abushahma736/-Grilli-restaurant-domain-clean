package com.grilli.restaurant.entity;

/**
 * Role Enum for User Authorization
 * 
 * Defines the different roles available in the Grilli Restaurant Management System.
 * Used for role-based access control and authorization.
 * 
 * @author Abushahma736
 * @version 1.0.0
 */
public enum Role {
    /**
     * Regular customer role - can place orders, make reservations, submit feedback
     */
    CUSTOMER,
    
    /**
     * Administrator role - full access to all system features
     */
    ADMIN,
    
    /**
     * Staff role - limited administrative access
     */
    STAFF
}
