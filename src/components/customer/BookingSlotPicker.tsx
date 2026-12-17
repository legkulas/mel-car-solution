'use client';

/**
 * BookingSlotPicker Component
 * Renders available 1-hour appointment slots for a specified calendar date.
 * Optimized for glare/low-light environments and mobile car mounts:
 * - High-contrast indicators for available vs. booked slots
 * - Quick-scan layout with local traffic timing tips (morning vs. afternoon traffic avoidance)
 * Complies with W3C WAI-ARIA standards for interactive state and focus management.
 */

import React, { useState, useEffect } from 'react';
import { AppointmentTimeSlot } from '@/types/booking';
import { GarageOperationalStatus } from '@/types/dashboard';
import { useLanguage } from '@/context/LanguageContext';
import { Clock, AlertCircle } from 'lucide-react';

interface BookingSlotPickerProps {
  selectedCalendarDate: string; // Formatted 'YYYY-MM-DD'
  selectedSlotStartTimeIso: string | null;
  onSlotSelected: (chosenTimeSlot: AppointmentTimeSlot) => void;
  serviceDurationMinutes?: number;
  serviceName?: string;
}

export default function BookingSlotPicker({
  selectedCalendarDate,
  selectedSlotStartTimeIso,
  onSlotSelected,
}: BookingSlotPickerProps) {
  const { translations } = useLanguage();
  const t = translations.slotPicker;
  const [retrievedTimeSlots, setRetrievedTimeSlots] = useState<AppointmentTimeSlot[]>([]);
  const [isLoadingTimeSlots, setIsLoadingTimeSlots] = useState<boolean>(true);
  const [slotRetrievalErrorMessage, setSlotRetrievalErrorMessage] = useState<string | null>(null);
  const [dateGarageStatus, setDateGarageStatus] = useState<GarageOperationalStatus | null>(null);
  const [isTargetDateToday, setIsTargetDateToday] = useState<boolean>(false);

  useEffect(() => {
    let isRequestMounted = true;

    async function fetchAvailableTimeSlotsForDate() {
      setIsLoadingTimeSlots(true);
      setSlotRetrievalErrorMessage(null);

      try {
        const apiResponse = await fetch(
          `/api/slots?date=${encodeURIComponent(selectedCalendarDate)}`
        );

        if (!apiResponse.ok) {
          throw new Error(t.errorLoading);
        }

        const responsePayload = await apiResponse.json();

        if (isRequestMounted) {
          setRetrievedTimeSlots(responsePayload.slots || []);
          setDateGarageStatus(responsePayload.garageStatus || null);
          setIsTargetDateToday(Boolean(responsePayload.isToday));
        }
      } catch (errorInstance: unknown) {
        if (isRequestMounted) {
          const userFacingErrorText =
            errorInstance instanceof Error
              ? errorInstance.message
              : t.errorLoading;
          setSlotRetrievalErrorMessage(userFacingErrorText);
        }
      } finally {
        if (isRequestMounted) {
          setIsLoadingTimeSlots(false);
        }
      }
    }

    if (selectedCalendarDate) {
      fetchAvailableTimeSlotsForDate();
    }

    return () => {
      isRequestMounted = false;
    };
  }, [selectedCalendarDate, t.errorLoading]);

  return (
    <div className="mel-slot-picker-container">
      <div className="mel-slot-picker-header">
        <h3 className="mel-slot-picker-title">
          <Clock className="w-4 h-4 text-brand-primary" aria-hidden="true" />
          <span>{t.title}</span>
        </h3>
        <span className="mel-slot-picker-date-text">
          {t.dateLabel} <span className="mel-slot-picker-date-val">{selectedCalendarDate}</span>
        </span>
      </div>

      {isLoadingTimeSlots && (
        <div
          role="status"
          aria-live="polite"
          aria-busy="true"
          className="mel-slot-picker-skeleton-grid"
        >
          <span className="sr-only">{t.loadingSr(selectedCalendarDate)}</span>
          {[...Array(12)].map((_, placeholderIndex) => (
            <div
              key={placeholderIndex}
              className="mel-slot-picker-skeleton"
              aria-hidden="true"
            />
          ))}
        </div>
      )}

      {/* Kuya Mel Live Workshop Status Advisory */}
      {!isLoadingTimeSlots && isTargetDateToday && dateGarageStatus === 'day_closed' && (
        <div role="alert" className="mel-slot-picker-advisory mel-slot-picker-advisory-closed">
          <div className="font-semibold text-rose-300">
            {translations.bookingAdvisory.todayClosedTitle}
          </div>
          <div className="text-xs text-rose-200 mt-0.5">
            {translations.bookingAdvisory.todayClosedBody}
          </div>
        </div>
      )}

      {!isLoadingTimeSlots && isTargetDateToday && dateGarageStatus === 'lunch_pause' && (
        <div role="status" className="mel-slot-picker-advisory mel-slot-picker-advisory-lunch">
          <div className="font-semibold text-amber-300">
            {translations.bookingAdvisory.todayLunchTitle}
          </div>
          <div className="text-xs text-amber-200 mt-0.5">
            {translations.bookingAdvisory.todayLunchBody}
          </div>
        </div>
      )}

      {slotRetrievalErrorMessage && (
        <div
          role="alert"
          className="mel-slot-picker-error"
        >
          <AlertCircle className="w-4 h-4 shrink-0 text-red-600" aria-hidden="true" />
          <span>{slotRetrievalErrorMessage}</span>
        </div>
      )}

      {!isLoadingTimeSlots && !slotRetrievalErrorMessage && retrievedTimeSlots.length === 0 && (
        <p className="mel-slot-picker-empty" role="status">
          {t.emptyNotice}
        </p>
      )}

      {!isLoadingTimeSlots && !slotRetrievalErrorMessage && retrievedTimeSlots.length > 0 && (
        <div
          role="group"
          aria-label={`Time slots for ${selectedCalendarDate}`}
          className="mel-slot-picker-grid"
        >
          {retrievedTimeSlots.map((candidateSlot) => {
            const isSlotActiveAndSelected =
              selectedSlotStartTimeIso === candidateSlot.startDateTimeIso;

            const slotAccessibilityStatusText = candidateSlot.isAvailableForBooking
              ? isSlotActiveAndSelected
                ? t.slotSelectedAria
                : t.slotAvailableAria
                : t.slotBookedAria;

            return (
              <button
                key={candidateSlot.startDateTimeIso}
                type="button"
                disabled={!candidateSlot.isAvailableForBooking}
                aria-pressed={isSlotActiveAndSelected}
                aria-label={`${candidateSlot.formattedDisplayLabel}: ${slotAccessibilityStatusText}`}
                onClick={() => onSlotSelected(candidateSlot)}
                className={`mel-slot-btn ${
                  !candidateSlot.isAvailableForBooking
                    ? 'mel-slot-btn-disabled'
                    : isSlotActiveAndSelected
                    ? 'mel-slot-btn-selected'
                    : 'mel-slot-btn-available'
                }`}
              >
                <span className="mel-slot-btn-label">{candidateSlot.formattedDisplayLabel}</span>
                <span className={`mel-slot-btn-status ${
                  !candidateSlot.isAvailableForBooking
                    ? 'text-muted-foreground'
                    : isSlotActiveAndSelected
                    ? 'text-white'
                    : 'text-[#607938] font-semibold'
                }`}>
                  {candidateSlot.isAvailableForBooking ? t.slotAvailable : t.slotBooked}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
