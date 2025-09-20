package com.grilli.restaurant.controller;

import com.grilli.restaurant.entity.Category;
import com.grilli.restaurant.entity.MenuItem;
import com.grilli.restaurant.repository.CategoryRepository;
import com.grilli.restaurant.repository.MenuItemRepository;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

/**
 * Menu Controller for Grilli Restaurant Management System
 * 
 * Handles menu-related endpoints including categories and menu items.
 * Demonstrates Spring Boot REST controller with role-based access control.
 * 
 * @author Abushahma736
 * @version 1.0.0
 */
@RestController
@RequestMapping("/api/menu")
@CrossOrigin(origins = "*", maxAge = 3600)
public class MenuController {
    
    @Autowired
    private MenuItemRepository menuItemRepository;
    
    @Autowired
    private CategoryRepository categoryRepository;
    
    /**
     * Get All Menu Items
     * 
     * @return ResponseEntity with list of all menu items
     */
    @GetMapping
    public ResponseEntity<?> getAllMenuItems() {
        try {
            List<MenuItem> menuItems = menuItemRepository.findAll();
            return ResponseEntity.ok(menuItems);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error fetching menu items: " + e.getMessage()));
        }
    }
    
    /**
     * Get Available Menu Items
     * 
     * @return ResponseEntity with list of available menu items
     */
    @GetMapping("/available")
    public ResponseEntity<?> getAvailableMenuItems() {
        try {
            List<MenuItem> menuItems = menuItemRepository.findByIsAvailable(true);
            return ResponseEntity.ok(menuItems);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error fetching available menu items: " + e.getMessage()));
        }
    }
    
    /**
     * Get Featured Menu Items
     * 
     * @return ResponseEntity with list of featured menu items
     */
    @GetMapping("/featured")
    public ResponseEntity<?> getFeaturedMenuItems() {
        try {
            List<MenuItem> featuredItems = menuItemRepository.findByIsFeatured(true);
            return ResponseEntity.ok(featuredItems);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error fetching featured menu items: " + e.getMessage()));
        }
    }
    
