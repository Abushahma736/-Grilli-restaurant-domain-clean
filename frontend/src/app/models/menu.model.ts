/**
 * Menu Models for Grilli Restaurant Management System
 * 
 * @author Abushahma736
 * @version 1.0.0
 */

/**
 * Category Interface
 */
export interface Category {
  id?: number;
  name: string;
  description?: string;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

/**
 * Menu Item Interface
 */
export interface MenuItem {
  id?: number;
  name: string;
  description?: string;
  price: number;
  imageUrl?: string;
  isAvailable: boolean;
  isFeatured: boolean;
  preparationTime?: number;
  category?: Category;
  categoryId?: number;
  createdAt?: Date;
  updatedAt?: Date;
}

/**
 * Category Creation Request Interface
 */
export interface CategoryCreateRequest {
  name: string;
  description?: string;
}

/**
 * Menu Item Creation Request Interface
 */
export interface MenuItemCreateRequest {
  name: string;
  description?: string;
  price: number;
  imageUrl?: string;
  isAvailable: boolean;
  isFeatured: boolean;
  preparationTime?: number;
  categoryId: number;
}

/**
 * Menu Item Update Request Interface
 */
export interface MenuItemUpdateRequest {
  name?: string;
  description?: string;
  price?: number;
  imageUrl?: string;
  isAvailable?: boolean;
  isFeatured?: boolean;
  preparationTime?: number;
  categoryId?: number;
}
