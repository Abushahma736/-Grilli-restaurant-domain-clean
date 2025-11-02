package com.grilli.restaurant.controller;

import com.grilli.restaurant.entity.*;
import com.grilli.restaurant.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;

import java.math.BigDecimal;
import java.util.*;

/**
 * Admin Controller for Restaurant Management System
 * 
 * Provides comprehensive admin functionality for managing:
 * - Orders and their status
 * - Reservations and bookings
 * - Menu items and categories
 * - User accounts and permissions
 * 
 * @author Abushahma736
 * @version 1.0.0
 */
@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = {"http://localhost:4200", "http://127.0.0.1:4200"}, maxAge = 3600)
public class AdminController {

    @Autowired
    private OrderRepository orderRepository;
    
    @Autowired
    private ReservationRepository reservationRepository;
    
    @Autowired
    private MenuItemRepository menuItemRepository;
    
    @Autowired
    private CategoryRepository categoryRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private FeedbackRepository feedbackRepository;
    
    @PersistenceContext
    private EntityManager entityManager;

    // ============== ORDER MANAGEMENT ==============
    
    /**
     * Get All Orders (Admin)
     */
    @GetMapping("/orders")
    public ResponseEntity<?> getAllOrders() {
        try {
            System.out.println("Admin orders endpoint called - returning real data from database");
            List<Order> orders = orderRepository.findAll();
            List<Map<String, Object>> orderList = new ArrayList<>();
            
            for (Order order : orders) {
                Map<String, Object> orderData = new HashMap<>();
                orderData.put("id", order.getId());
                orderData.put("customerName", order.getCustomerName());
                orderData.put("tableNumber", order.getTableNumber());
                orderData.put("contactPhone", order.getContactPhone());
                orderData.put("status", order.getStatus().toString());
                orderData.put("totalAmount", order.getTotalAmount());
                orderData.put("specialInstructions", order.getSpecialInstructions());
                orderData.put("deliveryAddress", order.getDeliveryAddress());
                orderData.put("createdAt", order.getCreatedAt());
                orderData.put("updatedAt", order.getUpdatedAt());
                orderList.add(orderData);
            }
            
            System.out.println("Returning " + orderList.size() + " real orders from database");
            return ResponseEntity.ok(orderList);
            
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error fetching orders: " + e.getMessage()));
        }
    }
    
    /**
     * Update Order Status (Admin)
     */
    @PutMapping("/orders/{id}/status")
    public ResponseEntity<?> updateOrderStatus(@PathVariable Long id, @RequestBody Map<String, String> statusRequest) {
        try {
            Optional<Order> orderOpt = orderRepository.findById(id);
            if (!orderOpt.isPresent()) {
                return ResponseEntity.notFound().build();
            }
            
            Order order = orderOpt.get();
            String newStatus = statusRequest.get("status");
            order.setStatus(OrderStatus.valueOf(newStatus));
            
            Order updatedOrder = orderRepository.save(order);
            return ResponseEntity.ok(updatedOrder);
            
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error updating order status: " + e.getMessage()));
        }
    }
    
    /**
     * Delete Order (Admin)
     */
    @DeleteMapping("/orders/{id}")
    public ResponseEntity<?> deleteOrder(@PathVariable Long id) {
        try {
            Optional<Order> orderOpt = orderRepository.findById(id);
            if (!orderOpt.isPresent()) {
                return ResponseEntity.notFound().build();
            }
            
            orderRepository.deleteById(id);
            return ResponseEntity.ok().body(Map.of("message", "Order deleted successfully"));
            
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error deleting order: " + e.getMessage()));
        }
    }
    
    // ============== RESERVATION MANAGEMENT ==============
    
    /**
     * Get All Reservations (Admin)
     */
    @GetMapping("/reservations")
    public ResponseEntity<?> getAllReservations() {
        try {
            System.out.println("Admin reservations endpoint called - returning real data from database");
            List<Reservation> reservations = reservationRepository.findAll();
            List<Map<String, Object>> reservationList = new ArrayList<>();
            
            for (Reservation reservation : reservations) {
                Map<String, Object> reservationData = new HashMap<>();
                reservationData.put("id", reservation.getId());
                reservationData.put("contactName", reservation.getContactName());
                reservationData.put("contactPhone", reservation.getContactPhone());
                reservationData.put("partySize", reservation.getPartySize());
                reservationData.put("reservationDate", reservation.getReservationDate());
                reservationData.put("specialRequests", reservation.getSpecialRequests());
                reservationData.put("status", reservation.getStatus().toString());
                reservationData.put("createdAt", reservation.getCreatedAt());
                reservationData.put("updatedAt", reservation.getUpdatedAt());
                reservationList.add(reservationData);
            }
            
            System.out.println("Returning " + reservationList.size() + " real reservations from database");
            return ResponseEntity.ok(reservationList);
            
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error fetching reservations: " + e.getMessage()));
        }
    }
    
