'use server';

/**
 * Mechanic Dashboard Server Actions
 * Handles live appointment retrieval, status mutations, and bay queue queries
 * with seamless fallback to demonstration records when Supabase is offline.
 */

import { revalidatePath } from 'next/cache';
import { getSupabaseServerAdministrativeClient } from '@/lib/supabase';
import { AppointmentLifecycleStatus } from '@/types/booking';
import {
  DashboardAppointmentItem,
  DashboardDataResponse,
  AppointmentStatusUpdateResponse,
  DayBucketOption,
} from '@/types/dashboard';

const VALID_LIFECYCLE_STATUSES: ReadonlySet<AppointmentLifecycleStatus> = new Set([
  'confirmed',
  'in_progress',
  'completed',
  'cancelled',
  'no_show',
]);

const FALLBACK_DEMO_APPOINTMENTS: DashboardAppointmentItem[] = [
  {
    appointmentId: 'appt-demo-000',
    dayBucket: 'yesterday',
    formattedTimeWindow: '02:00 PM - 03:30 PM',
    appointmentDateString: 'Yesterday',
    customerFullName: 'Ramon Bautista',
    customerPhoneNumber: '+63 917 111 2233',
    vehicleDescription: '2018 Toyota Fortuner 2.4 G',
    vehicleLicensePlate: 'NBV 4321',
    requestedServiceName: 'Underchassis Bushing & Stabilizer Link Replacement',
    currentStatus: 'completed',
    customerSymptomNotes: 'Nawala na ang kalampag sa lubak. Released to customer.',
  },
  {
    appointmentId: 'appt-demo-001',
    dayBucket: 'today',
    formattedTimeWindow: '08:00 AM - 09:00 AM',
    appointmentDateString: 'Today',
    customerFullName: 'Eduardo Manalo',
    customerPhoneNumber: '+63 918 234 5678',
    vehicleDescription: '2019 Mitsubishi Montero Sport',
    vehicleLicensePlate: 'NDB 8821',
    requestedServiceName: 'Change Oil & 30-Point Safety Audit',
    currentStatus: 'in_progress',
    customerSymptomNotes: 'May squeaking sound din sa bandang alternator belt kapag cold start.',
  },
  {
    appointmentId: 'appt-demo-002',
    dayBucket: 'today',
    formattedTimeWindow: '09:30 AM - 11:00 AM',
    appointmentDateString: 'Today',
    customerFullName: 'Maria Santos',
    customerPhoneNumber: '+63 917 987 6543',
    vehicleDescription: '2017 Honda City 1.5 E',
    vehicleLicensePlate: 'AAR 1234',
    requestedServiceName: 'Brake Pad Replacement & Rotor Resurfacing',
    currentStatus: 'confirmed',
    customerSymptomNotes: 'Nanginginig ang manibela kapag nagpe-preno sa highway speed (80+ kph).',
  },
  {
    appointmentId: 'appt-demo-003',
    dayBucket: 'today',
    formattedTimeWindow: '11:30 AM - 12:30 PM',
    appointmentDateString: 'Today',
    customerFullName: 'Crisostomo Ibarra',
    customerPhoneNumber: '+63 920 345 6789',
    vehicleDescription: '2021 Toyota Vios 1.3 XLE',
    vehicleLicensePlate: 'NCT 9012',
    requestedServiceName: 'OBD2 Computer Diagnostics & ECU Scan',
    currentStatus: 'confirmed',
    customerSymptomNotes: 'Umiilaw ang Check Engine Light pagkatapos magpa-gasolina sa probinsya.',
  },
  {
    appointmentId: 'appt-demo-004',
    dayBucket: 'today',
    formattedTimeWindow: '02:00 PM - 03:30 PM',
    appointmentDateString: 'Today',
    customerFullName: 'Danilo Dizon',
    customerPhoneNumber: '+63 919 456 7890',
    vehicleDescription: '2015 Isuzu D-Max 3.0 4x4',
    vehicleLicensePlate: 'WOS 5678',
    requestedServiceName: 'Underchassis Bushing & Stabilizer Link Replacement',
    currentStatus: 'confirmed',
    customerSymptomNotes: 'Lutang ang kabig sa lubak; posibleng pudpod na ang tie rod o ball joint.',
  },
  {
    appointmentId: 'appt-demo-005',
    dayBucket: 'tomorrow',
    formattedTimeWindow: '08:30 AM - 10:00 AM',
    appointmentDateString: 'Tomorrow',
    customerFullName: 'Grace Poe-Llamanzares',
    customerPhoneNumber: '+63 922 567 8901',
    vehicleDescription: '2020 Nissan Navara Calibre',
    vehicleLicensePlate: 'NDD 4321',
    requestedServiceName: 'Brake Pad Replacement & Rotor Resurfacing',
    currentStatus: 'confirmed',
    customerSymptomNotes: 'Nalulubog ang preno kapag matagal sa traffic.',
  },
  {
    appointmentId: 'appt-demo-006',
    dayBucket: 'tomorrow',
    formattedTimeWindow: '10:30 AM - 11:30 AM',
    appointmentDateString: 'Tomorrow',
    customerFullName: 'Patricia Tan',
    customerPhoneNumber: '+63 915 678 9988',
    vehicleDescription: '2023 Suzuki Jimny GLX',
    vehicleLicensePlate: 'NGG 5432',
    requestedServiceName: 'Change Oil & 30-Point Safety Audit',
    currentStatus: 'confirmed',
    customerSymptomNotes: '10,000 km PMS checkup.',
  },
];

