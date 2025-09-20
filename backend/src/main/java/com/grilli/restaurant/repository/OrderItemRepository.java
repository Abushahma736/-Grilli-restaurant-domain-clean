package com.grilli.restaurant.repository;

import com.grilli.restaurant.entity.Order;
import com.grilli.restaurant.entity.OrderItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * OrderItem Repository Interface
 * 
 * Provides data access methods for OrderItem entities using Spring Data JPA.
 * 
 * @author Abushahma736
 * @version 1.0.0
 */
@Repository
public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {
    
    /**
     * Find all order items by order
     * 
     * @param order the order to filter by
     * @return list of order items for the specified order
     */
    List<OrderItem> findByOrder(Order order);
}
