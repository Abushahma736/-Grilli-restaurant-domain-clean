/**
 * Order Models for Grilli Restaurant Management System
 * 
 * @author Abushahma736
 * @version 1.0.0
 */

import { MenuItem } from './menu.model';
import { User } from './user.model';

/**
 * Order Status Enum
 */
export enum OrderStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  PREPARING = 'PREPARING',
  READY = 'READY',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED'
}

/**
 * Order Item Interface
 */
export interface OrderItem {
  id?: number;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  specialInstructions?: string;
  menuItem?: MenuItem;
  menuItemId: number;
  createdAt?: Date;
}

/**
 * Order Interface
 */
export interface Order {
  id?: number;
  totalAmount: number;
  status: OrderStatus;
  specialInstructions?: string;
  deliveryAddress?: string;
  contactPhone?: string;
  user?: User;
  userId?: number;
  orderItems?: OrderItem[];
  createdAt?: Date;
  updatedAt?: Date;
  estimatedDeliveryTime?: Date;
}

/**
 * Order Creation Request Interface
 */
export interface OrderCreateRequest {
  specialInstructions?: string;
  deliveryAddress?: string;
  contactPhone?: string;
  orderItems: OrderItemCreateRequest[];
}

/**
 * Order Item Creation Request Interface
 */
export interface OrderItemCreateRequest {
  menuItemId: number;
  quantity: number;
  specialInstructions?: string;
}

/**
 * Order Update Request Interface
 */
export interface OrderUpdateRequest {
  status?: OrderStatus;
  specialInstructions?: string;
  deliveryAddress?: string;
  contactPhone?: string;
  estimatedDeliveryTime?: Date;
}

/**
 * Order Summary Interface for Dashboard
 */
export interface OrderSummary {
  totalOrders: number;
  pendingOrders: number;
  confirmedOrders: number;
  preparingOrders: number;
  readyOrders: number;
  deliveredOrders: number;
  cancelledOrders: number;
  totalRevenue: number;
  averageOrderValue: number;
}
