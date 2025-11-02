export interface Reservation {
  id: number;
  reservationDate: string;
  partySize: number;
  specialRequests?: string;
  contactName?: string;
  contactPhone?: string;
  status: ReservationStatus;
  createdAt: string;
  updatedAt: string;
  user?: {
    id: number;
    email: string;
    firstName: string;
    lastName: string;
  };
}

export enum ReservationStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  CHECKED_IN = 'CHECKED_IN',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
  NO_SHOW = 'NO_SHOW'
}

export interface CreateReservationRequest {
  reservationDate: string;
  partySize: number;
  specialRequests?: string;
  contactName?: string;
  contactPhone?: string;
}

export interface UpdateReservationRequest {
  reservationDate?: string;
  partySize?: number;
  specialRequests?: string;
  contactName?: string;
  contactPhone?: string;
}

export interface UpdateReservationStatusRequest {
  status: ReservationStatus;
}

export interface ReservationStatistics {
  totalReservations: number;
  pendingReservations: number;
  confirmedReservations: number;
  checkedInReservations: number;
  completedReservations: number;
  cancelledReservations: number;
  noShowReservations: number;
}
