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
import { Clock, AlertCircle, Sparkles } from 'lucide-react';

interface BookingSlotPickerProps {
  selectedCalendarDate: string; // Formatted 'YYYY-MM-DD'
  selectedSlotStartTimeIso: string | null;
  onSlotSelected: (chosenTimeSlot: AppointmentTimeSlot) => void;
}

export default function BookingSlotPicker({
  selectedCalendarDate,
  selectedSlotStartTimeIso,
  onSlotSelected,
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
        <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
          <Clock className="w-4 h-4 text-[#f4581f]" aria-hidden="true" />
          <span>Available 1-Hour Bay Slots / Mga Bukas na Oras</span>
        </h3>
        <span className="text-xs text-gray-600 font-semibold">
          Petsa: <span className="text-[#f4581f] font-bold">{selectedCalendarDate}</span>
        </span>
      </div>

      <div className="bg-amber-50/80 border border-amber-200/90 rounded-xl p-2.5 flex items-start gap-2 text-xs text-amber-950">
        <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
        <p className="leading-snug">
          <strong>Tip para iwas-traffic:</strong> Inirerekomenda ang <strong>8:00 AM – 10:00 AM</strong> slots para maiwasan ang tirik ng araw at rush hour sa kalsada.
        </p>
      </div>

      {isLoadingTimeSlots && (
        <div
          role="status"
          aria-live="polite"
          aria-busy="true"
          className="grid grid-cols-2 sm:grid-cols-3 gap-3"
        >
          <span className="sr-only">Kinukuha ang mga bukas na slot para sa {selectedCalendarDate}...</span>
          {[...Array(6)].map((_, placeholderIndex) => (
            <div
              key={placeholderIndex}
              className="h-14 bg-gray-100 animate-pulse rounded-xl border border-gray-200"
              aria-hidden="true"
            />
          ))}
        </div>
      )}

      {slotRetrievalErrorMessage && (
        <div
          role="alert"
          className="flex items-center gap-2 p-3 text-sm text-red-800 bg-red-50 rounded-xl border-2 border-red-200 font-medium"
        >
          <AlertCircle className="w-4 h-4 shrink-0 text-red-600" aria-hidden="true" />
          <span>{slotRetrievalErrorMessage}</span>
        </div>
      )}

      {!isLoadingTimeSlots && !slotRetrievalErrorMessage && retrievedTimeSlots.length === 0 && (
        <p className="text-sm text-gray-600 font-medium py-4 text-center bg-gray-50 rounded-xl border border-gray-200" role="status">
          Puno na po ang lahat ng bay slots para sa araw na ito. Mangyaring pumili ng ibang petsa.
        </p>
      )}

      {!isLoadingTimeSlots && !slotRetrievalErrorMessage && retrievedTimeSlots.length > 0 && (
        <div
          role="group"
          aria-label={`Time slots for ${selectedCalendarDate}`}
          className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3"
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
                className={`min-h-[52px] py-2.5 px-3 text-xs sm:text-sm font-bold rounded-xl border-2 transition-interactive hover:scale-[1.01] active:scale-[0.99] flex flex-col items-center justify-center select-none focus:outline-none focus-visible:ring-3 focus-visible:ring-[#f4581f] focus-visible:ring-offset-2 ${
                  !candidateSlot.isAvailableForBooking
                    ? 'bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed line-through opacity-60'
                    : isSlotActiveAndSelected
                    ? 'bg-[#f4581f] border-[#f4581f] text-white font-extrabold shadow-md shadow-[#f4581f]/25'
                    : 'bg-white border-gray-200 text-gray-900 hover:border-[#f4581f] hover:text-[#f4581f] hover:shadow-xs'
                }`}
              >
                <span>{candidateSlot.formattedDisplayLabel}</span>
                <span className={`text-[10px] font-medium mt-0.5 ${
                  !candidateSlot.isAvailableForBooking
                    ? 'text-gray-400'
                    : isSlotActiveAndSelected
                    ? 'text-orange-100'
                    : 'text-emerald-700 font-semibold'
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
