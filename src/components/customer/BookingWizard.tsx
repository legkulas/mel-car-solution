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
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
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
  ChevronDown,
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

type ValidationErrorKind =
  | 'service'
  | 'slot'
  | 'contact'
  | 'make'
  | 'custom'
  | null;

export interface BookingWizardProps {
  initialServiceId?: string;
  initialStep?: number;
  onClose?: () => void;
  isModal?: boolean;
  footerContainer?: HTMLElement | null;
}

export default function BookingWizard({
  initialServiceId,
  initialStep = 1,
  onClose,
  isModal = false,
  footerContainer,
}: BookingWizardProps = {}) {
  const { language, translations } = useLanguage();
  const t = translations.wizard;
  const [currentWizardStep, setCurrentWizardStep] = useState<number>(initialStep);
  const [
    selectedAutomotiveService,
    setSelectedAutomotiveService,
  ] = useState<AutomotiveService | null>(() => {
    if (initialServiceId) {
      const match = CATALOG_AUTOMOTIVE_SERVICES.find((s) => s.id === initialServiceId);

      if (match) {
        return match;
      }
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
  const [validationErrorKind, setValidationErrorKind] =
    useState<ValidationErrorKind>(null);
  const [customValidationErrorMessage, setCustomValidationErrorMessage] =
    useState<string | null>(null);
  const [hasAttemptedStep3Validation, setHasAttemptedStep3Validation] =
    useState<boolean>(false);
  const [
    confirmedAppointmentReferenceId,
    setConfirmedAppointmentReferenceId,
  ] = useState<string | null>(null);

  const bookingValidationErrorMessage = useMemo(() => {
    switch (validationErrorKind) {
      case 'service':
        return t.validationService;
      case 'slot':
        return t.validationSlot;
      case 'contact':
        return t.validationContact;
      case 'make':
        return t.validationMake;
      case 'custom':
        return customValidationErrorMessage;
      default:
        return null;
    }
  }, [validationErrorKind, customValidationErrorMessage, t]);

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
    setValidationErrorKind(null);
    setCustomValidationErrorMessage(null);
    setHasAttemptedStep3Validation(false);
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
      const monthNamesShort = language === 'TL'
        ? ['Ene', 'Peb', 'Mar', 'Abr', 'May', 'Hun', 'Hul', 'Ago', 'Set', 'Okt', 'Nob', 'Dis']
        : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const label = i === 0 ? t.quickChips.today : i === 1 ? t.quickChips.tomorrow : t.weekdays[dayOfWeek].short;
      return {
        iso,
        label,
        dayNumber: d.getDate(),
        monthName: monthNamesShort[d.getMonth()],
        offsetDays: i,
        isSunday: dayOfWeek === 0,
      };
    });
  }, [todayDateObj, language, t]);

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
    if (!canNavigateToPrevMonth) {
      return;
    }

    if (calendarViewMonth === 0) {
      setCalendarViewYear((prev) => prev - 1);
      setCalendarViewMonth(11);
    } else {
      setCalendarViewMonth((prev) => prev - 1);
    }
  };

  const handleNextMonth = () => {
    if (!canNavigateToNextMonth) {
      return;
    }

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
      { label: t.quickChips.today, offsetDays: 0 },
      { label: t.quickChips.tomorrow, offsetDays: 1 },
      { label: t.quickChips.saturday, offsetDays: daysUntilSaturday },
      { label: t.quickChips.nextWeek, offsetDays: 7 },
      { label: t.quickChips.nextMonth, offsetDays: 30 },
    ];

    return candidateChips.filter(
      (chip, idx, self) =>
        idx === self.findIndex((c) => c.offsetDays === chip.offsetDays)
    );
  }, [todayDateObj, t]);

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
      return selected.toLocaleDateString(language === 'TL' ? 'fil-PH' : 'en-PH', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      });
    } catch {
      return selectedCalendarDateIso;
    }
  }, [selectedCalendarDateIso, language]);

  const handleServiceSelect = (chosenService: AutomotiveService) => {
    setSelectedAutomotiveService(chosenService);
    if (validationErrorKind === 'service') {
      setValidationErrorKind(null);
    }
  };

  const handleSlotSelect = (slot: AppointmentTimeSlot) => {
    if (chosenAppointmentTimeSlot?.startDateTimeIso === slot.startDateTimeIso) {
      setChosenAppointmentTimeSlot(null);
      return;
    }

    setChosenAppointmentTimeSlot(slot);

    if (validationErrorKind === 'slot') {
      setValidationErrorKind(null);
    }
  };

  const isEmailValid = (email?: string): boolean => {
    if (!email) {
      return false;
    }

    const trimmed = email.trim();
    return trimmed.length > 0 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
  };

  const isStep3Valid = useMemo(() => {
    const hasValidFullName = Boolean(
      customerContactDetails.customerFullName &&
      customerContactDetails.customerFullName.trim().length > 0
    );
    const hasValidPhoneNumber = Boolean(
      customerContactDetails.customerPhoneNumber &&
      customerContactDetails.customerPhoneNumber.trim().length > 0
    );
    const hasValidEmail = isEmailValid(
      customerContactDetails.customerEmailAddress
    );

    return hasValidFullName && hasValidPhoneNumber && hasValidEmail;
  }, [customerContactDetails]);

  const isStep2Valid = Boolean(chosenAppointmentTimeSlot);

  const isNextButtonDisabled = useMemo(() => {
    if (currentWizardStep === 2) {
      return !isStep2Valid;
    }

    if (currentWizardStep === 3) {
      return !isStep3Valid;
    }

    return false;
  }, [currentWizardStep, isStep2Valid, isStep3Valid]);

  const handleCustomerContactChange = (
    updatedFields: Partial<CustomerContactInformation>
  ) => {
    const nextContact = { ...customerContactDetails, ...updatedFields };
    setCustomerContactDetails(nextContact);

    const hasValidFullName = Boolean(
      nextContact.customerFullName &&
      nextContact.customerFullName.trim().length > 0
    );
    const hasValidPhoneNumber = Boolean(
      nextContact.customerPhoneNumber &&
      nextContact.customerPhoneNumber.trim().length > 0
    );
    const hasValidEmail = isEmailValid(nextContact.customerEmailAddress);

    if (hasValidFullName && hasValidPhoneNumber && hasValidEmail) {
      // Immediately hide or clear this error message once Full Name, Mobile, and Email have valid data entered.
      if (validationErrorKind === 'contact') {
        setValidationErrorKind(null);
      }
    } else if (hasAttemptedStep3Validation) {
      setValidationErrorKind('contact');
    }
  };

  const handleCustomerVehicleChange = (
    updatedFields: Partial<CustomerVehicleInformation>
  ) => {
    const nextVehicle = { ...customerVehicleDetails, ...updatedFields };
    setCustomerVehicleDetails(nextVehicle);

    if (
      nextVehicle.manufacturerMake &&
      nextVehicle.manufacturerMake.trim().length > 0
    ) {
      if (validationErrorKind === 'make') {
        setValidationErrorKind(null);
      }
    }
  };

  const handleAdvanceToNextStep = () => {
    setValidationErrorKind(null);
    setCustomValidationErrorMessage(null);

    if (currentWizardStep === 1 && !selectedAutomotiveService) {
      setValidationErrorKind('service');
      return;
    }

    if (currentWizardStep === 2 && !chosenAppointmentTimeSlot) {
      setValidationErrorKind('slot');
      return;
    }

    if (currentWizardStep === 3) {
      if (!isStep3Valid) {
        setHasAttemptedStep3Validation(true);
        setValidationErrorKind('contact');
        return;
      }

      if (
        !customerVehicleDetails.manufacturerMake ||
        !customerVehicleDetails.manufacturerMake.trim()
      ) {
        setValidationErrorKind('make');
        return;
      }
    }

    setCurrentWizardStep((previousStep) => previousStep + 1);
  };

  const handleReturnToPreviousStep = () => {
    setValidationErrorKind(null);
    setCustomValidationErrorMessage(null);
    setHasAttemptedStep3Validation(false);
    setCurrentWizardStep((previousStep) => Math.max(1, previousStep - 1));
  };

  const handleFinalBookingSubmission = async () => {
    if (!selectedAutomotiveService || !chosenAppointmentTimeSlot) {
      return;
    }

    setIsSubmittingAppointment(true);
    setValidationErrorKind(null);
    setCustomValidationErrorMessage(null);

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
      setCustomValidationErrorMessage(
        bookingResult.userFacingErrorMessage || t.submissionError
      );
      setValidationErrorKind('custom');
    }
  };

  // SUCCESS CONFIRMATION STATE
  if (confirmedAppointmentReferenceId) {
    return (
      <section
        aria-labelledby="booking-confirmation-heading"
        className="mel-booking-confirmed-card"
      >
        <div
          className="mel-booking-confirmed-icon-box"
          aria-hidden="true"
        >
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div>
          <span className="mel-booking-confirmed-badge">
            {t.successBadge}
          </span>
          <h2
            id="booking-confirmation-heading"
            className="mel-booking-confirmed-title"
          >
            {t.successTitle}
          </h2>
          <p className="mel-booking-confirmed-subtitle">
            {t.successSubtitle(customerContactDetails.customerPhoneNumber)}
          </p>
        </div>

        {/* Appointment Summary Card */}
        <div className="mel-booking-confirmed-details">
          <div className="mel-booking-confirmed-row">
            <span className="mel-booking-confirmed-label">{t.reviewServiceLabel}</span>
            <span className="mel-booking-confirmed-value mel-review-value-right">
              {selectedAutomotiveService?.name}
            </span>
          </div>

          <div className="mel-booking-confirmed-row">
            <span className="mel-booking-confirmed-label">{t.reviewScheduleLabel}</span>
            <span className="mel-booking-confirmed-value">
              {formattedSelectedDateDisplay} ({chosenAppointmentTimeSlot?.formattedDisplayLabel})
            </span>
          </div>

          <div className="mel-booking-confirmed-row">
            <span className="mel-booking-confirmed-label">{t.reviewVehicleLabel}</span>
            <span className="mel-booking-confirmed-value">
              {[
                customerVehicleDetails.modelYear,
                customerVehicleDetails.manufacturerMake,
                customerVehicleDetails.modelName,
              ]
                .filter(Boolean)
                .join(' ')}
              {customerVehicleDetails.licensePlateNumber && (
                <span className="mel-review-plate-badge">
                  {customerVehicleDetails.licensePlateNumber}
                </span>
              )}
            </span>
          </div>

          <div className="mel-booking-confirmed-row">
            <span className="mel-booking-confirmed-label">{t.reviewTotalLabel}</span>
            <span className="mel-booking-confirmed-price">
              ₱{selectedAutomotiveService?.estimatedPriceInPhp.toLocaleString('en-PH')}
            </span>
          </div>

          <div className="mel-booking-confirmed-row-border">
            <span className="mel-booking-confirmed-label">{t.referenceCodeLabel}</span>
            <span className="mel-booking-confirmed-code">
              {confirmedAppointmentReferenceId}
            </span>
          </div>
        </div>

        {/* Local Driver Reminders */}
        <div className="mel-booking-confirmed-reminders">
          <p className="mel-booking-confirmed-reminders-title">
            <MapPin className="w-4 h-4 text-[#CE7F20] shrink-0" aria-hidden="true" />
            {t.remindersTitle}
          </p>
          <ul className="mel-booking-confirmed-reminders-list">
            {t.reminders.map((reminderItem, idx) => (
              <li key={idx}>{reminderItem}</li>
            ))}
          </ul>
        </div>

        <div className="mel-booking-confirmed-actions">
          <button
            type="button"
            onClick={() => window.print()}
            className="mel-booking-btn-print"
          >
            <Printer className="w-4 h-4 text-gray-600" aria-hidden="true" />
            <span>{t.btnPrint}</span>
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
            <span>{t.btnReset}</span>
          </button>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="mel-booking-btn-close"
            >
              <span>{t.btnClose}</span>
            </button>
          )}
        </div>
      </section>
    );
  }

  const stepLabels = t.stepLabels;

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
                <span>{t.brandSubtitle}</span>
              </p>
            </div>
          </div>

          <div className="mel-wizard-step-badge-wrapper">
            <span className="mel-wizard-step-badge">
              {t.stepPrefix(currentWizardStep, 4)}
            </span>
          </div>
        </div>

        {/* Step Progress List (W3C Accessible Breadcrumb Pattern) */}
        <nav aria-label="Booking process progress">
          <ol className="mel-wizard-progress-track">
            {stepLabels.map((stepTitle, stepIndex) => {
              const stepNumber = stepIndex + 1;
              const isCurrentStep = currentWizardStep === stepNumber;
              const isCompletedStep = currentWizardStep > stepNumber;

              return (
                <li key={stepTitle} className="mel-wizard-progress-item">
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
            onServiceSelectionChange={handleServiceSelect}
          />
        )}

        {/* STEP 2: Date & Slot Picker */}
        {currentWizardStep === 2 && (
          <div className="mel-date-picker-step-wrapper">
            <fieldset className="mel-date-picker-fieldset">
              <legend className="mel-date-picker-legend">
                <Calendar className="w-4 h-4 text-[#CE7F20]" aria-hidden="true" />
                <span>{t.step2Title}</span>
              </legend>
              <p className="mel-date-picker-subtitle">
                {t.step2Subtitle}
              </p>

              {/* Primary 7-Day Quick Touch Strip (Next 7 Days) */}
              <div className="mel-week-strip-wrapper">
                <span className="mel-week-strip-header">
                  <CalendarDays className="mel-week-strip-icon" aria-hidden="true" />
                  <span>{t.upcomingWeekTitle}</span>
                </span>
                <div className="mel-week-strip-grid">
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
                        className={`mel-week-strip-day-btn ${
                          isSelected
                            ? 'mel-week-strip-day-btn-selected'
                            : 'mel-week-strip-day-btn-unselected'
                        }`}
                      >
                        <span className={`mel-week-strip-day-label ${isSelected ? 'mel-week-strip-day-label-selected' : 'mel-week-strip-day-label-unselected'}`}>
                          {day.label}
                        </span>
                        <span className="mel-week-strip-day-number">
                          {day.dayNumber}
                        </span>
                        <span className={`mel-week-strip-day-month ${isSelected ? 'mel-week-strip-day-month-selected' : 'mel-week-strip-day-month-unselected'}`}>
                          {day.monthName}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mel-calendar-toggle-wrapper">
                  <button
                    type="button"
                    onClick={() => {
                      setShowFullMonthCalendar((previousState) => !previousState);
                    }}
                    aria-expanded={showFullMonthCalendar}
                    aria-controls="mel-full-calendar-panel"
                    className={`mel-calendar-toggle-btn ${
                      showFullMonthCalendar ? 'mel-calendar-toggle-btn-expanded' : ''
                    }`}
                  >
                    <div className="mel-calendar-toggle-main">
                      <div className="mel-calendar-toggle-icon-frame" aria-hidden="true">
                        <Calendar className="mel-calendar-toggle-icon" />
                      </div>

                      <div className="mel-calendar-toggle-text-group">
                        <span className="mel-calendar-toggle-title">
                          {showFullMonthCalendar
                            ? t.toggleCalendarHide
                            : t.toggleCalendarShow}
                        </span>

                        {!showFullMonthCalendar && (
                          <span className="mel-calendar-toggle-badge">
                            {t.toggleCalendarRangeHint}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="mel-calendar-toggle-action">
                      <span className="mel-calendar-toggle-action-text" aria-hidden="true">
                        {showFullMonthCalendar
                          ? t.toggleCalendarHideLabel
                          : t.toggleCalendarBrowseLabel}
                      </span>

                      <ChevronDown
                        className={`mel-calendar-toggle-chevron ${
                          showFullMonthCalendar ? 'mel-calendar-toggle-chevron-expanded' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                </div>
              </div>

              {/* Expandable Google Calendar-Style 1-Year Date Picker */}
              {(showFullMonthCalendar || !upcomingSevenDays.some((d) => d.iso === selectedCalendarDateIso)) && (
                <div
                  id="mel-full-calendar-panel"
                  className="mel-calendar-container"
                  aria-label="Appointment date selector"
                >
                {/* Quick Date Shortcut Chips */}
                <div
                  role="group"
                  aria-label="Quick date options"
                  className="mel-calendar-quick-chips"
                >
                  <span className="mel-calendar-quick-label">
                    <CalendarDays className="w-3.5 h-3.5 text-[#CE7F20]" aria-hidden="true" />
                    <span>{t.quickShortcutLabel}</span>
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
                  <div className="mel-calendar-month-group">
                    <h4 className="mel-calendar-month-title">
                      {language === 'TL' ? MONTH_NAMES[calendarViewMonth].fil : MONTH_NAMES[calendarViewMonth].en} {calendarViewYear}
                    </h4>
                  </div>

                  <div className="mel-calendar-nav-group">
                    <button
                      type="button"
                      onClick={handleJumpToToday}
                      className="mel-calendar-today-btn"
                      title={t.calendarTodayTitle}
                    >
                      {t.calendarTodayBtn}
                    </button>
                    <button
                      type="button"
                      onClick={handlePrevMonth}
                      disabled={!canNavigateToPrevMonth}
                      aria-label={t.prevMonthAria}
                      className="mel-calendar-nav-btn"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextMonth}
                      disabled={!canNavigateToNextMonth}
                      aria-label={t.nextMonthAria}
                      className="mel-calendar-nav-btn"
                    >
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Weekday Labels Header */}
                <div className="mel-calendar-weekdays" role="row">
                  {t.weekdays.map((weekday, wIdx) => (
                    <div
                      key={wIdx}
                      role="columnheader"
                      aria-label={weekday.full}
                      className="mel-calendar-weekday"
                    >
                      <span>{weekday.short}</span>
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
                            {t.todayBadge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Selected Date Summary & Horizon Notice */}
                <div className="mel-calendar-selected-summary">
                  <div className="mel-calendar-selected-date-box">
                    <Calendar className="mel-calendar-selected-date-icon" aria-hidden="true" />
                    <span className="mel-calendar-selected-date-text">
                      {t.selectedDatePrefix} <strong className="mel-calendar-selected-date-strong">{formattedSelectedDateDisplay}</strong>
                    </span>
                  </div>
                  {daysDifferenceFromToday > 0 && (
                    <span className="mel-calendar-selected-days-ahead">
                      {daysDifferenceFromToday === 1
                        ? t.daysAheadTomorrow
                        : t.daysAheadFormat(daysDifferenceFromToday, Math.round(daysDifferenceFromToday / 30))}
                    </span>
                  )}
                </div>

                {daysDifferenceFromToday > 60 && (
                  <div className="mel-calendar-advance-notice">
                    <Info className="mel-calendar-advance-notice-icon" aria-hidden="true" />
                    <div>
                      <p className="mel-calendar-advance-notice-title">
                        {t.advanceNoticeTitle(daysDifferenceFromToday)}
                      </p>
                      <p className="mel-calendar-advance-notice-desc">
                        {t.advanceNoticeDesc}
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
              onSlotSelected={handleSlotSelect}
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
            onCustomerContactChange={handleCustomerContactChange}
            onCustomerVehicleChange={handleCustomerVehicleChange}
            onCustomerNotesChange={(updatedNotes) =>
              setCustomerAdditionalNotes(updatedNotes)
            }
            highlightContactErrors={
              validationErrorKind === 'contact' ||
              (hasAttemptedStep3Validation && !isStep3Valid)
            }
          />
        )}

        {/* STEP 4: Review and Confirmation */}
        {currentWizardStep === 4 && (
          <div className="mel-review-wrapper">
            <div className="mel-review-header">
              <h3 className="mel-review-title">
                {t.step4Title}
              </h3>
              <p className="mel-review-subtitle">
                {t.step4Subtitle}
              </p>
            </div>

            <div className="mel-review-card">
              <div className="mel-review-row-top">
                <span className="mel-review-label">{t.reviewServiceLabel}</span>
                <span className="mel-review-value mel-review-value-right">
                  {selectedAutomotiveService?.name}
                </span>
              </div>

              <div className="mel-review-row">
                <span className="mel-review-label">{t.reviewScheduleLabel}</span>
                <span className="mel-review-value">
                  {formattedSelectedDateDisplay} ({chosenAppointmentTimeSlot?.formattedDisplayLabel})
                </span>
              </div>

              <div className="mel-review-row">
                <span className="mel-review-label">{t.reviewVehicleLabel}</span>
                <span className="mel-review-value">
                  {[
                    customerVehicleDetails.modelYear,
                    customerVehicleDetails.manufacturerMake,
                    customerVehicleDetails.modelName,
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  {customerVehicleDetails.licensePlateNumber && (
                    <span className="mel-review-plate-badge">
                      {customerVehicleDetails.licensePlateNumber}
                    </span>
                  )}
                </span>
              </div>

              {customerVehicleDetails.currentOdometerKm && (
                <div className="mel-review-row">
                  <span className="mel-review-label">{t.reviewOdometerLabel}</span>
                  <span className="mel-review-value">
                    {customerVehicleDetails.currentOdometerKm.toLocaleString()} km
                  </span>
                </div>
              )}

              <div className="mel-review-row">
                <span className="mel-review-label">{t.reviewCustomerLabel}</span>
                <span className="mel-review-value mel-review-value-right">
                  <span>
                    {customerContactDetails.customerFullName} · {customerContactDetails.customerPhoneNumber}
                  </span>
                  {customerContactDetails.customerEmailAddress && (
                    <span className="mel-review-customer-email">
                      {customerContactDetails.customerEmailAddress}
                    </span>
                  )}
                </span>
              </div>

              <div className="mel-review-total-row">
                <span className="mel-review-total-label">{t.reviewTotalLabel}</span>
                <span className="mel-review-total-value">
                  ~₱{selectedAutomotiveService?.estimatedPriceInPhp.toLocaleString('en-PH')}
                </span>
              </div>
            </div>

            <div className="mel-review-notice">
              <Banknote className="w-4 h-4 text-[#607938] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="mel-review-notice-title">{t.noAdvanceTitle}</p>
                <p className="mel-review-notice-text">
                  {t.noAdvanceDesc}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Navigation Footer Controls: Rendered directly or portaled into modal footer section */}
      {(() => {
        const footerControls = (
          <>
            {currentWizardStep > 1 ? (
              <button
                type="button"
                onClick={handleReturnToPreviousStep}
                disabled={isSubmittingAppointment}
                className="mel-wizard-back-btn"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span>{t.backBtn}</span>
              </button>
            ) : isModal && onClose ? (
              <button
                type="button"
                onClick={onClose}
                className="mel-wizard-back-btn"
              >
                <span>{t.btnClose || 'Isara'}</span>
              </button>
            ) : (
              <div aria-hidden="true" />
            )}

            {currentWizardStep < 4 ? (
              <button
                type="button"
                onClick={handleAdvanceToNextStep}
                disabled={isNextButtonDisabled}
                aria-disabled={isNextButtonDisabled}
                className="mel-wizard-next-btn"
              >
                <span>{t.nextBtn}</span>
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
                    <span>{t.reservingBtn}</span>
                  </>
                ) : (
                  <span>{t.confirmBtn}</span>
                )}
              </button>
            )}
          </>
        );

        if (footerContainer) {
          return createPortal(footerControls, footerContainer);
        }

        if (isModal) {
          return null;
        }

        return (
          <footer className="mel-wizard-footer">
            {footerControls}
          </footer>
        );
      })()}
    </div>
  );
}