    /**
     * Update Reservation Status (Admin)
     */
    @PutMapping("/reservations/{id}/status")
    public ResponseEntity<?> updateReservationStatus(@PathVariable Long id, @RequestBody Map<String, String> statusRequest) {
        try {
            Optional<Reservation> reservationOpt = reservationRepository.findById(id);
            if (!reservationOpt.isPresent()) {
                return ResponseEntity.notFound().build();
            }
            
            Reservation reservation = reservationOpt.get();
            String newStatus = statusRequest.get("status");
            reservation.setStatus(ReservationStatus.valueOf(newStatus));
            
            Reservation updatedReservation = reservationRepository.save(reservation);
            return ResponseEntity.ok(updatedReservation);
            
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error updating reservation status: " + e.getMessage()));
        }
    }
    
    /**
     * Delete Reservation (Admin)
     */
    @DeleteMapping("/reservations/{id}")
    public ResponseEntity<?> deleteReservation(@PathVariable Long id) {
        try {
            Optional<Reservation> reservationOpt = reservationRepository.findById(id);
            if (!reservationOpt.isPresent()) {
                return ResponseEntity.notFound().build();
            }
            
            reservationRepository.deleteById(id);
            return ResponseEntity.ok().body(Map.of("message", "Reservation deleted successfully"));
            
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error deleting reservation: " + e.getMessage()));
        }
    }
    
    // ============== MENU MANAGEMENT ==============
    
