package com.grilli.restaurant.controller;

import com.grilli.restaurant.entity.*;
import com.grilli.restaurant.repository.*;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.util.*;

/**
 * Order Controller for Grilli Restaurant Management System
 * 
 * Handles order-related endpoints including order creation, retrieval, and management.
 * Demonstrates Spring Boot REST controller with authentication and authorization.
 * 
 * @author Abushahma736
 * @version 1.0.0
 */
@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "*", maxAge = 3600)
public class OrderController {
    
    @Autowired
    private OrderRepository orderRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private MenuItemRepository menuItemRepository;
    
    @Autowired
    private OrderItemRepository orderItemRepository;
    
    /**
     * Create New Order
     * 
     * @param request Order creation request
     * @return ResponseEntity with created order
     */
    @PostMapping
    public ResponseEntity<?> createOrder(@Valid @RequestBody CreateOrderRequest request) {
        try {
            // Get current user
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            String email = authentication.getName();
            User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
            
            // Create new order
            Order order = new Order();
            order.setUser(user);
            order.setSpecialInstructions(request.getSpecialInstructions());
            order.setDeliveryAddress(request.getDeliveryAddress());
            order.setContactPhone(request.getContactPhone());
            order.setStatus(OrderStatus.PENDING);
            order.setTotalAmount(BigDecimal.ZERO);
            
            // Calculate total amount and create order items
            BigDecimal totalAmount = BigDecimal.ZERO;
            List<OrderItem> orderItems = new ArrayList<>();
            
            for (CreateOrderItemRequest itemRequest : request.getOrderItems()) {
                MenuItem menuItem = menuItemRepository.findById(itemRequest.getMenuItemId())
                    .orElseThrow(() -> new RuntimeException("Menu item not found: " + itemRequest.getMenuItemId()));
                
                OrderItem orderItem = new OrderItem();
                orderItem.setOrder(order);
                orderItem.setMenuItem(menuItem);
                orderItem.setQuantity(itemRequest.getQuantity());
                orderItem.setUnitPrice(menuItem.getPrice());
                orderItem.setSpecialInstructions(itemRequest.getSpecialInstructions());
                orderItem.calculateTotalPrice();
                
                orderItems.add(orderItem);
                totalAmount = totalAmount.add(orderItem.getTotalPrice());
            }
            
            order.setTotalAmount(totalAmount);
            Order savedOrder = orderRepository.save(order);
            
            // Save order items
            for (OrderItem orderItem : orderItems) {
                orderItem.setOrder(savedOrder);
                orderItemRepository.save(orderItem);
            }
            
            // Set estimated delivery time (30 minutes from now)
            savedOrder.setEstimatedDeliveryTime(LocalDateTime.now().plusMinutes(30));
            orderRepository.save(savedOrder);
            
            return ResponseEntity.status(HttpStatus.CREATED).body(savedOrder);
            
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error creating order: " + e.getMessage()));
        }
    }
    
