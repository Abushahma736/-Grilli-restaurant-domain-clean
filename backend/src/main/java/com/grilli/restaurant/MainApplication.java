package com.grilli.restaurant;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@SpringBootApplication
@RestController
@CrossOrigin(origins = "*")
public class MainApplication {

    // In-memory storage for demo
    private static Map<String, Object> users = new HashMap<>();
    private static Map<String, Object> orders = new HashMap<>();
    private static Map<String, Object> menuItems = new HashMap<>();
    private static int orderIdCounter = 1;

    public static void main(String[] args) {
        // Initialize sample data
        initializeSampleData();
        SpringApplication.run(MainApplication.class, args);
        System.out.println("🚀 Backend started successfully on port 8080!");
        System.out.println("📱 API available at: http://localhost:8080");
    }

    private static void initializeSampleData() {
        // Sample users
        users.put("admin@grilli.com", Map.of(
            "id", 1,
            "email", "admin@grilli.com",
            "password", "$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi", // password
            "firstName", "Admin",
            "lastName", "User",
            "role", "ADMIN",
            "phone", "+1234567890",
            "isActive", true
        ));

        // Sample menu items
        menuItems.put("1", Map.of(
            "id", 1,
            "name", "Grilled Chicken",
            "description", "Tender grilled chicken with herbs and spices",
            "price", 15.99,
            "imageUrl", "https://images.unsplash.com/photo-1562967914-608f82629710?w=400&h=300&fit=crop",
            "category", "Main Course",
            "isAvailable", true,
            "isFeatured", true
        ));

        menuItems.put("2", Map.of(
            "id", 2,
            "name", "Caesar Salad",
            "description", "Fresh romaine lettuce with caesar dressing",
            "price", 8.99,
            "imageUrl", "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop",
            "category", "Starters",
            "isAvailable", true,
            "isFeatured", false
        ));

        menuItems.put("3", Map.of(
            "id", 3,
            "name", "Chocolate Cake",
            "description", "Rich chocolate cake with chocolate frosting",
            "price", 6.99,
            "imageUrl", "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop",
            "category", "Desserts",
            "isAvailable", true,
            "isFeatured", true
        ));

        menuItems.put("4", Map.of(
            "id", 4,
            "name", "Margherita Pizza",
            "description", "Classic pizza with tomato, mozzarella, and basil",
            "price", 12.99,
            "imageUrl", "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop",
            "category", "Main Course",
            "isAvailable", true,
            "isFeatured", true
        ));
    }

    // Health check endpoint
    @GetMapping("/quick-health")
    public String health() {
        return "Backend is running! Port 8080 working.";
    }

    @GetMapping("/")
    public String home() {
        return "Grilli Restaurant Management System - Backend API";
    }

    // Auth endpoints
    @PostMapping("/register")
    public Map<String, Object> register(@RequestBody Map<String, Object> userData) {
        String email = (String) userData.get("email");
        
        if (users.containsKey(email)) {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", "User already exists");
            return response;
        }

        // Create new user
        Map<String, Object> newUser = new HashMap<>(userData);
        newUser.put("id", users.size() + 1);
        newUser.put("role", "CUSTOMER");
        newUser.put("isActive", true);
        users.put(email, newUser);

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "User registered successfully");
        response.put("user", Map.of(
            "email", email,
            "firstName", userData.get("firstName"),
            "lastName", userData.get("lastName")
        ));

