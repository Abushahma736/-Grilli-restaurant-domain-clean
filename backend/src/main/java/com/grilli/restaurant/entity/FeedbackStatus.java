package com.grilli.restaurant.entity;

/**
 * Feedback Status Enum for Feedback Management
 * 
 * Defines the different states feedback can be in during its lifecycle
 * in the Grilli Restaurant Management System.
 * 
 * @author Abushahma736
 * @version 1.0.0
 */
public enum FeedbackStatus {
    /**
     * Feedback has been submitted and is awaiting moderation
     */
    PENDING,
    
    /**
     * Feedback has been approved and is visible to public
     */
    APPROVED,
    
    /**
     * Feedback has been rejected by moderators
     */
    REJECTED,
    
    /**
     * Feedback has been flagged for review
     */
    FLAGGED
}
