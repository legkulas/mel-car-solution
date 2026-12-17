/**
 * Dashboard Domain Types
 * Shared data contracts for Kuya Mel's mechanic administration dashboard.
 */

import { AppointmentLifecycleStatus } from '@/types/booking';

export type DayBucketOption = 'yesterday' | 'today' | 'tomorrow' | 'upcoming';

export type GarageOperationalStatus = 'open' | 'lunch_pause' | 'day_closed';

export type StatusFilterOption = 'all' | AppointmentLifecycleStatus;

export interface DashboardAppointmentItem {
  appointmentId: string;
  dayBucket: DayBucketOption;
  formattedTimeWindow: string;
  appointmentDateString?: string;
  customerFullName: string;
  customerPhoneNumber: string;
  vehicleDescription: string;
  vehicleLicensePlate: string;
  requestedServiceName: string;
  currentStatus: AppointmentLifecycleStatus;
  customerSymptomNotes?: string;
  rawStartTime?: string;
}

export interface DashboardDataResponse {
  appointments: DashboardAppointmentItem[];
  isLiveDatabase: boolean;
  errorMessage?: string;
}

export interface AppointmentStatusUpdateResponse {
  isSuccess: boolean;
  errorMessage?: string;
}

export interface GarageStatusRecord {
  status: GarageOperationalStatus;
  updatedAt: string;
  reason?: string | null;
}

export interface GarageStatusDataResponse {
  status: GarageOperationalStatus;
  updatedAt: string;
  isLiveDatabase: boolean;
  reason?: string | null;
  errorMessage?: string;
}

export interface GarageStatusUpdateResponse {
  isSuccess: boolean;
  status: GarageOperationalStatus;
  errorMessage?: string;
}
