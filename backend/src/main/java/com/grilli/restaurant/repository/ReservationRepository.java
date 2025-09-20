package com.grilli.restaurant.repository;

import com.grilli.restaurant.entity.Reservation;
import com.grilli.restaurant.entity.ReservationStatus;
import com.grilli.restaurant.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

/**
 * Reservation Repository Interface
 * 
 * Provides data access methods for Reservation entities using Spring Data JPA.
 * 
 * @author Abushahma736
 * @version 1.0.0
 */
@Repository
public interface ReservationRepository extends JpaRepository<Reservation, Long> {
    
    List<Reservation> findByUser(User user);
    
    List<Reservation> findByStatus(ReservationStatus status);
    
    List<Reservation> findByReservationDateBetween(LocalDateTime startDate, LocalDateTime endDate);
    
    List<Reservation> findByUserAndStatus(User user, ReservationStatus status);
    
    @Query("SELECT r FROM Reservation r WHERE r.reservationDate >= :startDate ORDER BY r.reservationDate ASC")
    List<Reservation> findUpcomingReservations(@Param("startDate") LocalDateTime startDate);
    
    @Query("SELECT COUNT(r) FROM Reservation r WHERE r.status = :status")
    long countByStatus(@Param("status") ReservationStatus status);
}