    /**
     * Get Menu Item by ID
     * 
     * @param id Menu item ID
     * @return ResponseEntity with menu item details
     */
    @GetMapping("/{id}")
    public ResponseEntity<?> getMenuItemById(@PathVariable Long id) {
        try {
            Optional<MenuItem> menuItem = menuItemRepository.findById(id);
            if (menuItem.isPresent()) {
                return ResponseEntity.ok(menuItem.get());
            } else {
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error fetching menu item: " + e.getMessage()));
        }
    }
    
    /**
     * Search Menu Items
     * 
     * @param query Search query
     * @return ResponseEntity with search results
     */
    @GetMapping("/search")
    public ResponseEntity<?> searchMenuItems(@RequestParam String query) {
        try {
            List<MenuItem> results = menuItemRepository.searchAvailableItems(query);
            return ResponseEntity.ok(results);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error searching menu items: " + e.getMessage()));
        }
    }
    
    /**
     * Get Menu Items by Category
     * 
     * @param categoryId Category ID
     * @return ResponseEntity with menu items in category
     */
    @GetMapping("/category/{categoryId}")
    public ResponseEntity<?> getMenuItemsByCategory(@PathVariable Long categoryId) {
        try {
            Optional<Category> category = categoryRepository.findById(categoryId);
            if (category.isPresent()) {
                List<MenuItem> menuItems = menuItemRepository.findByCategoryAndIsAvailable(category.get(), true);
                return ResponseEntity.ok(menuItems);
            } else {
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error fetching menu items by category: " + e.getMessage()));
        }
    }
    
    /**
     * Create New Menu Item (Admin Only)
     * 
     * @param request Menu item creation request
     * @return ResponseEntity with created menu item
     */
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> createMenuItem(@Valid @RequestBody CreateMenuItemRequest request) {
        try {
            Optional<Category> category = categoryRepository.findById(request.getCategoryId());
            if (!category.isPresent()) {
                return ResponseEntity.badRequest()
                    .body(createErrorResponse("Category not found!"));
            }
            
            MenuItem menuItem = new MenuItem();
            menuItem.setName(request.getName());
            menuItem.setDescription(request.getDescription());
            menuItem.setPrice(request.getPrice());
            menuItem.setImageUrl(request.getImageUrl());
            menuItem.setIsAvailable(request.getIsAvailable());
            menuItem.setIsFeatured(request.getIsFeatured());
            menuItem.setPreparationTime(request.getPreparationTime());
            menuItem.setCategory(category.get());
            
            MenuItem savedMenuItem = menuItemRepository.save(menuItem);
            return ResponseEntity.status(HttpStatus.CREATED).body(savedMenuItem);
            
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error creating menu item: " + e.getMessage()));
        }
    }
    
    /**
     * Update Menu Item (Admin Only)
     * 
     * @param id Menu item ID
     * @param request Menu item update request
     * @return ResponseEntity with updated menu item
     */
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> updateMenuItem(@PathVariable Long id, 
                                          @Valid @RequestBody UpdateMenuItemRequest request) {
        try {
            Optional<MenuItem> menuItemOpt = menuItemRepository.findById(id);
            if (!menuItemOpt.isPresent()) {
                return ResponseEntity.notFound().build();
            }
            
            MenuItem menuItem = menuItemOpt.get();
            
            if (request.getName() != null) {
                menuItem.setName(request.getName());
            }
            if (request.getDescription() != null) {
                menuItem.setDescription(request.getDescription());
            }
            if (request.getPrice() != null) {
                menuItem.setPrice(request.getPrice());
            }
            if (request.getImageUrl() != null) {
                menuItem.setImageUrl(request.getImageUrl());
            }
            if (request.getIsAvailable() != null) {
                menuItem.setIsAvailable(request.getIsAvailable());
            }
            if (request.getIsFeatured() != null) {
                menuItem.setIsFeatured(request.getIsFeatured());
            }
            if (request.getPreparationTime() != null) {
                menuItem.setPreparationTime(request.getPreparationTime());
            }
            if (request.getCategoryId() != null) {
                Optional<Category> category = categoryRepository.findById(request.getCategoryId());
                if (category.isPresent()) {
                    menuItem.setCategory(category.get());
                }
            }
            
            MenuItem updatedMenuItem = menuItemRepository.save(menuItem);
            return ResponseEntity.ok(updatedMenuItem);
            
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error updating menu item: " + e.getMessage()));
        }
    }
    
    /**
     * Delete Menu Item (Admin Only)
     * 
     * @param id Menu item ID
     * @return ResponseEntity with success message
     */
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> deleteMenuItem(@PathVariable Long id) {
        try {
            Optional<MenuItem> menuItem = menuItemRepository.findById(id);
            if (!menuItem.isPresent()) {
                return ResponseEntity.notFound().build();
            }
            
            menuItemRepository.deleteById(id);
            return ResponseEntity.ok(createSuccessResponse("Menu item deleted successfully!"));
            
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error deleting menu item: " + e.getMessage()));
        }
    }
    
    /**
     * Get All Categories
     * 
     * @return ResponseEntity with list of all categories
     */
    @GetMapping("/categories")
    public ResponseEntity<?> getAllCategories() {
        try {
            List<Category> categories = categoryRepository.findByIsActive(true);
            return ResponseEntity.ok(categories);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error fetching categories: " + e.getMessage()));
        }
    }
    
    /**
     * Create New Category (Admin Only)
     * 
     * @param request Category creation request
     * @return ResponseEntity with created category
     */
    @PostMapping("/categories")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> createCategory(@Valid @RequestBody CreateCategoryRequest request) {
        try {
            if (categoryRepository.existsByName(request.getName())) {
                return ResponseEntity.badRequest()
                    .body(createErrorResponse("Category name already exists!"));
            }
            
            Category category = new Category();
            category.setName(request.getName());
            category.setDescription(request.getDescription());
            category.setIsActive(true);
            
            Category savedCategory = categoryRepository.save(category);
            return ResponseEntity.status(HttpStatus.CREATED).body(savedCategory);
            
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error creating category: " + e.getMessage()));
        }
    }
    
    /**
     * Create error response
     */
    private Map<String, String> createErrorResponse(String message) {
        Map<String, String> response = new HashMap<>();
        response.put("error", message);
        return response;
    }
    
    /**
     * Create success response
     */
    private Map<String, String> createSuccessResponse(String message) {
        Map<String, String> response = new HashMap<>();
        response.put("message", message);
        return response;
    }
    
    /**
     * Create Menu Item Request DTO
     */
    public static class CreateMenuItemRequest {
        private String name;
        private String description;
        private java.math.BigDecimal price;
        private String imageUrl;
        private Boolean isAvailable = true;
        private Boolean isFeatured = false;
        private Integer preparationTime;
        private Long categoryId;
        
        // Getters and Setters
        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
        
        public String getDescription() { return description; }
        public void setDescription(String description) { this.description = description; }
        
        public java.math.BigDecimal getPrice() { return price; }
        public void setPrice(java.math.BigDecimal price) { this.price = price; }
        
        public String getImageUrl() { return imageUrl; }
        public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
        
        public Boolean getIsAvailable() { return isAvailable; }
        public void setIsAvailable(Boolean isAvailable) { this.isAvailable = isAvailable; }
        
        public Boolean getIsFeatured() { return isFeatured; }
        public void setIsFeatured(Boolean isFeatured) { this.isFeatured = isFeatured; }
        
        public Integer getPreparationTime() { return preparationTime; }
        public void setPreparationTime(Integer preparationTime) { this.preparationTime = preparationTime; }
        
        public Long getCategoryId() { return categoryId; }
        public void setCategoryId(Long categoryId) { this.categoryId = categoryId; }
    }
    
    /**
     * Update Menu Item Request DTO
     */
    public static class UpdateMenuItemRequest {
        private String name;
        private String description;
        private java.math.BigDecimal price;
        private String imageUrl;
        private Boolean isAvailable;
        private Boolean isFeatured;
        private Integer preparationTime;
        private Long categoryId;
        
        // Getters and Setters
        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
        
        public String getDescription() { return description; }
        public void setDescription(String description) { this.description = description; }
        
        public java.math.BigDecimal getPrice() { return price; }
        public void setPrice(java.math.BigDecimal price) { this.price = price; }
        
        public String getImageUrl() { return imageUrl; }
        public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
        
        public Boolean getIsAvailable() { return isAvailable; }
        public void setIsAvailable(Boolean isAvailable) { this.isAvailable = isAvailable; }
        
        public Boolean getIsFeatured() { return isFeatured; }
        public void setIsFeatured(Boolean isFeatured) { this.isFeatured = isFeatured; }
        
        public Integer getPreparationTime() { return preparationTime; }
        public void setPreparationTime(Integer preparationTime) { this.preparationTime = preparationTime; }
        
        public Long getCategoryId() { return categoryId; }
        public void setCategoryId(Long categoryId) { this.categoryId = categoryId; }
    }
    
    /**
     * Create Category Request DTO
     */
    public static class CreateCategoryRequest {
        private String name;
        private String description;
        
        // Getters and Setters
        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
        
        public String getDescription() { return description; }
        public void setDescription(String description) { this.description = description; }
    }
}
