/**
 * User Model Interface
 * 
 * Defines the structure of user data in the Grilli Restaurant Management System.
 * 
 * @author Abushahma736
 * @version 1.0.0
 */
export interface User {
  id?: number;
  firstName: string;
  lastName: string;
  email: string;
  password?: string;
  phone?: string;
  address?: string;
  role: UserRole;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

/**
 * User Role Enum
 */
export enum UserRole {
  CUSTOMER = 'CUSTOMER',
  ADMIN = 'ADMIN',
  STAFF = 'STAFF'
}

/**
 * User Registration Request Interface
 */
export interface UserRegistrationRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phone?: string;
  address?: string;
}

/**
 * User Login Request Interface
 */
export interface UserLoginRequest {
  email: string;
  password: string;
}

/**
 * User Profile Update Request Interface
 */
export interface UserProfileUpdateRequest {
  firstName?: string;
  lastName?: string;
  phone?: string;
  address?: string;
}

/**
 * User Response Interface (without password)
 */
export interface UserResponse {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  address?: string;
  role: UserRole;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Authentication Response Interface
 */
export interface AuthResponse {
  token: string;
  user: UserResponse;
  expiresIn: number;
}