    /**
     * Get User's Orders
     * 
     * @return ResponseEntity with user's orders
     */
    @GetMapping
    public ResponseEntity<?> getUserOrders() {
        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            String email = authentication.getName();
            User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
            
            List<Order> orders = orderRepository.findByUser(user);
            return ResponseEntity.ok(orders);
            
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error fetching orders: " + e.getMessage()));
        }
    }
    
    /**
     * Get Order by ID
     * 
     * @param id Order ID
     * @return ResponseEntity with order details
     */
    @GetMapping("/{id}")
    public ResponseEntity<?> getOrderById(@PathVariable Long id) {
        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            String email = authentication.getName();
            User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
            
            Optional<Order> order = orderRepository.findById(id);
            if (!order.isPresent()) {
                return ResponseEntity.notFound().build();
            }
            
            // Check if user owns this order or is admin
            if (!order.get().getUser().getId().equals(user.getId()) && !user.getRole().equals(Role.ADMIN)) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(createErrorResponse("Access denied! You can only view your own orders."));
            }
            
            return ResponseEntity.ok(order.get());
            
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error fetching order: " + e.getMessage()));
        }
    }
    
    /**
     * Update Order Status (Admin Only)
     * 
     * @param id Order ID
     * @param request Order update request
     * @return ResponseEntity with updated order
     */
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> updateOrderStatus(@PathVariable Long id, 
                                             @Valid @RequestBody UpdateOrderRequest request) {
        try {
            Optional<Order> orderOpt = orderRepository.findById(id);
            if (!orderOpt.isPresent()) {
                return ResponseEntity.notFound().build();
            }
            
            Order order = orderOpt.get();
            
            if (request.getStatus() != null) {
                order.setStatus(request.getStatus());
            }
            if (request.getSpecialInstructions() != null) {
                order.setSpecialInstructions(request.getSpecialInstructions());
            }
            if (request.getDeliveryAddress() != null) {
                order.setDeliveryAddress(request.getDeliveryAddress());
            }
            if (request.getContactPhone() != null) {
                order.setContactPhone(request.getContactPhone());
            }
            if (request.getEstimatedDeliveryTime() != null) {
                order.setEstimatedDeliveryTime(request.getEstimatedDeliveryTime());
            }
            
            Order updatedOrder = orderRepository.save(order);
            return ResponseEntity.ok(updatedOrder);
            
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error updating order: " + e.getMessage()));
        }
    }
    
    /**
     * Cancel Order
     * 
     * @param id Order ID
     * @return ResponseEntity with success message
     */
    @PutMapping("/{id}/cancel")
    public ResponseEntity<?> cancelOrder(@PathVariable Long id) {
        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            String email = authentication.getName();
            User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
            
            Optional<Order> orderOpt = orderRepository.findById(id);
            if (!orderOpt.isPresent()) {
                return ResponseEntity.notFound().build();
            }
            
            Order order = orderOpt.get();
            
            // Check if user owns this order
            if (!order.getUser().getId().equals(user.getId())) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(createErrorResponse("Access denied! You can only cancel your own orders."));
            }
            
            // Only allow cancellation if order is pending or confirmed
            if (!order.getStatus().equals(OrderStatus.PENDING) && !order.getStatus().equals(OrderStatus.CONFIRMED)) {
                return ResponseEntity.badRequest()
                    .body(createErrorResponse("Order cannot be cancelled at this stage."));
            }
            
            order.setStatus(OrderStatus.CANCELLED);
            orderRepository.save(order);
            
            return ResponseEntity.ok(createSuccessResponse("Order cancelled successfully!"));
            
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error cancelling order: " + e.getMessage()));
        }
    }
    
    /**
     * Get All Orders (Admin Only)
     * 
     * @return ResponseEntity with all orders
     */
    @GetMapping("/admin/all")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> getAllOrders() {
        try {
            List<Order> orders = orderRepository.findAll();
            return ResponseEntity.ok(orders);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error fetching all orders: " + e.getMessage()));
        }
    }
    
    /**
     * Get Orders by Status (Admin Only)
     * 
     * @param status Order status
     * @return ResponseEntity with orders by status
     */
    @GetMapping("/admin/status/{status}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> getOrdersByStatus(@PathVariable OrderStatus status) {
        try {
            List<Order> orders = orderRepository.findByStatus(status);
            return ResponseEntity.ok(orders);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error fetching orders by status: " + e.getMessage()));
        }
    }
    
    /**
     * Get Order Statistics (Admin Only)
     * 
     * @return ResponseEntity with order statistics
     */
    @GetMapping("/admin/statistics")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> getOrderStatistics() {
        try {
            Map<String, Object> statistics = new HashMap<>();
            
            // Count orders by status
            statistics.put("totalOrders", orderRepository.count());
            statistics.put("pendingOrders", orderRepository.countByStatus(OrderStatus.PENDING));
            statistics.put("confirmedOrders", orderRepository.countByStatus(OrderStatus.CONFIRMED));
            statistics.put("preparingOrders", orderRepository.countByStatus(OrderStatus.PREPARING));
            statistics.put("readyOrders", orderRepository.countByStatus(OrderStatus.READY));
            statistics.put("deliveredOrders", orderRepository.countByStatus(OrderStatus.DELIVERED));
            statistics.put("cancelledOrders", orderRepository.countByStatus(OrderStatus.CANCELLED));
            
            // Calculate total revenue
            LocalDateTime startOfMonth = LocalDateTime.now().withDayOfMonth(1).withHour(0).withMinute(0).withSecond(0);
            LocalDateTime endOfMonth = LocalDateTime.now();
            BigDecimal totalRevenue = orderRepository.calculateTotalRevenue(startOfMonth, endOfMonth);
            statistics.put("totalRevenue", totalRevenue);
            
            // Calculate average order value
            long totalOrderCount = orderRepository.count();
            if (totalOrderCount > 0) {
                BigDecimal averageOrderValue = totalRevenue.divide(BigDecimal.valueOf(totalOrderCount), 2, RoundingMode.HALF_UP);
                statistics.put("averageOrderValue", averageOrderValue);
            } else {
                statistics.put("averageOrderValue", BigDecimal.ZERO);
            }
            
            return ResponseEntity.ok(statistics);
            
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("Error fetching order statistics: " + e.getMessage()));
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
     * Create Order Request DTO
     */
    public static class CreateOrderRequest {
        private String specialInstructions;
        private String deliveryAddress;
        private String contactPhone;
        private List<CreateOrderItemRequest> orderItems;
        
        // Getters and Setters
        public String getSpecialInstructions() { return specialInstructions; }
        public void setSpecialInstructions(String specialInstructions) { this.specialInstructions = specialInstructions; }
        
        public String getDeliveryAddress() { return deliveryAddress; }
        public void setDeliveryAddress(String deliveryAddress) { this.deliveryAddress = deliveryAddress; }
        
        public String getContactPhone() { return contactPhone; }
        public void setContactPhone(String contactPhone) { this.contactPhone = contactPhone; }
        
        public List<CreateOrderItemRequest> getOrderItems() { return orderItems; }
        public void setOrderItems(List<CreateOrderItemRequest> orderItems) { this.orderItems = orderItems; }
    }
    
    /**
     * Create Order Item Request DTO
     */
    public static class CreateOrderItemRequest {
        private Long menuItemId;
        private Integer quantity;
        private String specialInstructions;
        
        // Getters and Setters
        public Long getMenuItemId() { return menuItemId; }
        public void setMenuItemId(Long menuItemId) { this.menuItemId = menuItemId; }
        
        public Integer getQuantity() { return quantity; }
        public void setQuantity(Integer quantity) { this.quantity = quantity; }
        
        public String getSpecialInstructions() { return specialInstructions; }
        public void setSpecialInstructions(String specialInstructions) { this.specialInstructions = specialInstructions; }
    }
    
    /**
     * Update Order Request DTO
     */
    public static class UpdateOrderRequest {
        private OrderStatus status;
        private String specialInstructions;
        private String deliveryAddress;
        private String contactPhone;
        private LocalDateTime estimatedDeliveryTime;
        
        // Getters and Setters
        public OrderStatus getStatus() { return status; }
        public void setStatus(OrderStatus status) { this.status = status; }
        
        public String getSpecialInstructions() { return specialInstructions; }
        public void setSpecialInstructions(String specialInstructions) { this.specialInstructions = specialInstructions; }
        
        public String getDeliveryAddress() { return deliveryAddress; }
        public void setDeliveryAddress(String deliveryAddress) { this.deliveryAddress = deliveryAddress; }
        
        public String getContactPhone() { return contactPhone; }
        public void setContactPhone(String contactPhone) { this.contactPhone = contactPhone; }
        
        public LocalDateTime getEstimatedDeliveryTime() { return estimatedDeliveryTime; }
        public void setEstimatedDeliveryTime(LocalDateTime estimatedDeliveryTime) { this.estimatedDeliveryTime = estimatedDeliveryTime; }
    }
}
