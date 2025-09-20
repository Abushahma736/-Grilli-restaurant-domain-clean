package com.grilli.restaurant.repository;

import com.grilli.restaurant.entity.Role;
import com.grilli.restaurant.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * User Repository Interface
 * 
 * Provides data access methods for User entities using Spring Data JPA.
 * Extends JpaRepository to inherit basic CRUD operations and adds custom query methods.
 * 
 * @author Abushahma736
 * @version 1.0.0
 */
@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    
    /**
     * Find a user by email address
     * 
     * @param email the email address to search for
     * @return Optional containing the user if found, empty otherwise
     */
    Optional<User> findByEmail(String email);
    
    /**
     * Check if a user exists with the given email
     * 
     * @param email the email address to check
     * @return true if user exists, false otherwise
     */
    boolean existsByEmail(String email);
    
    /**
     * Find all users with a specific role
     * 
     * @param role the role to filter by
     * @return list of users with the specified role
     */
    List<User> findByRole(Role role);
    
    /**
     * Find all active users
     * 
     * @param isActive the active status to filter by
     * @return list of users with the specified active status
     */
    List<User> findByIsActive(Boolean isActive);
    
    /**
     * Find users by role and active status
     * 
     * @param role the role to filter by
     * @param isActive the active status to filter by
     * @return list of users matching both criteria
     */
    List<User> findByRoleAndIsActive(Role role, Boolean isActive);
    
    /**
     * Find users by first name containing the given string (case-insensitive)
     * 
     * @param firstName the first name pattern to search for
     * @return list of users matching the pattern
     */
    List<User> findByFirstNameContainingIgnoreCase(String firstName);
    
    /**
     * Find users by last name containing the given string (case-insensitive)
     * 
     * @param lastName the last name pattern to search for
     * @return list of users matching the pattern
     */
    List<User> findByLastNameContainingIgnoreCase(String lastName);
    
    /**
     * Find users by email containing the given string (case-insensitive)
     * 
     * @param email the email pattern to search for
     * @return list of users matching the pattern
     */
    List<User> findByEmailContainingIgnoreCase(String email);
    
    /**
     * Custom query to find users with orders
     * 
     * @return list of users who have placed orders
     */
    @Query("SELECT DISTINCT u FROM User u JOIN u.orders o")
    List<User> findUsersWithOrders();
    
    /**
     * Custom query to find users with reservations
     * 
     * @return list of users who have made reservations
     */
    @Query("SELECT DISTINCT u FROM User u JOIN u.reservations r")
    List<User> findUsersWithReservations();
    
    /**
     * Custom query to find users by search term (searches first name, last name, and email)
     * 
     * @param searchTerm the term to search for
     * @return list of users matching the search term
     */
    @Query("SELECT u FROM User u WHERE " +
           "LOWER(u.firstName) LIKE LOWER(CONCAT('%', :searchTerm, '%')) OR " +
           "LOWER(u.lastName) LIKE LOWER(CONCAT('%', :searchTerm, '%')) OR " +
           "LOWER(u.email) LIKE LOWER(CONCAT('%', :searchTerm, '%'))")
    List<User> findBySearchTerm(@Param("searchTerm") String searchTerm);
    
    /**
     * Custom query to count users by role
     * 
     * @param role the role to count
     * @return count of users with the specified role
     */
    @Query("SELECT COUNT(u) FROM User u WHERE u.role = :role")
    long countByRole(@Param("role") Role role);
    
    /**
     * Custom query to count active users
     * 
     * @return count of active users
     */
    @Query("SELECT COUNT(u) FROM User u WHERE u.isActive = true")
    long countActiveUsers();
}