function computeDayBucket(startTimeIso: string): DayBucketOption {
  const appointmentDate = new Date(startTimeIso);
  const now = new Date();

  const apptDateStr = appointmentDate.toLocaleDateString('en-CA');
  const todayDateStr = now.toLocaleDateString('en-CA');

  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  const yesterdayDateStr = yesterday.toLocaleDateString('en-CA');

  const tomorrow = new Date(now);
  tomorrow.setDate(now.getDate() + 1);
  const tomorrowDateStr = tomorrow.toLocaleDateString('en-CA');

  if (apptDateStr === todayDateStr) {
    return 'today';
  }

  if (apptDateStr === yesterdayDateStr || apptDateStr < todayDateStr) {
    return 'yesterday';
  }

  if (apptDateStr === tomorrowDateStr) {
    return 'tomorrow';
  }

  return 'upcoming';
}

function formatTimeWindow(startIso: string, endIso: string): string {
  const startDate = new Date(startIso);
  const endDate = new Date(endIso);

  const timeOptions: Intl.DateTimeFormatOptions = {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  };

  const formattedStart = startDate.toLocaleTimeString('en-US', timeOptions);
  const formattedEnd = endDate.toLocaleTimeString('en-US', timeOptions);

  return `${formattedStart} - ${formattedEnd}`;
}