    /**
     * Get All Menu Items (Admin)
     */
    @GetMapping("/menu")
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
     * Create Menu Item (Admin)
     */
    @PostMapping("/menu")
    @Transactional
    public ResponseEntity<?> createMenuItem(@RequestBody Map<String, Object> menuItemData) {
        try {
            MenuItem menuItem = new MenuItem();
            menuItem.setName((String) menuItemData.get("name"));
            menuItem.setDescription((String) menuItemData.get("description"));
            menuItem.setPrice(new BigDecimal(menuItemData.get("price").toString()));
            menuItem.setImageUrl((String) menuItemData.get("imageUrl"));
            
            // Handle isAvailable - convert from Object to Boolean safely
            Object isAvailableObj = menuItemData.get("isAvailable");
            Boolean isAvailable = true; // default to true
            if (isAvailableObj != null) {
                if (isAvailableObj instanceof Boolean) {
                    isAvailable = (Boolean) isAvailableObj;
                } else if (isAvailableObj instanceof String) {
                    isAvailable = Boolean.parseBoolean((String) isAvailableObj);
                }
            }
            menuItem.setIsAvailable(isAvailable);
            
            // Set category - REQUIRED field, cannot be null
            Object categoryObj = menuItemData.get("category");
            String categoryName = null;
            
            if (categoryObj != null) {
                categoryName = categoryObj.toString().trim();
            }
            
            if (categoryName == null || categoryName.isEmpty()) {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(createErrorResponse("Category is required and cannot be empty"));
            }
            
            // Find or create category - MUST have a category before saving menu item
            Category category = null;
            
            // Step 1: Try exact match first
            Optional<Category> existingCategory = categoryRepository.findByName(categoryName);
            if (existingCategory.isPresent()) {
                category = existingCategory.get();
                System.out.println("Found existing category: " + category.getName() + " (ID: " + category.getId() + ")");
            }
            
            // Step 2: If not found, try case-insensitive search
            if (category == null) {
                List<Category> allCategories = categoryRepository.findAll();
                for (Category cat : allCategories) {
                    if (cat.getName() != null && cat.getName().equalsIgnoreCase(categoryName)) {
                        category = cat;
                        System.out.println("Found category (case-insensitive): " + category.getName() + " (ID: " + category.getId() + ")");
                        break;
                    }
                }
            }
            
            // Step 3: If still not found, create new category
            if (category == null) {
                try {
                    Category newCategory = new Category();
                    newCategory.setName(categoryName);
                    newCategory.setDescription("Auto-created category");
                    newCategory.setIsActive(true);
                    
                    // Save category first
                    category = categoryRepository.save(newCategory);
                    
                    System.out.println("Created new category: " + category.getName() + " (ID: " + category.getId() + ")");
                    
                } catch (Exception e) {
                    // If creation fails (e.g., duplicate), try to find again
                    System.out.println("Category creation failed, trying to find existing: " + e.getMessage());
                    e.printStackTrace();
                    
                    existingCategory = categoryRepository.findByName(categoryName);
                    if (existingCategory.isPresent()) {
                        category = existingCategory.get();
                    } else {
                        // Final attempt: case-insensitive search
                        List<Category> allCategories = categoryRepository.findAll();
                        for (Category cat : allCategories) {
                            if (cat.getName() != null && cat.getName().equalsIgnoreCase(categoryName)) {
                                category = cat;
                                break;
                            }
                        }
                    }
                    
                    if (category == null) {
                        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                            .body(createErrorResponse("Failed to create or find category: " + e.getMessage()));
                    }
                }
            }
            
            // At this point, category is guaranteed to exist and have an ID
            System.out.println("Category found/created - ID: " + category.getId() + ", Name: " + category.getName());
            
            // CRITICAL: Force flush category first to ensure it's persisted in the database
            if (category.getId() == null) {
                category = categoryRepository.save(category);
            }
            entityManager.flush(); // Ensure category is written to database
            
            // Re-fetch category to ensure it's in managed state for this transaction
            Long categoryId = category.getId();
            Category finalCategory = entityManager.find(Category.class, categoryId);
            
            // If not found in persistence context, get from repository and merge
            if (finalCategory == null) {
                finalCategory = categoryRepository.findById(categoryId)
                    .orElseThrow(() -> new RuntimeException("Category with ID " + categoryId + " not found"));
                finalCategory = entityManager.merge(finalCategory);
                entityManager.flush();
            }
            
            System.out.println("Category ready for use - ID: " + finalCategory.getId());
            
            // CRITICAL: Set category on menu item BEFORE persist
            menuItem.setCategory(finalCategory);
            
            // Verify category is set
            if (menuItem.getCategory() == null || menuItem.getCategory().getId() == null) {
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(createErrorResponse("Failed to set category on menu item. Category ID was: " + finalCategory.getId()));
            }
            
            System.out.println("Menu item category set - Category ID: " + menuItem.getCategory().getId());
            System.out.println("Menu item before save - Category ID: " + menuItem.getCategory().getId());
            
            // CRITICAL: Use entityManager.persist() instead of repository.save()
            // This ensures the relationship is properly maintained in the persistence context
            entityManager.persist(menuItem);
            entityManager.flush(); // Force immediate INSERT
            
            // Now refresh to get the generated ID
            entityManager.refresh(menuItem);
            
            System.out.println("Menu item persisted and flushed - ID: " + menuItem.getId());
            
            // Get saved entity from repository to return full object
            MenuItem savedMenuItem = menuItemRepository.findById(menuItem.getId())
                .orElse(menuItem);
            
            // Final verification
            if (savedMenuItem.getCategory() == null || savedMenuItem.getCategory().getId() == null) {
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(createErrorResponse("Menu item saved but category is not set. Category ID was: " + finalCategory.getId()));
            }
            
            System.out.println("Menu item successfully created with ID: " + savedMenuItem.getId() + ", Category ID: " + savedMenuItem.getCategory().getId());
            return ResponseEntity.status(HttpStatus.CREATED).body(savedMenuItem);
            
        } catch (Exception e) {
            e.printStackTrace();
            System.out.println("EXCEPTION in createMenuItem:");
            System.out.println("Exception class: " + e.getClass().getName());
            System.out.println("Exception message: " + e.getMessage());
            if (e.getCause() != null) {
                System.out.println("Cause: " + e.getCause().getMessage());
                e.getCause().printStackTrace();
            }
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error creating menu item: " + e.getMessage() + 
                    (e.getCause() != null ? ". Cause: " + e.getCause().getMessage() : "")));
        }
    }
    
    /**
     * Update Menu Item (Admin)
     */
    @PutMapping("/menu/{id}")
    public ResponseEntity<?> updateMenuItem(@PathVariable Long id, @RequestBody Map<String, Object> menuItemData) {
        try {
            Optional<MenuItem> menuItemOpt = menuItemRepository.findById(id);
            if (!menuItemOpt.isPresent()) {
                return ResponseEntity.notFound().build();
            }
            
            MenuItem menuItem = menuItemOpt.get();
            menuItem.setName((String) menuItemData.get("name"));
            menuItem.setDescription((String) menuItemData.get("description"));
            menuItem.setPrice(new BigDecimal(menuItemData.get("price").toString()));
            menuItem.setImageUrl((String) menuItemData.get("imageUrl"));
            
            // Handle isAvailable - convert from Object to Boolean safely
            Object isAvailableObj = menuItemData.get("isAvailable");
            Boolean isAvailable = true; // default to true
            if (isAvailableObj != null) {
                if (isAvailableObj instanceof Boolean) {
                    isAvailable = (Boolean) isAvailableObj;
                } else if (isAvailableObj instanceof String) {
                    isAvailable = Boolean.parseBoolean((String) isAvailableObj);
                }
            }
            menuItem.setIsAvailable(isAvailable);
            
            // Update category - REQUIRED field, cannot be null
            String categoryName = (String) menuItemData.get("category");
            if (categoryName == null || categoryName.trim().isEmpty()) {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(createErrorResponse("Category is required and cannot be empty"));
            }
            
            categoryName = categoryName.trim();
            Category category = null;
            
            // First try to find existing category (case-insensitive search)
            Optional<Category> existingCategory = categoryRepository.findByName(categoryName);
            if (existingCategory.isPresent()) {
                category = existingCategory.get();
            } else {
                // Try case-insensitive search by checking all categories
                List<Category> allCategories = categoryRepository.findAll();
                for (Category cat : allCategories) {
                    if (cat.getName() != null && cat.getName().equalsIgnoreCase(categoryName)) {
                        category = cat;
                        break;
                    }
                }
            }
            
            // If still not found, create new category
            if (category == null) {
                try {
                    Category newCategory = new Category();
                    newCategory.setName(categoryName);
                    newCategory.setDescription("Auto-created category");
                    newCategory.setIsActive(true);
                    category = categoryRepository.save(newCategory);
                } catch (Exception e) {
                    // If creation fails (e.g., duplicate), try to find again
                    existingCategory = categoryRepository.findByName(categoryName);
                    if (existingCategory.isPresent()) {
                        category = existingCategory.get();
                    } else {
                        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                            .body(createErrorResponse("Failed to create or find category: " + e.getMessage()));
                    }
                }
            }
            
            // Ensure category is set before saving menu item
            if (category == null || category.getId() == null) {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(createErrorResponse("Category is invalid or could not be created"));
            }
            
            menuItem.setCategory(category);
            
            MenuItem updatedMenuItem = menuItemRepository.save(menuItem);
            return ResponseEntity.ok(updatedMenuItem);
            
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error updating menu item: " + e.getMessage()));
        }
    }
    
    /**
     * Delete Menu Item (Admin)
     */
    @DeleteMapping("/menu/{id}")
    public ResponseEntity<?> deleteMenuItem(@PathVariable Long id) {
        try {
            Optional<MenuItem> menuItemOpt = menuItemRepository.findById(id);
            if (!menuItemOpt.isPresent()) {
                return ResponseEntity.notFound().build();
            }
            
            menuItemRepository.deleteById(id);
            return ResponseEntity.ok().body(Map.of("message", "Menu item deleted successfully"));
            
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error deleting menu item: " + e.getMessage()));
        }
    }
    
    // ============== USER MANAGEMENT ==============
    
    /**
     * Get All Users (Admin)
     */
    @GetMapping("/users")
    public ResponseEntity<?> getAllUsers() {
        try {
            List<User> users = userRepository.findAll();
            List<Map<String, Object>> userList = new ArrayList<>();
            
            for (User user : users) {
                Map<String, Object> userData = new HashMap<>();
                userData.put("id", user.getId());
                userData.put("email", user.getEmail());
                userData.put("firstName", user.getFirstName());
                userData.put("lastName", user.getLastName());
                userData.put("phone", user.getPhone());
                userData.put("role", user.getRole().toString());
                userData.put("isActive", user.getIsActive());
                userData.put("createdAt", user.getCreatedAt());
                userData.put("updatedAt", user.getUpdatedAt());
                userList.add(userData);
            }
            
            return ResponseEntity.ok(userList);
            
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error fetching users: " + e.getMessage()));
        }
    }
    
    /**
     * Update User Status (Admin)
     */
    @PutMapping("/users/{id}/status")
    public ResponseEntity<?> updateUserStatus(@PathVariable Long id, @RequestBody Map<String, Boolean> statusRequest) {
        try {
            Optional<User> userOpt = userRepository.findById(id);
            if (!userOpt.isPresent()) {
                return ResponseEntity.notFound().build();
            }
            
            User user = userOpt.get();
            Boolean isActive = statusRequest.get("isActive");
            if (isActive != null) {
                user.setIsActive(isActive);
            }
            
            User updatedUser = userRepository.save(user);
            return ResponseEntity.ok(updatedUser);
            
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error updating user status: " + e.getMessage()));
        }
    }
    
    /**
     * Delete User (Admin)
     */
    @DeleteMapping("/users/{id}")
    public ResponseEntity<?> deleteUser(@PathVariable Long id) {
        try {
            Optional<User> userOpt = userRepository.findById(id);
            if (!userOpt.isPresent()) {
                return ResponseEntity.notFound().build();
            }
            
            userRepository.deleteById(id);
            return ResponseEntity.ok().body(Map.of("message", "User deleted successfully"));
            
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error deleting user: " + e.getMessage()));
        }
    }
    
    // ============== FEEDBACK MANAGEMENT ==============
    
    /**
     * Get All Feedback (Admin)
     */
    @GetMapping("/feedback")
    public ResponseEntity<?> getAllFeedback() {
        try {
            System.out.println("Admin feedback endpoint called - returning real data from database");
            List<Feedback> feedbacks = feedbackRepository.findAll();
            List<Map<String, Object>> feedbackList = new ArrayList<>();
            
            for (Feedback feedback : feedbacks) {
                Map<String, Object> feedbackData = new HashMap<>();
                feedbackData.put("id", feedback.getId());
                feedbackData.put("rating", feedback.getRating());
                feedbackData.put("comment", feedback.getComment());
                feedbackData.put("subject", feedback.getSubject());
                feedbackData.put("status", feedback.getStatus().toString());
                feedbackData.put("isPublic", feedback.getIsPublic());
                feedbackData.put("createdAt", feedback.getCreatedAt());
                feedbackData.put("updatedAt", feedback.getUpdatedAt());
                
                // Add user info if available
                if (feedback.getUser() != null) {
                    feedbackData.put("userName", feedback.getUser().getFirstName() + " " + feedback.getUser().getLastName());
                    feedbackData.put("userEmail", feedback.getUser().getEmail());
                }
                
                feedbackList.add(feedbackData);
            }
            
            System.out.println("Returning " + feedbackList.size() + " feedback items from database");
            return ResponseEntity.ok(feedbackList);
            
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error fetching feedback: " + e.getMessage()));
        }
    }
    
    /**
     * Update Feedback Status (Admin)
     */
    @PutMapping("/feedback/{id}/status")
    public ResponseEntity<?> updateFeedbackStatus(@PathVariable Long id, @RequestBody Map<String, String> statusRequest) {
        try {
            Optional<Feedback> feedbackOpt = feedbackRepository.findById(id);
            if (!feedbackOpt.isPresent()) {
                return ResponseEntity.notFound().build();
            }
            
            Feedback feedback = feedbackOpt.get();
            String newStatus = statusRequest.get("status");
            feedback.setStatus(FeedbackStatus.valueOf(newStatus));
            
            // If approved, make it public
            if (newStatus.equals("APPROVED")) {
                feedback.setIsPublic(true);
            }
            
            Feedback updatedFeedback = feedbackRepository.save(feedback);
            return ResponseEntity.ok(updatedFeedback);
            
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error updating feedback status: " + e.getMessage()));
        }
    }
    
    /**
     * Delete Feedback (Admin)
     */
    @DeleteMapping("/feedback/{id}")
    public ResponseEntity<?> deleteFeedback(@PathVariable Long id) {
        try {
            Optional<Feedback> feedbackOpt = feedbackRepository.findById(id);
            if (!feedbackOpt.isPresent()) {
                return ResponseEntity.notFound().build();
            }
            
            feedbackRepository.deleteById(id);
            return ResponseEntity.ok().body(Map.of("message", "Feedback deleted successfully"));
            
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error deleting feedback: " + e.getMessage()));
        }
    }
    
    // ============== HELPER METHODS ==============
    
    private Map<String, String> createErrorResponse(String message) {
        Map<String, String> response = new HashMap<>();
        response.put("error", message);
        return response;
    }
}