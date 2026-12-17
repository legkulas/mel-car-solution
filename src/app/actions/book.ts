'use server';

/**
 * Server Action for Processing Customer Appointment Bookings
 * Coordinates customer records, vehicle assignment, and slot concurrency verification.
 */

import { headers } from 'next/headers';
import { getSupabaseServerAdministrativeClient } from '@/lib/supabase';
import {
  AppointmentBookingPayload,
  BookingCreationResult,
} from '@/types/booking';
import { checkRateLimit, getClientIpAddress } from '@/lib/rate-limit';

/**
 * Validates and commits a customer appointment reservation to the database.
 * Employs PostgreSQL exclusion constraints to guarantee zero double-bookings.
 */
export async function submitCustomerAppointmentBooking(
  bookingPayload: AppointmentBookingPayload
): Promise<BookingCreationResult> {
  try {
    // 1. Abuse & Flood Prevention: Rate limit booking creation by IP and Phone
    const headerList = await headers();
    const clientIp = getClientIpAddress(headerList);
    const normalizedPhone = bookingPayload.customerContact.customerPhoneNumber?.trim() || 'unknown-phone';

    const ipLimitCheck = checkRateLimit(`book:ip:${clientIp}`, 5, 600); // 5 bookings per 10 mins
    const phoneLimitCheck = checkRateLimit(`book:phone:${normalizedPhone}`, 3, 600); // 3 bookings per 10 mins

    if (!ipLimitCheck.allowed || !phoneLimitCheck.allowed) {
      const waitSeconds = Math.max(ipLimitCheck.retryAfterSeconds, phoneLimitCheck.retryAfterSeconds);
      return {
        isSuccess: false,
        userFacingErrorMessage: `Masyadong maraming booking attempts. Pakihintay ang ${Math.ceil(waitSeconds / 60)} minuto bago mag-book muli.`,
      };
    }

    const configuredSupabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

    // Graceful offline/local development fallback when credentials are not yet configured
    const isRunningInDemonstrationMode =
      !configuredSupabaseUrl ||
      configuredSupabaseUrl.includes('your-project') ||
      configuredSupabaseUrl.includes('placeholder');

    if (isRunningInDemonstrationMode) {
      console.info(
        '[Development Mode] Simulating appointment creation for:',
        bookingPayload.customerContact.customerFullName
      );
      // Brief simulated processing delay
      await new Promise((resolve) => setTimeout(resolve, 600));

      const simulatedReferenceId =
        'MEL-' + Math.random().toString(36).substring(2, 8).toUpperCase();

      return {
        isSuccess: true,
        appointmentReferenceId: simulatedReferenceId,
      };
    }

    const supabaseAdmin = getSupabaseServerAdministrativeClient();

    // Clean customer phone and email without fabricating synthetic domains
    const customerPhone = bookingPayload.customerContact.customerPhoneNumber?.trim() || '';
    const rawCustomerEmail = bookingPayload.customerContact.customerEmailAddress?.trim();
    const customerEmail = rawCustomerEmail && rawCustomerEmail.length > 0 ? rawCustomerEmail : null;

    // 1. Retrieve or register the customer in the database
    let customerDatabaseId: string | null = null;
    let existingCustomerRecord: { id: string } | null = null;

    if (customerPhone) {
      const { data: recordByPhone } = await supabaseAdmin
        .from('customers')
        .select('id')
        .eq('phone', customerPhone)
        .maybeSingle();
      existingCustomerRecord = recordByPhone;
    }

    if (!existingCustomerRecord && bookingPayload.customerContact.customerEmailAddress?.trim()) {
      const { data: recordByEmail } = await supabaseAdmin
        .from('customers')
        .select('id')
        .eq('email', bookingPayload.customerContact.customerEmailAddress.trim())
        .maybeSingle();
      existingCustomerRecord = recordByEmail;
    }

    if (existingCustomerRecord) {
      customerDatabaseId = existingCustomerRecord.id;
    } else {
      const {
        data: createdCustomerRecord,
        error: customerRegistrationError,
      } = await supabaseAdmin
        .from('customers')
        .insert({
          full_name: bookingPayload.customerContact.customerFullName?.trim() || 'Valued Patron',
          email: customerEmail,
          phone: customerPhone,
        })
        .select('id')
        .single();

      if (customerRegistrationError) {
        if (customerRegistrationError.message.includes('not-null constraint') && customerRegistrationError.message.includes('email')) {
          throw new Error(
            `Database Schema Violation: Ang 'email' column sa 'customers' table ay naka-set pa rin bilang NOT NULL sa Supabase. Pakipatupad ang "ALTER TABLE customers ALTER COLUMN email DROP NOT NULL;" sa Supabase SQL Editor upang suportahan ang phone-only patrons nang walang pekeng email.`
          );
        }

        if (customerRegistrationError.message.includes('row-level security')) {
          throw new Error(
            `Database RLS Violation: Hindi ma-save ang customer dahil naka-lock ang Row Level Security sa Supabase nang walang INSERT policy para sa anon role. Pakipagana ang mga policy sa supabase-fix-rls.sql sa iyong Supabase SQL Editor, o idagdag ang SUPABASE_SERVICE_ROLE_KEY sa .env.`
          );
        }

        throw new Error(
          `Failed to register customer: ${customerRegistrationError.message}`
        );
      }

      customerDatabaseId = createdCustomerRecord.id;
    }

    // 2. Insert the vehicle record associated with this customer
    const currentCalendarYear = new Date().getFullYear();
    const vehicleYear = bookingPayload.customerVehicle.modelYear || currentCalendarYear;
    const vehicleMake = bookingPayload.customerVehicle.manufacturerMake?.trim() || 'Vehicle';
    const vehicleModel = bookingPayload.customerVehicle.modelName?.trim() || 'Standard';

    const { data: registeredVehicleRecord, error: vehicleRegistrationError } =
      await supabaseAdmin
        .from('vehicles')
        .insert({
          customer_id: customerDatabaseId,
          year: vehicleYear,
          make: vehicleMake,
          model: vehicleModel,
          license_plate:
            bookingPayload.customerVehicle.licensePlateNumber?.trim() || null,
        })
        .select('id')
        .single();

    if (vehicleRegistrationError) {
      if (vehicleRegistrationError.message.includes('row-level security')) {
        throw new Error(
          `Database RLS Violation: Hindi ma-save ang vehicle dahil naka-lock ang Row Level Security sa Supabase. Pakipagana ang supabase-fix-rls.sql sa Supabase SQL Editor.`
        );
      }

      throw new Error(
        `Failed to register vehicle: ${vehicleRegistrationError.message}`
      );
    }

    // Resolve service_id: if not a UUID, query services table or fetch default
    let resolvedServiceId = bookingPayload.selectedServiceId;
    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(resolvedServiceId);

    if (!isUuid) {
      const KEYWORD_MAP: Record<string, string> = {
        'service-heavy-pms': 'Heavy PMS',
        'service-engine-overhaul': 'Engine Overhaul',
        'service-change-oil': 'Change Oil',
        'service-tune-up': 'Tune Up',
        'service-clutch-repair': 'Clutch',
        'service-brake-repair-rotation': 'Brake Repair',
        'service-brake-clearing': 'Brake Clearing',
        'service-engine-diagnose': 'Engine Diagnostics',
        'service-electrical': 'Electrical',
        'service-underchassis': 'Underchassis',
        'service-eps-repair': 'EPS',
        'service-scan': 'OBD-II',
        'service-ecu-repair': 'ECU',
        'service-painting-body': 'Painting',
      };

      const searchKeyword = KEYWORD_MAP[resolvedServiceId] || resolvedServiceId;
      const { data: matchedDbService } = await supabaseAdmin
        .from('services')
        .select('id')
        .ilike('name', `%${searchKeyword}%`)
        .limit(1)
        .maybeSingle();

      if (matchedDbService?.id) {
        resolvedServiceId = matchedDbService.id;
      } else {
        const { data: defaultService } = await supabaseAdmin
          .from('services')
          .select('id')
          .eq('is_active', true)
          .limit(1)
          .maybeSingle();

        if (defaultService?.id) {
          resolvedServiceId = defaultService.id;
        }
      }
    }

    // 3. Atomically book the appointment
    const {
      data: createdAppointmentRecord,
      error: appointmentCreationError,
    } = await supabaseAdmin
      .from('appointments')
      .insert({
        customer_id: customerDatabaseId,
        vehicle_id: registeredVehicleRecord.id,
        service_id: resolvedServiceId,
        start_time: bookingPayload.appointmentStartDateTimeIso,
        end_time: bookingPayload.appointmentEndDateTimeIso,
        customer_notes:
          bookingPayload.customerAdditionalNotes?.trim() || null,
        status: 'confirmed',
      })
      .select('id')
      .single();

    if (appointmentCreationError) {
      // PostgreSQL error code '23P01' designates an exclusion_violation (overlapping time range)
      if (appointmentCreationError.code === '23P01') {
        return {
          isSuccess: false,
          userFacingErrorMessage:
            'This appointment time slot was just claimed by another customer. Please choose a different available slot.',
        };
      }

      throw new Error(
        `Database appointment creation rejected: ${appointmentCreationError.message}`
      );
    }

    return {
      isSuccess: true,
      appointmentReferenceId: createdAppointmentRecord.id,
    };
  } catch (unexpectedError: unknown) {
    const errorDetailsMessage =
      unexpectedError instanceof Error
        ? unexpectedError.message
        : 'An unexpected error occurred.';
    console.error('Critical failure in submitCustomerAppointmentBooking:', unexpectedError);
    return {
      isSuccess: false,
      userFacingErrorMessage:
        errorDetailsMessage ||
        'We encountered an unexpected issue while saving your booking. Please try again.',
    };
  }
}
