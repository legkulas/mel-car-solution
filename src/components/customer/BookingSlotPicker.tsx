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
          throw new Error('Hindi ma-load ang mga bukas na oras para sa napiling araw.');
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
              : 'May naganap na error sa pag-load ng available slots.';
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
  }, [selectedCalendarDate]);

  return (
    <div className="space-y-3.5">
      <div className="mel-slot-picker-header">
        <h3 className="mel-slot-picker-title">
          <Clock className="w-4 h-4 text-[#CE7F20]" aria-hidden="true" />
          <span>Available 1-Hour Slots / Mga Bukas na Oras sa Garahe</span>
        </h3>
        <span className="mel-slot-picker-date-text">
          Petsa: <span className="mel-slot-picker-date-val">{selectedCalendarDate}</span>
        </span>
      </div>

      <div className="mel-slot-picker-tip">
        <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
        <p className="leading-snug">
          <strong>Tip para iwas-traffic:</strong> Inirerekomenda ang <strong>8:00 AM – 10:00 AM</strong> slots para maiwasan ang tirik ng araw at rush hour sa kalsada.
        </p>
      </div>

      {serviceDurationMinutes && (
        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-50 text-emerald-900 border border-emerald-200 text-xs font-semibold">
          <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
          <span>
            Naka-lock ang bay para sa <strong>{serviceName || 'serbisyo'} (~{serviceDurationMinutes} mins)</strong> — solo ang slot.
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
          <span className="sr-only">Kinukuha ang mga bukas na slot para sa {selectedCalendarDate}...</span>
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
          Puno na po ang lahat ng slots sa garahe para sa araw na ito. Mangyaring pumili ng ibang petsa.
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
                ? 'Napiling time slot'
                : 'Bukas na time slot'
              : 'Puno na, may naka-reserve na';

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
                  {candidateSlot.isAvailableForBooking ? '● Bukas (Available)' : 'Puno na (Booked)'}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
