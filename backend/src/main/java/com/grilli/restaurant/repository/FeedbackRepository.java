package com.grilli.restaurant.repository;

import com.grilli.restaurant.entity.Feedback;
import com.grilli.restaurant.entity.FeedbackStatus;
import com.grilli.restaurant.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Feedback Repository Interface
 * 
 * Provides data access methods for Feedback entities using Spring Data JPA.
 * 
 * @author Abushahma736
 * @version 1.0.0
 */
@Repository
public interface FeedbackRepository extends JpaRepository<Feedback, Long> {
    
    List<Feedback> findByUser(User user);
    
    List<Feedback> findByStatus(FeedbackStatus status);
    
    List<Feedback> findByIsPublic(Boolean isPublic);
    
    List<Feedback> findByRating(Integer rating);
    
    List<Feedback> findByUserAndStatus(User user, FeedbackStatus status);
    
    @Query("SELECT f FROM Feedback f WHERE f.status = 'APPROVED' AND f.isPublic = true ORDER BY f.createdAt DESC")
    List<Feedback> findPublicApprovedFeedbacks();
    
    @Query("SELECT AVG(f.rating) FROM Feedback f WHERE f.status = 'APPROVED'")
    Double calculateAverageRating();
    
    @Query("SELECT COUNT(f) FROM Feedback f WHERE f.status = :status")
    long countByStatus(@Param("status") FeedbackStatus status);
    
    @Query("SELECT COUNT(f) FROM Feedback f WHERE f.rating = :rating")
    long countByRating(@Param("rating") Integer rating);
}
