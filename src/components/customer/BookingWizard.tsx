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

import React, { useState, useMemo } from 'react';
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
  CalendarDays,
  Info,
} from 'lucide-react';

/**
 * Safely formats a Date object into a YYYY-MM-DD local timezone string.
 * Avoids ISO UTC day-shift anomalies across midnight in UTC+8 (Philippines).
 */
function toLocalIsoDateString(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

const MONTH_NAMES = [
  { en: 'January', fil: 'Enero' },
  { en: 'February', fil: 'Pebrero' },
  { en: 'March', fil: 'Marso' },
  { en: 'April', fil: 'Abril' },
  { en: 'May', fil: 'Mayo' },
  { en: 'June', fil: 'Hunyo' },
  { en: 'July', fil: 'Hulyo' },
  { en: 'August', fil: 'Agosto' },
  { en: 'September', fil: 'Setyembre' },
  { en: 'October', fil: 'Oktubre' },
  { en: 'November', fil: 'Nobyembre' },
  { en: 'December', fil: 'Disyembre' },
];

const WEEKDAY_NAMES = [
  { short: 'Lin', en: 'Sun', full: 'Linggo (Sunday)' },
  { short: 'Lun', en: 'Mon', full: 'Lunes (Monday)' },
  { short: 'Mar', en: 'Tue', full: 'Martes (Tuesday)' },
  { short: 'Miy', en: 'Wed', full: 'Miyerkules (Wednesday)' },
  { short: 'Huw', en: 'Thu', full: 'Huwebes (Thursday)' },
  { short: 'Biy', en: 'Fri', full: 'Biyernes (Friday)' },
  { short: 'Sab', en: 'Sat', full: 'Sabado (Saturday)' },
];

export interface BookingWizardProps {
  initialServiceId?: string;
  initialStep?: number;
  onClose?: () => void;
  isModal?: boolean;
}

export default function BookingWizard({
  initialServiceId,
  initialStep = 1,
  onClose,
  isModal = false,
}: BookingWizardProps = {}) {
  const [currentWizardStep, setCurrentWizardStep] = useState<number>(initialStep);
  const [
    selectedAutomotiveService,
    setSelectedAutomotiveService,
  ] = useState<AutomotiveService | null>(() => {
    if (initialServiceId) {
      const match = CATALOG_AUTOMOTIVE_SERVICES.find((s) => s.id === initialServiceId);
      if (match) return match;
    }
    const heavyPmsMatch = CATALOG_AUTOMOTIVE_SERVICES.find((s) => s.id === 'service-heavy-pms');
    return heavyPmsMatch || CATALOG_AUTOMOTIVE_SERVICES[0];
  });

  const [prevInitialServiceId, setPrevInitialServiceId] = useState<string | undefined>(initialServiceId);
  const [prevInitialStep, setPrevInitialStep] = useState<number | undefined>(initialStep);

  // Today date reference at 00:00:00 local time
  const todayDateObj = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  // 1-Year maximum reservation boundary (365 days out)
  const maxSelectableDateObj = useMemo(() => {
    const d = new Date(todayDateObj);
    d.setDate(d.getDate() + 365);
    return d;
  }, [todayDateObj]);

  const todayIsoString = useMemo(
    () => toLocalIsoDateString(todayDateObj),
    [todayDateObj]
  );

  const [selectedCalendarDateIso, setSelectedCalendarDateIso] =
    useState<string>(() => toLocalIsoDateString(new Date()));

  // Calendar View month & year (Google Calendar interactive navigation)
  const [calendarViewYear, setCalendarViewYear] = useState<number>(() =>
    new Date().getFullYear()
  );
  const [calendarViewMonth, setCalendarViewMonth] = useState<number>(() =>
    new Date().getMonth()
  );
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

  // Synchronize internal state when props change across trigger invocations
  if (initialServiceId !== prevInitialServiceId || initialStep !== prevInitialStep) {
    setPrevInitialServiceId(initialServiceId);
    setPrevInitialStep(initialStep);
    if (initialServiceId) {
      const match = CATALOG_AUTOMOTIVE_SERVICES.find((s) => s.id === initialServiceId);
      if (match) {
        setSelectedAutomotiveService(match);
      }
    } else {
      const heavyPmsMatch = CATALOG_AUTOMOTIVE_SERVICES.find((s) => s.id === 'service-heavy-pms');
      setSelectedAutomotiveService(heavyPmsMatch || CATALOG_AUTOMOTIVE_SERVICES[0]);
    }
    if (initialStep !== undefined) {
      setCurrentWizardStep(initialStep);
    }
    setBookingValidationErrorMessage(null);
    setConfirmedAppointmentReferenceId(null);
  }

  const [showFullMonthCalendar, setShowFullMonthCalendar] = useState<boolean>(false);

  // 7-Day Quick Touch Strip (Next 7 Days)
  const upcomingSevenDays = useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(todayDateObj);
      d.setDate(d.getDate() + i);
      const iso = toLocalIsoDateString(d);
      const dayOfWeek = d.getDay();
      const dayNamesShort = ['Linggo', 'Lunes', 'Martes', 'Miyerkules', 'Huwebes', 'Biyernes', 'Sabado'];
      const monthNamesShort = ['Ene', 'Peb', 'Mar', 'Abr', 'May', 'Hun', 'Hul', 'Ago', 'Set', 'Okt', 'Nob', 'Dis'];
      const label = i === 0 ? 'Ngayon' : i === 1 ? 'Bukas' : dayNamesShort[dayOfWeek];
      return {
        iso,
        label,
        dayNumber: d.getDate(),
        monthName: monthNamesShort[d.getMonth()],
        offsetDays: i,
        isSunday: dayOfWeek === 0,
      };
    });
  }, [todayDateObj]);

  // Calendar month boundary navigation guards
  const canNavigateToPrevMonth =
    calendarViewYear > todayDateObj.getFullYear() ||
    (calendarViewYear === todayDateObj.getFullYear() &&
      calendarViewMonth > todayDateObj.getMonth());

  const canNavigateToNextMonth =
    calendarViewYear < maxSelectableDateObj.getFullYear() ||
    (calendarViewYear === maxSelectableDateObj.getFullYear() &&
      calendarViewMonth < maxSelectableDateObj.getMonth());

  const handlePrevMonth = () => {
    if (!canNavigateToPrevMonth) return;
    if (calendarViewMonth === 0) {
      setCalendarViewYear((prev) => prev - 1);
      setCalendarViewMonth(11);
    } else {
      setCalendarViewMonth((prev) => prev - 1);
    }
  };

  const handleNextMonth = () => {
    if (!canNavigateToNextMonth) return;
    if (calendarViewMonth === 11) {
      setCalendarViewYear((prev) => prev + 1);
      setCalendarViewMonth(0);
    } else {
      setCalendarViewMonth((prev) => prev + 1);
    }
  };

  const handleJumpToToday = () => {
    const now = new Date();
    setCalendarViewYear(now.getFullYear());
    setCalendarViewMonth(now.getMonth());
    setSelectedCalendarDateIso(toLocalIsoDateString(now));
    setChosenAppointmentTimeSlot(null);
  };

  const handleSelectDate = (dateIso: string) => {
    setSelectedCalendarDateIso(dateIso);
    setChosenAppointmentTimeSlot(null);
  };

  const handleQuickChipSelect = (offsetDays: number) => {
    const target = new Date(todayDateObj);
    target.setDate(target.getDate() + offsetDays);
    setCalendarViewYear(target.getFullYear());
    setCalendarViewMonth(target.getMonth());
    setSelectedCalendarDateIso(toLocalIsoDateString(target));
    setChosenAppointmentTimeSlot(null);
  };

  // Quick 1-tap booking shortcuts
  const quickDateChips = useMemo(() => {
    const dayOfWeek = todayDateObj.getDay();
    const daysUntilSaturday = dayOfWeek === 6 ? 7 : 6 - dayOfWeek;

    const candidateChips = [
      { label: 'Ngayon (Today)', offsetDays: 0 },
      { label: 'Bukas (Tomorrow)', offsetDays: 1 },
      { label: 'Sa Sabado (Sat)', offsetDays: daysUntilSaturday },
      { label: '+1 Linggo (Next Wk)', offsetDays: 7 },
      { label: '+1 Buwan (+30 Days)', offsetDays: 30 },
    ];

    return candidateChips.filter(
      (chip, idx, self) =>
        idx === self.findIndex((c) => c.offsetDays === chip.offsetDays)
    );
  }, [todayDateObj]);

  // Google Calendar 7xN Day Grid generator for the active month view
  const calendarDaysInGrid = useMemo(() => {
    const firstDayOfWeek = new Date(
      calendarViewYear,
      calendarViewMonth,
      1
    ).getDay();
    const totalDaysInMonth = new Date(
      calendarViewYear,
      calendarViewMonth + 1,
      0
    ).getDate();

    const blankLeadingCells = Array.from({ length: firstDayOfWeek }, (_, idx) => ({
      key: `blank-${idx}`,
      dayNumber: null,
      isoString: '',
      isPast: false,
      isBeyondMax: false,
      isToday: false,
      isSelected: false,
      isDisabled: true,
    }));

    const dateCells = Array.from({ length: totalDaysInMonth }, (_, idx) => {
      const dayNumber = idx + 1;
      const dateInstance = new Date(
        calendarViewYear,
        calendarViewMonth,
        dayNumber
      );
      dateInstance.setHours(0, 0, 0, 0);
      const isoString = toLocalIsoDateString(dateInstance);
      const isPast = dateInstance.getTime() < todayDateObj.getTime();
      const isBeyondMax = dateInstance.getTime() > maxSelectableDateObj.getTime();
      const isToday = isoString === todayIsoString;
      const isSelected = isoString === selectedCalendarDateIso;
      const isDisabled = isPast || isBeyondMax;

      return {
        key: isoString,
        dayNumber,
        isoString,
        isPast,
        isBeyondMax,
        isToday,
        isSelected,
        isDisabled,
      };
    });

    return [...blankLeadingCells, ...dateCells];
  }, [
    calendarViewYear,
    calendarViewMonth,
    selectedCalendarDateIso,
    todayDateObj,
    maxSelectableDateObj,
    todayIsoString,
  ]);

  const daysDifferenceFromToday = useMemo(() => {
    try {
      const [y, m, d] = selectedCalendarDateIso.split('-').map(Number);
      const selected = new Date(y, m - 1, d);
      selected.setHours(0, 0, 0, 0);
      return Math.round(
        (selected.getTime() - todayDateObj.getTime()) / (1000 * 60 * 60 * 24)
      );
    } catch {
      return 0;
    }
  }, [selectedCalendarDateIso, todayDateObj]);

  const formattedSelectedDateDisplay = useMemo(() => {
    try {
      const [y, m, d] = selectedCalendarDateIso.split('-').map(Number);
      const selected = new Date(y, m - 1, d);
      return selected.toLocaleDateString('en-PH', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      });
    } catch {
      return selectedCalendarDateIso;
    }
  }, [selectedCalendarDateIso]);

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
        !customerContactDetails.customerPhoneNumber.trim()
      ) {
        setBookingValidationErrorMessage(
          'Pakikompleto ang Pangalan at Mobile Number para sa kumpirmasyon at SMS paalala.'
        );
        return;
      }

      if (!customerVehicleDetails.manufacturerMake.trim()) {
        setBookingValidationErrorMessage(
          'Pakilagay ang Brand/Make ng iyong sasakyan (e.g. Toyota, Mitsubishi, Honda).'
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
        className="max-w-xl mx-auto mel-booking-confirmed-card shadow-xl"
      >
        <div
          className="mel-booking-confirmed-icon-box"
          aria-hidden="true"
        >
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div>
          <span className="text-xs uppercase font-extrabold tracking-wider text-emerald-800 bg-emerald-100 px-3.5 py-1 rounded-full border border-emerald-300">
            Naka-Reserve na ang Garahe · Confirmed
          </span>
          <h2
            id="booking-confirmation-heading"
            className="mel-booking-confirmed-title mt-3"
          >
            Confirmed ang Inyong Appointment!
          </h2>
          <p className="mel-booking-confirmed-subtitle">
            Ipinadala na ang confirmation details at paalala via SMS sa{' '}
            <strong className="text-gray-900 font-bold">
              {customerContactDetails.customerPhoneNumber}
            </strong>.
          </p>
        </div>

        {/* Appointment Summary Card */}
        <div className="mel-booking-confirmed-details">
          <div className="mel-booking-confirmed-row">
            <span className="mel-booking-confirmed-label">Serbisyo / Service</span>
            <span className="mel-booking-confirmed-value text-right">
              {selectedAutomotiveService?.name}
            </span>
          </div>

          <div className="mel-booking-confirmed-row">
            <span className="mel-booking-confirmed-label">Petsa at Oras / Schedule</span>
            <span className="mel-booking-confirmed-value">
              {formattedSelectedDateDisplay} ({chosenAppointmentTimeSlot?.formattedDisplayLabel})
            </span>
          </div>

          <div className="mel-booking-confirmed-row">
            <span className="mel-booking-confirmed-label">Sasakyan / Vehicle</span>
            <span className="mel-booking-confirmed-value">
              {[
                customerVehicleDetails.modelYear,
                customerVehicleDetails.manufacturerMake,
                customerVehicleDetails.modelName,
              ]
                .filter(Boolean)
                .join(' ')}
              {customerVehicleDetails.licensePlateNumber && (
                <span className="mel-review-plate-badge ml-1.5">
                  {customerVehicleDetails.licensePlateNumber}
                </span>
              )}
            </span>
          </div>

          <div className="mel-booking-confirmed-row">
            <span className="mel-booking-confirmed-label">Tinatayang Bayarin / Estimated</span>
            <span className="mel-booking-confirmed-price">
              ₱{selectedAutomotiveService?.estimatedPriceInPhp.toLocaleString('en-PH')}
            </span>
          </div>

          <div className="mel-booking-confirmed-row-border">
            <span className="mel-booking-confirmed-label font-semibold">Booking Reference Code</span>
            <span className="mel-booking-confirmed-code">
              {confirmedAppointmentReferenceId}
            </span>
          </div>
        </div>

        {/* Local Driver Reminders */}
        <div className="mel-booking-confirmed-reminders">
          <p className="mel-booking-confirmed-reminders-title">
            <MapPin className="w-4 h-4 text-[#CE7F20] shrink-0" aria-hidden="true" />
            Paalala para sa araw ng inyong appointment:
          </p>
          <ul className="mel-booking-confirmed-reminders-list">
            <li>Dumating 10–15 minuto bago ang inyong oras upang maipasok agad sa garahe.</li>
            <li>Ipakita lamang ang Booking Code o sabihin ang inyong pangalan sa front desk.</li>
            <li>Bayad sa talyer pagkatapos ng gawa: Tumatanggap ng <strong>GCash, Maya, Debit/Credit Card, at Cash</strong>.</li>
          </ul>
        </div>

        <div className="mel-booking-confirmed-actions">
          <button
            type="button"
            onClick={() => window.print()}
            className="mel-booking-btn-print"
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
            className="mel-booking-btn-reset"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Magpa-schedule ng Ibang Kotse</span>
          </button>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="mel-booking-btn-close"
            >
              <span>Isara (Done)</span>
            </button>
          )}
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
    <div id="booking-wizard-card" className="mel-wizard-card">
      {/* Header Landmark */}
      <header className="mel-wizard-card-header">
        <div className="mel-wizard-card-header-top">
          <div className="mel-wizard-brand">
            <div className="mel-wizard-logo">
              <Image
                src="/logo.webp"
                alt="Mel Gives Car Solution shop emblem"
                fill
                sizes="48px"
                className="object-cover"
                priority
              />
            </div>
            <div>
              <h2 className="mel-wizard-card-title">
                Mel Gives Car Solution
              </h2>
              <p className="mel-wizard-card-subtitle">
                <ShieldCheck className="w-3.5 h-3.5 text-[#607938]" aria-hidden="true" />
                <span>Alagang Mekaniko · Pribadong 1-Car Garahe</span>
              </p>
            </div>
          </div>

          <div className="text-right">
            <span className="mel-wizard-step-badge">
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
                    className={`mel-wizard-progress-bar ${
                      isCompletedStep || isCurrentStep
                        ? 'mel-wizard-progress-bar-active'
                        : 'mel-wizard-progress-bar-inactive'
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    className={`mel-wizard-step-label ${
                      isCurrentStep
                        ? 'mel-wizard-step-label-active'
                        : isCompletedStep
                        ? 'mel-wizard-step-label-completed'
                        : 'mel-wizard-step-label-pending'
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
      <div className="mel-wizard-body">
        {bookingValidationErrorMessage && (
          <div
            role="alert"
            className="mel-wizard-alert"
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
              <legend className="text-sm font-bold text-[#533416] mb-1 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#CE7F20]" aria-hidden="true" />
                <span>Hakbang 2: Choose an Appointment Date / Piliin ang Araw (Up to 1 Year Ahead)</span>
              </legend>
              <p className="text-xs text-gray-600 mb-3">
                Pumili ng araw mula ngayon hanggang sa susunod na 365 na araw. Naka-lock ang oras upang matiyak na walang singitan sa talyer.
              </p>

              {/* Primary 7-Day Quick Touch Strip (Next 7 Days) */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-(--foreground) flex items-center gap-1.5">
                  <CalendarDays className="w-3.5 h-3.5 text-[#CE7F20]" aria-hidden="true" />
                  <span>Pumili ng Araw ngayong Linggo (Next 7 Days):</span>
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2">
                  {upcomingSevenDays.map((day) => {
                    const isSelected = selectedCalendarDateIso === day.iso;
                    return (
                      <button
                        key={day.iso}
                        type="button"
                        onClick={() => {
                          setSelectedCalendarDateIso(day.iso);
                          setChosenAppointmentTimeSlot(null);
                        }}
                        className={`p-2.5 rounded-xl border text-center transition-interactive min-h-11 flex flex-col items-center justify-center cursor-pointer ${
                          isSelected
                            ? 'bg-[#CE7F20] text-white border-[#CE7F20] shadow-md ring-2 ring-[#CE7F20]/30'
                            : 'bg-(--surface) text-(--foreground) border-(--border) hover:bg-(--surface-alt)'
                        }`}
                      >
                        <span className={`text-[11px] font-bold ${isSelected ? 'text-white' : 'text-[#CE7F20]'}`}>
                          {day.label}
                        </span>
                        <span className="text-base font-extrabold leading-tight">
                          {day.dayNumber}
                        </span>
                        <span className={`text-[10px] ${isSelected ? 'text-white/90' : 'text-(--muted-foreground)'}`}>
                          {day.monthName}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => setShowFullMonthCalendar((prev) => !prev)}
                    className="text-xs font-semibold text-[#CE7F20] hover:underline inline-flex items-center gap-1.5 cursor-pointer py-1"
                  >
                    <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {showFullMonthCalendar
                        ? 'Itago ang buong kalendaryo ▲'
                        : 'Pumili ng ibang buwan o mas malayong petsa (Up to 1 Year Ahead) ▼'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Expandable Google Calendar-Style 1-Year Date Picker */}
              {(showFullMonthCalendar || !upcomingSevenDays.some((d) => d.iso === selectedCalendarDateIso)) && (
              <div className="mel-calendar-container" aria-label="Appointment date selector">
                {/* Quick Date Shortcut Chips */}
                <div
                  role="group"
                  aria-label="Quick date options"
                  className="mel-calendar-quick-chips"
                >
                  <span className="text-xs font-bold text-(--muted-foreground) shrink-0 flex items-center gap-1 mr-1">
                    <CalendarDays className="w-3.5 h-3.5 text-[#CE7F20]" aria-hidden="true" />
                    <span>Quick:</span>
                  </span>
                  {quickDateChips.map((chip) => {
                    const chipTarget = new Date(todayDateObj);
                    chipTarget.setDate(chipTarget.getDate() + chip.offsetDays);
                    const chipIso = toLocalIsoDateString(chipTarget);
                    const isChipActive = selectedCalendarDateIso === chipIso;

                    return (
                      <button
                        key={chip.label}
                        type="button"
                        aria-pressed={isChipActive}
                        onClick={() => handleQuickChipSelect(chip.offsetDays)}
                        className={`mel-calendar-chip-btn ${
                          isChipActive
                            ? 'mel-calendar-chip-btn-active'
                            : 'mel-calendar-chip-btn-inactive'
                        }`}
                      >
                        <span>{chip.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Calendar Month & Navigation Header */}
                <div className="mel-calendar-header">
                  <div className="flex items-baseline gap-2">
                    <h4 className="text-sm sm:text-base font-extrabold text-(--foreground)">
                      {MONTH_NAMES[calendarViewMonth].en} {calendarViewYear}
                    </h4>
                    <span className="text-xs font-semibold text-(--muted-foreground)">
                      ({MONTH_NAMES[calendarViewMonth].fil})
                    </span>
                  </div>

                  <div className="mel-calendar-nav-group">
                    <button
                      type="button"
                      onClick={handleJumpToToday}
                      className="mel-calendar-today-btn"
                      title="Tumalon pabalik sa kasalukuyang buwan at araw"
                    >
                      Ngayon (Today)
                    </button>
                    <button
                      type="button"
                      onClick={handlePrevMonth}
                      disabled={!canNavigateToPrevMonth}
                      aria-label="Nakaraang buwan (Previous month)"
                      className="mel-calendar-nav-btn"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextMonth}
                      disabled={!canNavigateToNextMonth}
                      aria-label="Susunod na buwan (Next month)"
                      className="mel-calendar-nav-btn"
                    >
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Weekday Labels Header */}
                <div className="mel-calendar-weekdays" role="row">
                  {WEEKDAY_NAMES.map((weekday) => (
                    <div
                      key={weekday.en}
                      role="columnheader"
                      aria-label={weekday.full}
                      className="mel-calendar-weekday"
                    >
                      <span className="sm:hidden">{weekday.en.slice(0, 2)}</span>
                      <span className="hidden sm:inline">{weekday.short} / {weekday.en}</span>
                    </div>
                  ))}
                </div>

                {/* Days Grid */}
                <div
                  role="grid"
                  aria-label={`${MONTH_NAMES[calendarViewMonth].en} ${calendarViewYear} calendar`}
                  className="mel-calendar-grid"
                >
                  {calendarDaysInGrid.map((cell) => {
                    if (cell.dayNumber === null) {
                      return (
                        <div
                          key={cell.key}
                          className="mel-calendar-day-blank"
                          aria-hidden="true"
                        />
                      );
                    }

                    return (
                      <button
                        key={cell.key}
                        type="button"
                        disabled={cell.isDisabled}
                        aria-label={`${cell.dayNumber} ${MONTH_NAMES[calendarViewMonth].en} ${calendarViewYear}`}
                        aria-pressed={cell.isSelected}
                        aria-disabled={cell.isDisabled}
                        onClick={() => handleSelectDate(cell.isoString)}
                        className={`mel-calendar-day-btn ${
                          cell.isSelected
                            ? 'mel-calendar-day-selected'
                            : cell.isDisabled
                            ? 'mel-calendar-day-disabled'
                            : 'mel-calendar-day-default'
                        } ${cell.isToday ? 'mel-calendar-day-today' : ''}`}
                      >
                        <span className="mel-calendar-day-number">{cell.dayNumber}</span>
                        {cell.isToday && (
                          <span className="mel-calendar-day-today-badge">
                            Ngayon
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Selected Date Summary & Horizon Notice */}
                <div className="mel-calendar-selected-summary">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#CE7F20] shrink-0" aria-hidden="true" />
                    <span className="font-semibold text-(--foreground)">
                      Napiling Petsa: <strong className="font-extrabold text-(--foreground)">{formattedSelectedDateDisplay}</strong>
                    </span>
                  </div>
                  {daysDifferenceFromToday > 0 && (
                    <span className="text-[11px] font-bold text-(--muted-foreground)">
                      {daysDifferenceFromToday === 1
                        ? 'Bukas (Tomorrow)'
                        : `${daysDifferenceFromToday} araw mula ngayon (${Math.round(daysDifferenceFromToday / 30)} buwan)`}
                    </span>
                  )}
                </div>

                {daysDifferenceFromToday > 60 && (
                  <div className="mel-calendar-advance-notice">
                    <Info className="w-4 h-4 text-[#CE7F20] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-bold text-xs text-(--foreground)">
                        Advance Reservation ({daysDifferenceFromToday} araw bago ang gawa)
                      </p>
                      <p className="text-[11px] text-(--muted-foreground) mt-0.5 leading-relaxed">
                        Naka-reserve na ang garahe bay para sa iyong kotse. Magpapadala kami ng SMS paalala at re-verification ng kailangang piyesa 48 oras bago ang inyong takdang araw.
                      </p>
                    </div>
                  </div>
                )}
              </div>
              )}
            </fieldset>

            <BookingSlotPicker
              selectedCalendarDate={selectedCalendarDateIso}
              selectedSlotStartTimeIso={
                chosenAppointmentTimeSlot?.startDateTimeIso || null
              }
              onSlotSelected={(slot) => setChosenAppointmentTimeSlot(slot)}
              serviceDurationMinutes={selectedAutomotiveService?.durationInMinutes}
              serviceName={selectedAutomotiveService?.name}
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
            <div className="mel-review-header">
              <h3 className="mel-review-title">
                Hakbang 4: Review Your Booking Details / Kumpirmahin ang Reserbasyon
              </h3>
              <p className="mel-review-subtitle">
                Pakisuri ang mga detalye bago i-confirm ang inyong reservation sa garahe.
              </p>
            </div>

            <div className="mel-review-card">
              <div className="mel-review-row-top">
                <span className="mel-review-label">Serbisyo / Service</span>
                <span className="mel-review-value text-right">
                  {selectedAutomotiveService?.name}
                </span>
              </div>

              <div className="mel-review-row">
                <span className="mel-review-label">Araw at Oras / Window</span>
                <span className="mel-review-value">
                  {formattedSelectedDateDisplay} ({chosenAppointmentTimeSlot?.formattedDisplayLabel})
                </span>
              </div>

              <div className="mel-review-row">
                <span className="mel-review-label">Sasakyan / Vehicle</span>
                <span className="mel-review-value">
                  {[
                    customerVehicleDetails.modelYear,
                    customerVehicleDetails.manufacturerMake,
                    customerVehicleDetails.modelName,
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  {customerVehicleDetails.licensePlateNumber && (
                    <span className="mel-review-plate-badge ml-1.5">
                      {customerVehicleDetails.licensePlateNumber}
                    </span>
                  )}
                </span>
              </div>

              {customerVehicleDetails.currentOdometerKm && (
                <div className="mel-review-row">
                  <span className="mel-review-label">Odometer Mileage</span>
                  <span className="mel-review-value">
                    {customerVehicleDetails.currentOdometerKm.toLocaleString()} km
                  </span>
                </div>
              )}

              <div className="mel-review-row">
                <span className="mel-review-label">May-ari / Customer</span>
                <span className="mel-review-value">
                  {customerContactDetails.customerFullName} · {customerContactDetails.customerPhoneNumber}
                </span>
              </div>

              <div className="mel-review-total-row">
                <span className="mel-review-total-label">Tinatayang Halaga / Estimated Total</span>
                <span className="mel-review-total-value">
                  ~₱{selectedAutomotiveService?.estimatedPriceInPhp.toLocaleString('en-PH')}
                </span>
              </div>
            </div>

            <div className="mel-review-notice">
              <Banknote className="w-4 h-4 text-[#607938] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="mel-review-notice-title">Walang Advance Payment o Credit Card na Kailangan</p>
                <p className="mel-review-notice-text">
                  Bayad sa shop pagkatapos masuri at ma-test drive ang inyong sasakyan. Tumatanggap kami ng <strong>GCash, Maya, Debit/Credit Card, at Cash</strong>.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Navigation Footer Controls */}
      <footer className="mel-wizard-footer">
        {currentWizardStep > 1 ? (
          <button
            type="button"
            onClick={handleReturnToPreviousStep}
            disabled={isSubmittingAppointment}
            className="mel-wizard-back-btn"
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
            className="mel-wizard-next-btn"
          >
            <span>Magpatuloy / Next</span>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleFinalBookingSubmission}
            disabled={isSubmittingAppointment}
            className="mel-wizard-submit-btn"
          >
            {isSubmittingAppointment ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>Nire-reserve ang Garahe...</span>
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
