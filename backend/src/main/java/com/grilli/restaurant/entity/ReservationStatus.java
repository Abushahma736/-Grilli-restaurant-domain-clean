package com.grilli.restaurant.entity;

/**
 * Reservation Status Enum for Reservation Management
 * 
 * Defines the different states a reservation can be in during its lifecycle
 * in the Grilli Restaurant Management System.
 * 
 * @author Abushahma736
 * @version 1.0.0
 */
public enum ReservationStatus {
    /**
     * Reservation request has been submitted and is awaiting confirmation
     */
    PENDING,
    
    /**
     * Reservation has been confirmed by the restaurant
     */
    CONFIRMED,
    
    /**
     * Customer has checked in for their reservation
     */
    CHECKED_IN,
    
    /**
     * Reservation has been completed
     */
    COMPLETED,
    
    /**
     * Reservation has been cancelled
     */
    CANCELLED,
    
    /**
     * Customer did not show up for their reservation
     */
    NO_SHOW
}
