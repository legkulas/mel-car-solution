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
import ScheduleDatePicker from './ScheduleDatePicker';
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

  const [selectedCalendarDateIso, setSelectedCalendarDateIso] =
    useState<string>(() => toLocalIsoDateString(new Date()));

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

        {/* STEP 2: Google Calendar-Style Date & Flexible Time Picker */}
        {currentWizardStep === 2 && (
          <ScheduleDatePicker
            selectedDateIso={selectedCalendarDateIso}
            selectedSlot={chosenAppointmentTimeSlot}
            serviceDurationMinutes={selectedAutomotiveService?.durationInMinutes || 60}
            serviceName={selectedAutomotiveService?.name}
            onScheduleChange={(slot, dateIso) => {
              setSelectedCalendarDateIso(dateIso);
              setChosenAppointmentTimeSlot(slot);
              if (slot && validationErrorKind === 'slot') {
                setValidationErrorKind(null);
              }
            }}
          />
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
