'use client';

/**
 * BookingWizard Component
 * Coordinates the 4-step customer appointment reservation workflow.
 * Tailored for Asian & Filipino drivers:
 * - Clear, practical English with natural Filipino automotive phrasing
 * - High-contrast controls readable in bright sunlight or night driving
 * - Transparent PHP (₱) estimates with GCash / Maya / Cash reassurance
 * - Guaranteed 1-car, 1-bay reservation (strictly zero singitan or double-booking)
 * Conforms to W3C specifications for multi-step forms, landmarks, and live status messaging.
 */

import React, { useState } from 'react';
import Image from 'next/image';
import {
  AutomotiveService,
  AppointmentTimeSlot,
  CustomerContactInformation,
  CustomerVehicleInformation,
} from '@/types/booking';
import ServiceSelector, {
  CATALOG_AUTOMOTIVE_SERVICES,
} from './ServiceSelector';
import BookingSlotPicker from './BookingSlotPicker';
import VehicleForm from './VehicleForm';
import { submitCustomerAppointmentBooking } from '@/app/actions/book';
import {
  Calendar,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  AlertTriangle,
  Loader2,
  ShieldCheck,
  Printer,
  RotateCcw,
  Banknote,
  MapPin,
} from 'lucide-react';

interface SelectableCalendarDate {
  dateIsoString: string;
  weekdayAbbreviated: string;
  monthAndDayFormatted: string;
}

export interface BookingWizardProps {
  initialServiceId?: string;
}

