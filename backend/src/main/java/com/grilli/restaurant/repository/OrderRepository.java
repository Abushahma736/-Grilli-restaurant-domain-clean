package com.grilli.restaurant.repository;

import com.grilli.restaurant.entity.Order;
import com.grilli.restaurant.entity.OrderStatus;
import com.grilli.restaurant.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

/**
 * Order Repository Interface
 * 
 * Provides data access methods for Order entities using Spring Data JPA.
 * Includes custom queries for order management and analytics.
 * 
 * @author Abushahma736
 * @version 1.0.0
 */
@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {
    
    /**
     * Find all orders by user
     * 
     * @param user the user to filter by
     * @return list of orders for the specified user
     */
    List<Order> findByUser(User user);
    
    /**
     * Find all orders by status
     * 
     * @param status the order status to filter by
     * @return list of orders with the specified status
     */
    List<Order> findByStatus(OrderStatus status);
    
    /**
     * Find orders by user and status
     * 
     * @param user the user to filter by
     * @param status the order status to filter by
     * @return list of orders matching both criteria
     */
    List<Order> findByUserAndStatus(User user, OrderStatus status);
    
    /**
     * Find orders created between two dates
     * 
     * @param startDate the start date
     * @param endDate the end date
     * @return list of orders created within the date range
     */
    List<Order> findByCreatedAtBetween(LocalDateTime startDate, LocalDateTime endDate);
    
    /**
     * Find orders by total amount range
     * 
     * @param minAmount the minimum total amount
     * @param maxAmount the maximum total amount
     * @return list of orders within the amount range
     */
    List<Order> findByTotalAmountBetween(BigDecimal minAmount, BigDecimal maxAmount);
    
    /**
     * Find orders by user created between two dates
     * 
     * @param user the user to filter by
     * @param startDate the start date
     * @param endDate the end date
     * @return list of orders for the user within the date range
     */
    List<Order> findByUserAndCreatedAtBetween(User user, LocalDateTime startDate, LocalDateTime endDate);
    
    /**
     * Custom query to find recent orders
     * 
     * @param limit the maximum number of results to return
     * @return list of most recent orders
     */
    @Query("SELECT o FROM Order o ORDER BY o.createdAt DESC")
    List<Order> findRecentOrders(@Param("limit") int limit);
    
    /**
     * Custom query to find orders by status and date range
     * 
     * @param status the order status to filter by
     * @param startDate the start date
     * @param endDate the end date
     * @return list of orders matching the criteria
     */
    @Query("SELECT o FROM Order o WHERE o.status = :status AND o.createdAt BETWEEN :startDate AND :endDate")
    List<Order> findByStatusAndDateRange(@Param("status") OrderStatus status, 
                                       @Param("startDate") LocalDateTime startDate, 
                                       @Param("endDate") LocalDateTime endDate);
    
    /**
     * Custom query to calculate total revenue for a date range
     * 
     * @param startDate the start date
     * @param endDate the end date
     * @return total revenue for the specified date range
     */
    @Query("SELECT COALESCE(SUM(o.totalAmount), 0) FROM Order o WHERE o.status = 'DELIVERED' AND o.createdAt BETWEEN :startDate AND :endDate")
    BigDecimal calculateTotalRevenue(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    /**
     * Custom query to count orders by status
     * 
     * @param status the order status to count
     * @return count of orders with the specified status
     */
    @Query("SELECT COUNT(o) FROM Order o WHERE o.status = :status")
    long countByStatus(@Param("status") OrderStatus status);
    
    /**
     * Custom query to find top customers by order count
     * 
     * @param limit the maximum number of results to return
     * @return list of users with the most orders
     */
    @Query("SELECT o.user, COUNT(o) as orderCount FROM Order o GROUP BY o.user ORDER BY orderCount DESC")
    List<Object[]> findTopCustomersByOrderCount(@Param("limit") int limit);
    
    /**
     * Custom query to find orders requiring attention (pending or confirmed for too long)
     * 
     * @param thresholdTime the time threshold for old pending/confirmed orders
     * @return list of orders that may need attention
     */
    @Query("SELECT o FROM Order o WHERE (o.status = 'PENDING' OR o.status = 'CONFIRMED') AND o.createdAt < :thresholdTime")
    List<Order> findOrdersRequiringAttention(@Param("thresholdTime") LocalDateTime thresholdTime);
}
