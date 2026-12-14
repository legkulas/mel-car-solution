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
import { useLanguage } from '@/context/LanguageContext';
import { Clock, AlertCircle, Sparkles, ShieldCheck } from 'lucide-react';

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
  serviceDurationMinutes,
  serviceName,
}: BookingSlotPickerProps) {
  const { translations } = useLanguage();
  const t = translations.slotPicker;
  const [retrievedTimeSlots, setRetrievedTimeSlots] = useState<AppointmentTimeSlot[]>([]);
  const [isLoadingTimeSlots, setIsLoadingTimeSlots] = useState<boolean>(true);
  const [slotRetrievalErrorMessage, setSlotRetrievalErrorMessage] = useState<string | null>(null);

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
    <div className="space-y-3.5">
      <div className="mel-slot-picker-header">
        <h3 className="mel-slot-picker-title">
          <Clock className="w-4 h-4 text-[#CE7F20]" aria-hidden="true" />
          <span>{t.title}</span>
        </h3>
        <span className="mel-slot-picker-date-text">
          {t.dateLabel} <span className="mel-slot-picker-date-val">{selectedCalendarDate}</span>
        </span>
      </div>

      <div className="mel-slot-picker-tip">
        <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
        <p className="leading-snug">
          <strong>{t.trafficTipTitle}</strong> {t.trafficTipDesc}
        </p>
      </div>

      {serviceDurationMinutes && (
        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-50 text-emerald-900 border border-emerald-200 text-xs font-semibold">
          <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
          <span>
            {t.bayLockNotice(serviceName || 'service', serviceDurationMinutes)}
          </span>
        </div>
      )}

      {isLoadingTimeSlots && (
        <div
          role="status"
          aria-live="polite"
          aria-busy="true"
          className="mel-slot-picker-skeleton-grid"
        >
          <span className="sr-only">{t.loadingSr(selectedCalendarDate)}</span>
          {[...Array(6)].map((_, placeholderIndex) => (
            <div
              key={placeholderIndex}
              className="mel-slot-picker-skeleton"
              aria-hidden="true"
            />
          ))}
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
                <span>{candidateSlot.formattedDisplayLabel}</span>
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