export default function BookingWizard({ initialServiceId }: BookingWizardProps = {}) {
  const [currentWizardStep, setCurrentWizardStep] = useState<number>(1);
  const [
    selectedAutomotiveService,
    setSelectedAutomotiveService,
  ] = useState<AutomotiveService | null>(() => {
    if (initialServiceId) {
      const match = CATALOG_AUTOMOTIVE_SERVICES.find((s) => s.id === initialServiceId);
      if (match) return match;
    }
    return CATALOG_AUTOMOTIVE_SERVICES[0];
  });

  const [prevInitialServiceId, setPrevInitialServiceId] = useState<string | undefined>(initialServiceId);

  if (initialServiceId !== prevInitialServiceId) {
    setPrevInitialServiceId(initialServiceId);
    if (initialServiceId) {
      const match = CATALOG_AUTOMOTIVE_SERVICES.find((s) => s.id === initialServiceId);
      if (match) {
        setSelectedAutomotiveService(match);
      }
    }
  }

  // Today in YYYY-MM-DD
  const defaultCurrentDateString = new Date().toISOString().split('T')[0];
  const [selectedCalendarDateIso, setSelectedCalendarDateIso] =
    useState<string>(defaultCurrentDateString);
  const [
    chosenAppointmentTimeSlot,
    setChosenAppointmentTimeSlot,
  ] = useState<AppointmentTimeSlot | null>(null);

  const [customerContactDetails, setCustomerContactDetails] =
    useState<CustomerContactInformation>({
      customerFullName: '',
      customerEmailAddress: '',
      customerPhoneNumber: '',
    });

  const [customerVehicleDetails, setCustomerVehicleDetails] =
    useState<CustomerVehicleInformation>({
      modelYear: new Date().getFullYear(),
      manufacturerMake: '',
      modelName: '',
      licensePlateNumber: '',
      currentOdometerKm: undefined,
    });

  const [customerAdditionalNotes, setCustomerAdditionalNotes] =
    useState<string>('');

  const [isSubmittingAppointment, setIsSubmittingAppointment] =
    useState<boolean>(false);
  const [
    bookingValidationErrorMessage,
    setBookingValidationErrorMessage,
  ] = useState<string | null>(null);
  const [
    confirmedAppointmentReferenceId,
    setConfirmedAppointmentReferenceId,
  ] = useState<string | null>(null);

  // Generate the next 7 business dates
  const selectableCalendarDates: SelectableCalendarDate[] = Array.from(
    { length: 7 },
    (_, dayOffsetIndex) => {
      const prospectiveDate = new Date();
      prospectiveDate.setDate(prospectiveDate.getDate() + dayOffsetIndex);

      const dateIsoString = prospectiveDate.toISOString().split('T')[0];
      const weekdayAbbreviated = prospectiveDate.toLocaleDateString('en-US', {
        weekday: 'short',
      });
      const monthAndDayFormatted = prospectiveDate.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      });

      return {
        dateIsoString,
        weekdayAbbreviated,
        monthAndDayFormatted,
      };
    }
  );

  const handleAdvanceToNextStep = () => {
    setBookingValidationErrorMessage(null);

    if (currentWizardStep === 1 && !selectedAutomotiveService) {
      setBookingValidationErrorMessage('Pumili muna ng serbisyo bago magpatuloy (Please select a service).');
      return;
    }

    if (currentWizardStep === 2 && !chosenAppointmentTimeSlot) {
      setBookingValidationErrorMessage('Pumili ng oras ng inyong reservation (Please select an available 1-hour time slot).');
      return;
    }

    if (currentWizardStep === 3) {
      if (
        !customerContactDetails.customerFullName.trim() ||
        !customerContactDetails.customerPhoneNumber.trim() ||
        !customerContactDetails.customerEmailAddress.trim()
      ) {
        setBookingValidationErrorMessage(
          'Pakikompleto ang Pangalan, Mobile Number, at Email para sa resibo at paalala.'
        );
        return;
      }

      if (
        !customerVehicleDetails.manufacturerMake.trim() ||
        !customerVehicleDetails.modelName.trim()
      ) {
        setBookingValidationErrorMessage(
          'Pakilagay ang Brand/Make at Model ng iyong sasakyan (e.g. Toyota Vios, Mitsubishi Montero).'
        );
        return;
      }
    }

    setCurrentWizardStep((previousStep) => previousStep + 1);
  };

  const handleReturnToPreviousStep = () => {
    setBookingValidationErrorMessage(null);
    setCurrentWizardStep((previousStep) => Math.max(1, previousStep - 1));
  };

  const handleFinalBookingSubmission = async () => {
    if (!selectedAutomotiveService || !chosenAppointmentTimeSlot) {
      return;
    }

    setIsSubmittingAppointment(true);
    setBookingValidationErrorMessage(null);

    const bookingResult = await submitCustomerAppointmentBooking({
      selectedServiceId: selectedAutomotiveService.id,
      appointmentStartDateTimeIso: chosenAppointmentTimeSlot.startDateTimeIso,
      appointmentEndDateTimeIso: chosenAppointmentTimeSlot.endDateTimeIso,
      customerContact: customerContactDetails,
      customerVehicle: customerVehicleDetails,
      customerAdditionalNotes,
    });

    setIsSubmittingAppointment(false);

    if (bookingResult.isSuccess && bookingResult.appointmentReferenceId) {
      setConfirmedAppointmentReferenceId(bookingResult.appointmentReferenceId);
    } else {
      setBookingValidationErrorMessage(
        bookingResult.userFacingErrorMessage ||
          'Hindi nai-record ang appointment. Maaaring nakuha na ng iba ang oras. Pumili ng ibang slot.'
      );
    }
  };

  // SUCCESS CONFIRMATION STATE
  if (confirmedAppointmentReferenceId) {
    return (
      <section
        aria-labelledby="booking-confirmation-heading"
        className="max-w-xl mx-auto bg-white rounded-3xl p-6 sm:p-8 border-2 border-emerald-500/30 shadow-xl text-center space-y-5"
      >
        <div
          className="w-16 h-16 mx-auto bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center border-2 border-emerald-200"
          aria-hidden="true"
        >
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div>
          <span className="text-xs uppercase font-extrabold tracking-wider text-emerald-800 bg-emerald-100 px-3.5 py-1 rounded-full border border-emerald-300">
            Naka-Reserve na ang Inyong Bay · Confirmed
          </span>
          <h2
            id="booking-confirmation-heading"
            className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-3 tracking-tight"
          >
            Confirmed ang Inyong Appointment!
          </h2>
          <p className="text-sm text-gray-600 mt-1.5 leading-relaxed">
            Ipinadala na ang confirmation receipt, map directions, at paalala sa{' '}
            <strong className="text-gray-900 font-bold">
              {customerContactDetails.customerEmailAddress}
            </strong>.
          </p>
        </div>

        {/* Appointment Summary Card */}
        <div className="bg-slate-50 rounded-2xl p-5 text-left space-y-3 text-sm border-2 border-slate-200">
          <div className="flex justify-between items-start gap-3">
            <span className="text-gray-600 font-medium text-xs">Serbisyo / Service</span>
            <span className="font-bold text-gray-900 text-right">
              {selectedAutomotiveService?.name}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-gray-600 font-medium text-xs">Petsa at Oras / Schedule</span>
            <span className="font-bold text-gray-900">
              {selectedCalendarDateIso} ({chosenAppointmentTimeSlot?.formattedDisplayLabel})
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-gray-600 font-medium text-xs">Sasakyan / Vehicle</span>
            <span className="font-bold text-gray-900">
              {customerVehicleDetails.modelYear}{' '}
              {customerVehicleDetails.manufacturerMake}{' '}
              {customerVehicleDetails.modelName}
              {customerVehicleDetails.licensePlateNumber && (
                <span className="ml-1 text-slate-700 bg-slate-200 px-1.5 py-0.5 rounded text-xs font-mono">
                  {customerVehicleDetails.licensePlateNumber}
                </span>
              )}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-gray-600 font-medium text-xs">Tinatayang Bayarin / Estimated</span>
            <span className="font-extrabold text-[#f4581f] text-base">
              ₱{selectedAutomotiveService?.estimatedPriceInPhp.toLocaleString('en-PH')}
            </span>
          </div>

          <div className="flex justify-between items-center border-t border-gray-300 pt-3 text-xs">
            <span className="text-gray-600 font-semibold">Booking Reference Code</span>
            <span className="font-mono font-extrabold text-[#f4581f] text-sm bg-[#fff3ed] px-2 py-0.5 rounded border border-[#fed5c2]">
              {confirmedAppointmentReferenceId}
            </span>
          </div>
        </div>

        {/* Local Driver Reminders */}
        <div className="bg-[#fff3ed] border border-[#fed5c2] rounded-2xl p-4 text-left text-xs text-[#333235] space-y-1.5">
          <p className="font-bold flex items-center gap-1.5 text-[#333235]">
            <MapPin className="w-4 h-4 text-[#f4581f] shrink-0" aria-hidden="true" />
            Paalala para sa araw ng inyong appointment:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-[#333235]/90 leading-relaxed">
            <li>Dumating 10–15 minuto bago ang inyong oras upang maipasok agad sa naka-reserve na bay.</li>
            <li>Ipakita lamang ang Booking Code o sabihin ang inyong pangalan sa front desk.</li>
            <li>Bayad sa talyer pagkatapos ng gawa: Tumatanggap ng <strong>GCash, Maya, Debit/Credit Card, at Cash</strong>.</li>
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl border-2 border-gray-300 text-sm font-bold text-gray-800 hover:bg-gray-100 transition-interactive cursor-pointer hover:scale-[1.01] active:scale-[0.99]"
          >
            <Printer className="w-4 h-4 text-gray-600" aria-hidden="true" />
            <span>I-print ang Resibo</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setConfirmedAppointmentReferenceId(null);
              setCurrentWizardStep(1);
            }}
            className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#f4581f] text-white text-sm font-bold hover:bg-[#dc450e] active:bg-[#c43c0c] transition-interactive shadow-md shadow-[#f4581f]/20 cursor-pointer hover:scale-[1.01] active:scale-[0.99]"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Magpa-schedule ng Ibang Kotse</span>
          </button>
        </div>
      </section>
    );
  }

  const stepLabels = [
    '1. Serbisyo (Service)',
    '2. Oras (Time Slot)',
    '3. Kotse (Details)',
    '4. Kumpirma (Review)',
  ];

  return (
    <div id="booking-wizard" className="max-w-2xl mx-auto bg-white rounded-3xl border-2 border-gray-200/90 shadow-xl overflow-hidden scroll-mt-24">
      {/* Header Landmark */}
      <header className="px-5 sm:px-6 py-5 bg-gradient-to-b from-slate-50 to-white border-b-2 border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 rounded-xl overflow-hidden shadow-sm border border-gray-300 bg-black shrink-0">
              <Image
                src="/logo.jpg"
                alt="Mel Gives Car Solution shop emblem"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div>
              <h2 className="font-extrabold text-gray-900 text-lg sm:text-xl leading-tight">
                Mel Gives Car Solution
              </h2>
              <p className="text-xs text-gray-600 font-medium flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#f4581f]" aria-hidden="true" />
                <span>Alagang Mekaniko · Dedicated 1-Car, 1-Bay Reservation</span>
              </p>
            </div>
          </div>

          <div className="text-right">
            <span className="text-xs font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg border border-slate-200">
              Hakbang {currentWizardStep} / 4
            </span>
          </div>
        </div>

        {/* Step Progress List (W3C Accessible Breadcrumb Pattern) */}
        <nav aria-label="Booking process progress">
          <ol className="grid grid-cols-4 gap-2 list-none p-0 m-0">
            {stepLabels.map((stepTitle, stepIndex) => {
              const stepNumber = stepIndex + 1;
              const isCurrentStep = currentWizardStep === stepNumber;
              const isCompletedStep = currentWizardStep > stepNumber;

              return (
                <li key={stepTitle} className="space-y-1">
                  <div
                    className={`h-2 rounded-full transition-all duration-300 ${
                      isCompletedStep || isCurrentStep ? 'bg-[#f4581f]' : 'bg-gray-200'
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    className={`text-[10px] sm:text-xs block truncate font-semibold ${
                      isCurrentStep
                        ? 'text-[#f4581f] font-extrabold'
                        : isCompletedStep
                        ? 'text-gray-800'
                        : 'text-gray-400'
                    }`}
                  >
                    {stepTitle}
                  </span>
                </li>
              );
            })}
          </ol>
        </nav>
      </header>

      {/* Main Form Body */}
      <div className="p-5 sm:p-6">
        {bookingValidationErrorMessage && (
          <div
            role="alert"
            className="mb-4 flex items-center gap-2 p-3 text-sm text-red-800 bg-red-50 border-2 border-red-300 rounded-xl font-medium"
          >
            <AlertTriangle className="w-4 h-4 shrink-0 text-red-600" aria-hidden="true" />
            <span>{bookingValidationErrorMessage}</span>
          </div>
        )}

        {/* STEP 1: Select Service */}
        {currentWizardStep === 1 && (
          <ServiceSelector
            currentlySelectedServiceId={selectedAutomotiveService?.id || null}
            onServiceSelectionChange={(chosenService) =>
              setSelectedAutomotiveService(chosenService)
            }
          />
        )}

        {/* STEP 2: Date & Slot Picker */}
        {currentWizardStep === 2 && (
          <div className="space-y-5">
            <fieldset className="border-0 p-0 m-0">
              <legend className="text-sm font-bold text-gray-900 mb-1 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#f4581f]" aria-hidden="true" />
                <span>Hakbang 2: Choose an Appointment Date / Piliin ang Araw</span>
              </legend>
              <p className="text-xs text-gray-600 mb-3">
                Select your preferred day. Booked slots are strictly locked to prevent waiting or long queues.
              </p>

              <div
                role="group"
                aria-label="Upcoming calendar dates"
                className="flex gap-2 overflow-x-auto pb-2 scrollbar-none"
              >
                {selectableCalendarDates.map((calendarDate) => {
                  const isDateSelected =
                    selectedCalendarDateIso === calendarDate.dateIsoString;

                  return (
                    <button
                      key={calendarDate.dateIsoString}
                      type="button"
                      aria-pressed={isDateSelected}
                      aria-label={`${calendarDate.weekdayAbbreviated}, ${calendarDate.monthAndDayFormatted}`}
                      onClick={() => {
                        setSelectedCalendarDateIso(calendarDate.dateIsoString);
                        setChosenAppointmentTimeSlot(null);
                      }}
                      className={`flex flex-col items-center py-2.5 px-3.5 rounded-2xl border-2 text-xs min-w-[76px] transition-interactive cursor-pointer hover:scale-[1.02] active:scale-[0.98] shrink-0 select-none focus:outline-none focus-visible:ring-3 focus-visible:ring-[#f4581f] focus-visible:ring-offset-2 ${
                        isDateSelected
                          ? 'bg-[#f4581f] border-[#f4581f] text-white font-bold shadow-md shadow-[#f4581f]/25'
                          : 'bg-white border-gray-200 text-gray-800 hover:border-[#f4581f]'
                      }`}
                    >
                      <span className="uppercase text-[11px] font-semibold opacity-90">
                        {calendarDate.weekdayAbbreviated}
                      </span>
                      <span className="text-sm font-extrabold mt-0.5">
                        {calendarDate.monthAndDayFormatted}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <BookingSlotPicker
              selectedCalendarDate={selectedCalendarDateIso}
              selectedSlotStartTimeIso={
                chosenAppointmentTimeSlot?.startDateTimeIso || null
              }
              onSlotSelected={(slot) => setChosenAppointmentTimeSlot(slot)}
            />
          </div>
        )}

        {/* STEP 3: Vehicle and Contact Information */}
        {currentWizardStep === 3 && (
          <VehicleForm
            customerContactDetails={customerContactDetails}
            customerVehicleDetails={customerVehicleDetails}
            customerAdditionalNotes={customerAdditionalNotes}
            onCustomerContactChange={(updatedFields) =>
              setCustomerContactDetails((prev) => ({ ...prev, ...updatedFields }))
            }
            onCustomerVehicleChange={(updatedFields) =>
              setCustomerVehicleDetails((prev) => ({ ...prev, ...updatedFields }))
            }
            onCustomerNotesChange={(updatedNotes) =>
              setCustomerAdditionalNotes(updatedNotes)
            }
          />
        )}

        {/* STEP 4: Review and Confirmation */}
        {currentWizardStep === 4 && (
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide">
                Hakbang 4: Review Your Booking Details / Kumpirmahin ang Reserbasyon
              </h3>
              <p className="text-xs text-gray-600 mt-0.5">
                Pakisuri ang mga detalye bago i-confirm ang inyong bay slot.
              </p>
            </div>

            <div className="bg-slate-50 border-2 border-slate-200 rounded-2xl p-5 space-y-3.5 text-sm">
              <div className="flex justify-between items-start gap-3 pb-2.5 border-b border-gray-200">
                <span className="text-gray-600 font-semibold text-xs">Serbisyo / Service</span>
                <span className="font-bold text-gray-900 text-right">
                  {selectedAutomotiveService?.name}
                </span>
              </div>

              <div className="flex justify-between items-center pb-2.5 border-b border-gray-200">
                <span className="text-gray-600 font-semibold text-xs">Araw at Oras / Window</span>
                <span className="font-bold text-gray-900">
                  {selectedCalendarDateIso} ({chosenAppointmentTimeSlot?.formattedDisplayLabel})
                </span>
              </div>

              <div className="flex justify-between items-center pb-2.5 border-b border-gray-200">
                <span className="text-gray-600 font-semibold text-xs">Sasakyan / Vehicle</span>
                <span className="font-bold text-gray-900">
                  {customerVehicleDetails.modelYear}{' '}
                  {customerVehicleDetails.manufacturerMake}{' '}
                  {customerVehicleDetails.modelName}{' '}
                  {customerVehicleDetails.licensePlateNumber ? (
                    <span className="ml-1 text-slate-700 bg-slate-200 px-1.5 py-0.5 rounded text-xs font-mono">
                      {customerVehicleDetails.licensePlateNumber}
                    </span>
                  ) : ''}
                </span>
              </div>

              {customerVehicleDetails.currentOdometerKm && (
                <div className="flex justify-between items-center pb-2.5 border-b border-gray-200">
                  <span className="text-gray-600 font-semibold text-xs">Odometer Mileage</span>
                  <span className="font-bold text-gray-900">
                    {customerVehicleDetails.currentOdometerKm.toLocaleString()} km
                  </span>
                </div>
              )}

              <div className="flex justify-between items-center pb-2.5 border-b border-gray-200">
                <span className="text-gray-600 font-semibold text-xs">May-ari / Customer</span>
                <span className="font-bold text-gray-900">
                  {customerContactDetails.customerFullName} · {customerContactDetails.customerPhoneNumber}
                </span>
              </div>

              <div className="flex justify-between items-center pt-1 text-base">
                <span className="font-bold text-gray-800">Tinatayang Halaga / Estimated Total</span>
                <span className="font-extrabold text-[#f4581f] text-lg">
                  ~₱{selectedAutomotiveService?.estimatedPriceInPhp.toLocaleString('en-PH')}
                </span>
              </div>
            </div>

            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 flex items-start gap-2.5 text-xs text-emerald-950">
              <Banknote className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-bold text-emerald-900">Walang Advance Payment o Credit Card na Kailangan</p>
                <p className="text-emerald-800 mt-0.5 leading-relaxed">
                  Bayad sa shop pagkatapos masuri at ma-test drive ang inyong sasakyan. Tumatanggap kami ng <strong>GCash, Maya, Debit/Credit Card, at Cash</strong>.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Navigation Footer Controls */}
      <footer className="px-5 sm:px-6 py-4 bg-slate-50 border-t-2 border-gray-100 flex items-center justify-between">
        {currentWizardStep > 1 ? (
          <button
            type="button"
            onClick={handleReturnToPreviousStep}
            disabled={isSubmittingAppointment}
            className="flex items-center gap-1 px-4 py-2.5 text-sm font-bold text-gray-700 hover:text-gray-900 transition-interactive cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-400"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            <span>Bumalik / Back</span>
          </button>
        ) : (
          <div aria-hidden="true" />
        )}

        {currentWizardStep < 4 ? (
          <button
            type="button"
            onClick={handleAdvanceToNextStep}
            className="flex items-center gap-1.5 px-6 py-3 rounded-xl bg-[#f4581f] text-white text-sm font-bold hover:bg-[#dc450e] active:bg-[#c43c0c] transition-interactive shadow-sm shadow-[#f4581f]/20 hover:scale-[1.01] active:scale-[0.99] cursor-pointer focus:outline-none focus-visible:ring-3 focus-visible:ring-[#f4581f] focus-visible:ring-offset-2"
          >
            <span>Magpatuloy / Next</span>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleFinalBookingSubmission}
            disabled={isSubmittingAppointment}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#f4581f] text-white text-sm font-bold hover:bg-[#dc450e] active:bg-[#c43c0c] transition-interactive shadow-md shadow-[#f4581f]/25 disabled:opacity-50 hover:scale-[1.01] active:scale-[0.99] cursor-pointer focus:outline-none focus-visible:ring-3 focus-visible:ring-[#f4581f] focus-visible:ring-offset-2"
          >
            {isSubmittingAppointment ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>Nire-reserve ang Inyong Bay...</span>
              </>
            ) : (
              <span>I-confirm ang Appointment</span>
            )}
          </button>
        )}
      </footer>
    </div>
  );
}
