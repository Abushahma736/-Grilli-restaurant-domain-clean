package com.grilli.restaurant.dto;

// Create Order Request DTO
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Size;
import jakarta.validation.Valid;
import java.util.List;

/**
 * DTO for creating order requests
 *
 * @author Abushahma736
 * @version 1.0.0
 */
public class CreateOrderRequest {

    @NotEmpty(message = "Order items are required")
    @Valid
    private List<CreateOrderItemRequest> orderItems;

    @Size(max = 1000, message = "Special instructions must not exceed 1000 characters")
    private String specialInstructions;

    @Size(max = 500, message = "Delivery address must not exceed 500 characters")
    private String deliveryAddress;

    @Size(max = 20, message = "Contact phone must not exceed 20 characters")
    private String contactPhone;

    @Size(max = 50, message = "Customer name must not exceed 50 characters")
    private String customerName;

    @Size(max = 10, message = "Table number must not exceed 10 characters")
    private String tableNumber;

    // Constructors
    public CreateOrderRequest() {}

    public CreateOrderRequest(List<CreateOrderItemRequest> orderItems, String specialInstructions, 
                             String deliveryAddress, String contactPhone, String customerName, String tableNumber) {
        this.orderItems = orderItems;
        this.specialInstructions = specialInstructions;
        this.deliveryAddress = deliveryAddress;
        this.contactPhone = contactPhone;
        this.customerName = customerName;
        this.tableNumber = tableNumber;
    }

    // Getters and Setters
    public List<CreateOrderItemRequest> getOrderItems() {
        return orderItems;
    }

    public void setOrderItems(List<CreateOrderItemRequest> orderItems) {
        this.orderItems = orderItems;
    }

    public String getSpecialInstructions() {
        return specialInstructions;
    }

    public void setSpecialInstructions(String specialInstructions) {
        this.specialInstructions = specialInstructions;
    }

    public String getDeliveryAddress() {
        return deliveryAddress;
    }

    public void setDeliveryAddress(String deliveryAddress) {
        this.deliveryAddress = deliveryAddress;
    }

    public String getContactPhone() {
        return contactPhone;
    }

    public void setContactPhone(String contactPhone) {
        this.contactPhone = contactPhone;
    }

    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }

    public String getTableNumber() {
        return tableNumber;
    }

    public void setTableNumber(String tableNumber) {
        this.tableNumber = tableNumber;
    }
}