        return response;
    }

    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody Map<String, Object> loginData) {
        String email = (String) loginData.get("email");
        String password = (String) loginData.get("password");

        Object userObj = users.get(email);
        if (userObj instanceof Map) {
            @SuppressWarnings("unchecked")
            Map<String, Object> user = (Map<String, Object>) userObj;
            
            if (password.equals("password123")) { // Simple password check for demo
                Map<String, Object> response = new HashMap<>();
                response.put("success", true);
                response.put("message", "Login successful");
                response.put("token", UUID.randomUUID().toString());
                response.put("user", Map.of(
                    "email", email,
                    "firstName", user.get("firstName"),
                    "lastName", user.get("lastName"),
                    "role", user.get("role")
                ));

                return response;
            }
        }

        Map<String, Object> response = new HashMap<>();
        response.put("success", false);
        response.put("message", "Invalid credentials");
        return response;
    }

    // Menu endpoints
    @GetMapping("/menu-items")
    public Map<String, Object> getAllMenuItems() {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", new ArrayList<>(menuItems.values()));
        return response;
    }

    @GetMapping("/menu-items/{id}")
    public Map<String, Object> getMenuItem(@PathVariable String id) {
        Object itemObj = menuItems.get(id);
        Map<String, Object> response = new HashMap<>();
        
        if (itemObj instanceof Map) {
            @SuppressWarnings("unchecked")
            Map<String, Object> item = (Map<String, Object>) itemObj;
            response.put("success", true);
            response.put("data", item);
        } else {
            response.put("success", false);
            response.put("message", "Menu item not found");
        }
        
        return response;
    }

    @PostMapping("/menu-items")
    public Map<String, Object> createMenuItem(@RequestBody Map<String, Object> itemData) {
        String id = String.valueOf(menuItems.size() + 1);
        itemData.put("id", Integer.parseInt(id));
        menuItems.put(id, itemData);

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "Menu item created successfully");
        response.put("data", itemData);

        return response;
    }

    // Order endpoints
    @PostMapping("/orders")
    public Map<String, Object> createOrder(@RequestBody Map<String, Object> orderData) {
        String orderId = String.valueOf(orderIdCounter++);
        
        Map<String, Object> order = new HashMap<>(orderData);
        order.put("id", orderId);
        order.put("status", "PENDING");
        order.put("createdAt", new Date().toString());
        
        orders.put(orderId, order);

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "Order placed successfully");
        response.put("data", Map.of("orderId", orderId));

        return response;
    }

    @GetMapping("/orders")
    public Map<String, Object> getAllOrders() {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", new ArrayList<>(orders.values()));
        return response;
    }

    @GetMapping("/orders/{id}")
    public Map<String, Object> getOrder(@PathVariable String id) {
        Object orderObj = orders.get(id);
        Map<String, Object> response = new HashMap<>();
        
        if (orderObj instanceof Map) {
            @SuppressWarnings("unchecked")
            Map<String, Object> order = (Map<String, Object>) orderObj;
            response.put("success", true);
            response.put("data", order);
        } else {
            response.put("success", false);
            response.put("message", "Order not found");
        }
        
        return response;
    }

    @PutMapping("/orders/{id}")
    public Map<String, Object> updateOrderStatus(@PathVariable String id, @RequestBody Map<String, Object> statusData) {
        Object orderObj = orders.get(id);
        Map<String, Object> response = new HashMap<>();
        
        if (orderObj instanceof Map) {
            @SuppressWarnings("unchecked")
            Map<String, Object> order = (Map<String, Object>) orderObj;
            order.put("status", statusData.get("status"));
            order.put("updatedAt", new Date().toString());
            
            response.put("success", true);
            response.put("message", "Order status updated successfully");
            response.put("data", order);
        } else {
            response.put("success", false);
            response.put("message", "Order not found");
        }
        
        return response;
    }

    // Reservation endpoints
    @PostMapping("/reservations")
    public Map<String, Object> createReservation(@RequestBody Map<String, Object> reservationData) {
        String reservationId = String.valueOf(System.currentTimeMillis()); // Simple ID generation
        
        Map<String, Object> reservation = new HashMap<>(reservationData);
        reservation.put("id", reservationId);
        reservation.put("status", "PENDING");
        reservation.put("createdAt", new Date().toString());
        
        // Store in a simple map (in real app, this would be database)
        // For now, we'll just return success
        
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "Reservation created successfully");
        response.put("data", Map.of("reservationId", reservationId));
        
        return response;
    }

    @GetMapping("/reservations")
    public Map<String, Object> getAllReservations() {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", new ArrayList<>()); // Empty list for now
        return response;
    }

    // System status
    @GetMapping("/status")
    public Map<String, Object> getSystemStatus() {
        Map<String, Object> status = new HashMap<>();
        status.put("backend", "RUNNING");
        status.put("frontend", "CONNECTED");
        status.put("database", "IN_MEMORY");
        status.put("totalUsers", users.size());
        status.put("totalOrders", orders.size());
        status.put("totalMenuItems", menuItems.size());
        
        return status;
    }
}
