package com.grilli.restaurant.repository;

import com.grilli.restaurant.entity.Category;
import com.grilli.restaurant.entity.MenuItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;

/**
 * MenuItem Repository Interface
 * 
 * Provides data access methods for MenuItem entities using Spring Data JPA.
 * Includes custom queries for menu management and filtering.
 * 
 * @author Abushahma736
 * @version 1.0.0
 */
@Repository
public interface MenuItemRepository extends JpaRepository<MenuItem, Long> {
    
    /**
     * Find all menu items by category
     * 
     * @param category the category to filter by
     * @return list of menu items in the specified category
     */
    List<MenuItem> findByCategory(Category category);
    
    /**
     * Find all available menu items
     * 
     * @param isAvailable the availability status to filter by
     * @return list of available menu items
     */
    List<MenuItem> findByIsAvailable(Boolean isAvailable);
    
    /**
     * Find all featured menu items
     * 
     * @param isFeatured the featured status to filter by
     * @return list of featured menu items
     */
    List<MenuItem> findByIsFeatured(Boolean isFeatured);
    
    /**
     * Find menu items by category and availability
     * 
     * @param category the category to filter by
     * @param isAvailable the availability status to filter by
     * @return list of menu items matching both criteria
     */
    List<MenuItem> findByCategoryAndIsAvailable(Category category, Boolean isAvailable);
    
    /**
     * Find menu items by price range
     * 
     * @param minPrice the minimum price
     * @param maxPrice the maximum price
     * @return list of menu items within the price range
     */
    List<MenuItem> findByPriceBetween(BigDecimal minPrice, BigDecimal maxPrice);
    
    /**
     * Find menu items by name containing the given string (case-insensitive)
     * 
     * @param name the name pattern to search for
     * @return list of menu items matching the pattern
     */
    List<MenuItem> findByNameContainingIgnoreCase(String name);
    
    /**
     * Find menu items by description containing the given string (case-insensitive)
     * 
     * @param description the description pattern to search for
     * @return list of menu items matching the pattern
     */
    List<MenuItem> findByDescriptionContainingIgnoreCase(String description);
    
    /**
     * Custom query to find available and featured menu items
     * 
     * @return list of available featured menu items
     */
    @Query("SELECT m FROM MenuItem m WHERE m.isAvailable = true AND m.isFeatured = true")
    List<MenuItem> findAvailableFeaturedItems();
    
    /**
     * Custom query to search menu items by multiple criteria
     * 
     * @param searchTerm the term to search for in name and description
     * @return list of menu items matching the search criteria
     */
    @Query("SELECT m FROM MenuItem m WHERE " +
           "(LOWER(m.name) LIKE LOWER(CONCAT('%', :searchTerm, '%')) OR " +
           "LOWER(m.description) LIKE LOWER(CONCAT('%', :searchTerm, '%'))) AND " +
           "m.isAvailable = true")
    List<MenuItem> searchAvailableItems(@Param("searchTerm") String searchTerm);
    
    /**
     * Custom query to find menu items by category name
     * 
     * @param categoryName the category name to filter by
     * @return list of menu items in the specified category
     */
    @Query("SELECT m FROM MenuItem m JOIN m.category c WHERE c.name = :categoryName AND m.isAvailable = true")
    List<MenuItem> findByCategoryName(@Param("categoryName") String categoryName);
    
    /**
     * Custom query to find the most popular menu items (by order count)
     * 
     * @param limit the maximum number of results to return
     * @return list of most popular menu items
     */
    @Query("SELECT m FROM MenuItem m LEFT JOIN m.orderItems oi " +
           "GROUP BY m.id ORDER BY COUNT(oi.id) DESC")
    List<MenuItem> findMostPopularItems(@Param("limit") int limit);
    
    /**
     * Custom query to find menu items with preparation time within range
     * 
     * @param maxPreparationTime the maximum preparation time in minutes
     * @return list of menu items with preparation time within the range
     */
    @Query("SELECT m FROM MenuItem m WHERE m.preparationTime <= :maxPreparationTime AND m.isAvailable = true")
    List<MenuItem> findByMaxPreparationTime(@Param("maxPreparationTime") Integer maxPreparationTime);
}