function formatAppointmentDateString(startIso: string): string {
  const appointmentDate = new Date(startIso);

  return appointmentDate.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

/**
 * Fetches appointments from PostgreSQL with joined customer, vehicle, and service records.
 * Falls back cleanly to demonstration records when Supabase credentials are not configured.
 */
export async function fetchLiveDashboardAppointments(): Promise<DashboardDataResponse> {
  const configuredSupabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

  const isRunningInDemonstrationMode =
    !configuredSupabaseUrl ||
    configuredSupabaseUrl.includes('your-project') ||
    configuredSupabaseUrl.includes('placeholder');

  if (isRunningInDemonstrationMode) {
    return {
      appointments: FALLBACK_DEMO_APPOINTMENTS,
      isLiveDatabase: false,
    };
  }

  try {
    const supabaseAdmin = getSupabaseServerAdministrativeClient();

    const { data: rawAppointments, error: queryError } = await supabaseAdmin
      .from('appointments')
      .select(`
        id,
        start_time,
        end_time,
        status,
        customer_notes,
        mechanic_notes,
        customers (
          id,
          full_name,
          phone,
          email
        ),
        vehicles (
          id,
          year,
          make,
          model,
          license_plate
        ),
        services (
          id,
          name
        )
      `)
      .order('start_time', { ascending: true });

    if (queryError) {
      console.warn(
        '[Dashboard Action] Supabase query returned an error; serving demo data fallback:',
        queryError.message
      );

      return {
        appointments: FALLBACK_DEMO_APPOINTMENTS,
        isLiveDatabase: false,
        errorMessage: queryError.message,
      };
    }

    if (!rawAppointments || rawAppointments.length === 0) {
      return {
        appointments: [],
        isLiveDatabase: true,
      };
    }

    const mappedAppointments: DashboardAppointmentItem[] = rawAppointments.map(
      (appointmentRow) => {
        const customerRecord = Array.isArray(appointmentRow.customers)
          ? appointmentRow.customers[0]
          : appointmentRow.customers;

        const vehicleRecord = Array.isArray(appointmentRow.vehicles)
          ? appointmentRow.vehicles[0]
          : appointmentRow.vehicles;

        const serviceRecord = Array.isArray(appointmentRow.services)
          ? appointmentRow.services[0]
          : appointmentRow.services;

        const vehicleYear = vehicleRecord?.year ? `${vehicleRecord.year} ` : '';
        const vehicleMake = vehicleRecord?.make || '';
        const vehicleModel = vehicleRecord?.model ? ` ${vehicleRecord.model}` : '';
        const vehicleDescriptionString =
          vehicleRecord ? `${vehicleYear}${vehicleMake}${vehicleModel}`.trim() : 'Unspecified Vehicle';

        return {
          appointmentId: appointmentRow.id,
          dayBucket: computeDayBucket(appointmentRow.start_time),
          formattedTimeWindow: formatTimeWindow(
            appointmentRow.start_time,
            appointmentRow.end_time
          ),
          appointmentDateString: formatAppointmentDateString(appointmentRow.start_time),
          rawStartTime: appointmentRow.start_time,
          customerFullName: customerRecord?.full_name || 'Walk-In Customer',
          customerPhoneNumber: customerRecord?.phone || 'Walang Numero',
          vehicleDescription: vehicleDescriptionString,
          vehicleLicensePlate: vehicleRecord?.license_plate || 'WALANG PLAKA',
          requestedServiceName: serviceRecord?.name || 'General PMS & Checkup',
          currentStatus: appointmentRow.status as AppointmentLifecycleStatus,
          customerSymptomNotes: appointmentRow.customer_notes || undefined,
        };
      }
    );

    return {
      appointments: mappedAppointments,
      isLiveDatabase: true,
    };
  } catch (unexpectedError) {
    const errorDetailsMessage =
      unexpectedError instanceof Error ? unexpectedError.message : 'Unknown exception occurred.';

    console.error(
      '[Dashboard Action] Unexpected error fetching appointments:',
      errorDetailsMessage
    );

    return {
      appointments: FALLBACK_DEMO_APPOINTMENTS,
      isLiveDatabase: false,
      errorMessage: errorDetailsMessage,
    };
  }
}

/**
 * Mutates an appointment's lifecycle status in PostgreSQL.
 * Persists status transitions and invalidates Next.js router cache.
 */
export async function updateAppointmentLifecycleStatus(
  appointmentId: string,
  newStatus: AppointmentLifecycleStatus
): Promise<AppointmentStatusUpdateResponse> {
  if (!appointmentId || typeof appointmentId !== 'string') {
    return {
      isSuccess: false,
      errorMessage: 'Invalid appointment ID provided.',
    };
  }

  if (!VALID_LIFECYCLE_STATUSES.has(newStatus)) {
    return {
      isSuccess: false,
      errorMessage: `Unsupported lifecycle status: "${newStatus}".`,
    };
  }

  const configuredSupabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

  const isRunningInDemonstrationMode =
    !configuredSupabaseUrl ||
    configuredSupabaseUrl.includes('your-project') ||
    configuredSupabaseUrl.includes('placeholder');

  if (isRunningInDemonstrationMode) {
    return { isSuccess: true };
  }

  try {
    const supabaseAdmin = getSupabaseServerAdministrativeClient();

    const { error: updateError } = await supabaseAdmin
      .from('appointments')
      .update({ status: newStatus })
      .eq('id', appointmentId);

    if (updateError) {
      console.error(
        `[Dashboard Action] Failed to update appointment ${appointmentId} status to ${newStatus}:`,
        updateError.message
      );

      return {
        isSuccess: false,
        errorMessage: updateError.message,
      };
    }

    revalidatePath('/dashboard');
    revalidatePath('/admin');

    return { isSuccess: true };
  } catch (unexpectedError) {
    const errorDetailsMessage =
      unexpectedError instanceof Error ? unexpectedError.message : 'Unknown mutation exception.';

    console.error(
      `[Dashboard Action] Unexpected exception updating appointment ${appointmentId}:`,
      errorDetailsMessage
    );

    return {
      isSuccess: false,
      errorMessage: errorDetailsMessage,
    };
  }
}
