'use client';

/**
 * VehicleForm Component
 * Specially tailored for Asian and Filipino vehicle owners:
 * - Quick-select chips for top local car makes (Toyota, Mitsubishi, Honda, Nissan, Isuzu, etc.)
 * - Local mobile number formats (09XX / +63)
 * - LTO license plate and conduction sticker conventions
 * - Odometer in Kilometers (km) for PMS tracking
 * - Tropical & traffic symptom prompts (flood water exposure, aircon cooling, traffic overheating)
 * Fully compliant with W3C HTML5 Form specifications and WCAG 2.2 AA accessibility standards.
 */

import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  CustomerContactInformation,
  CustomerVehicleInformation,
} from '@/types/booking';
import { User, Car, FileText, Sparkles, ChevronDown, ChevronUp, PlusCircle } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { getMatchingVehicleModels } from '@/data/vehicleModels';

interface VehicleFormProps {
  customerContactDetails: CustomerContactInformation;
  customerVehicleDetails: CustomerVehicleInformation;
  customerAdditionalNotes: string;
  onCustomerContactChange: (
    updatedFields: Partial<CustomerContactInformation>
  ) => void;
  onCustomerVehicleChange: (
    updatedFields: Partial<CustomerVehicleInformation>
  ) => void;
  onCustomerNotesChange: (updatedNotesText: string) => void;
  highlightContactErrors?: boolean;
}

const POPULAR_PHILIPPINE_MAKES = [
  'Toyota',
  'Mitsubishi',
  'Honda',
  'Nissan',
  'Isuzu',
  'Suzuki',
  'Hyundai',
];

export default function VehicleForm({
  customerContactDetails,
  customerVehicleDetails,
  customerAdditionalNotes,
  onCustomerContactChange,
  onCustomerVehicleChange,
  onCustomerNotesChange,
  highlightContactErrors = false,
}: VehicleFormProps) {
  const { translations } = useLanguage();
  const t = translations.vehicleForm;
  const common = translations.common;
  const currentCalendarYear = new Date().getFullYear();
  const [showOptionalDetails, setShowOptionalDetails] = useState(false);
  const [isModelSuggestionsOpen, setIsModelSuggestionsOpen] = useState(false);
  const [highlightedSuggestionIndex, setHighlightedSuggestionIndex] = useState(-1);
  const modelSuggestionsContainerRef = useRef<HTMLDivElement>(null);
  const modelInputRef = useRef<HTMLInputElement>(null);
  const makeInputRef = useRef<HTMLInputElement>(null);

  const [isOtherMakeActive, setIsOtherMakeActive] = useState(() => {
    return Boolean(
      customerVehicleDetails.manufacturerMake &&
        !POPULAR_PHILIPPINE_MAKES.some(
          (make) =>
            make.toLowerCase() === customerVehicleDetails.manufacturerMake.toLowerCase()
        )
    );
  });

  const isOtherMakeSelected =
    isOtherMakeActive ||
    Boolean(
      customerVehicleDetails.manufacturerMake &&
        !POPULAR_PHILIPPINE_MAKES.some(
          (make) =>
            make.toLowerCase() === customerVehicleDetails.manufacturerMake.toLowerCase()
        )
    );

  const currentMake = customerVehicleDetails.manufacturerMake || '';
  const currentModelQuery = customerVehicleDetails.modelName || '';

  const matchingModels = useMemo(() => {
    return getMatchingVehicleModels(currentMake, currentModelQuery);
  }, [currentMake, currentModelQuery]);

  const shouldShowSuggestions = Boolean(
    isModelSuggestionsOpen && currentModelQuery.trim().length >= 2
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        modelSuggestionsContainerRef.current &&
        !modelSuggestionsContainerRef.current.contains(event.target as Node)
      ) {
        setIsModelSuggestionsOpen(false);
        setHighlightedSuggestionIndex(-1);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSelectModel = (chosenModel: string) => {
    onCustomerVehicleChange({
      modelName: chosenModel,
    });
    setIsModelSuggestionsOpen(false);
    setHighlightedSuggestionIndex(-1);
  };

  const handleModelInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!shouldShowSuggestions) {
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!isModelSuggestionsOpen) {
        setIsModelSuggestionsOpen(true);
      } else if (matchingModels.length > 0) {
        setHighlightedSuggestionIndex((prev) => {
          return prev < matchingModels.length - 1 ? prev + 1 : 0;
        });
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (matchingModels.length > 0) {
        setHighlightedSuggestionIndex((prev) => {
          return prev > 0 ? prev - 1 : matchingModels.length - 1;
        });
      }
    } else if (e.key === 'Enter') {
      if (
        isModelSuggestionsOpen &&
        highlightedSuggestionIndex >= 0 &&
        matchingModels[highlightedSuggestionIndex]
      ) {
        e.preventDefault();
        handleSelectModel(matchingModels[highlightedSuggestionIndex]);
      }
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setIsModelSuggestionsOpen(false);
      setHighlightedSuggestionIndex(-1);
    }
  };

  const renderHighlightedText = (text: string, query: string) => {
    const trimmedQuery = query.trim();
    if (!trimmedQuery) {
      return text;
    }

    const matchIndex = text.toLowerCase().indexOf(trimmedQuery.toLowerCase());
    if (matchIndex === -1) {
      return text;
    }

    const before = text.slice(0, matchIndex);
    const match = text.slice(matchIndex, matchIndex + trimmedQuery.length);
    const after = text.slice(matchIndex + trimmedQuery.length);

    return (
      <span>
        {before}
        <span className="font-bold underline decoration-(--primary) decoration-2 underline-offset-2 text-(--foreground)">
          {match}
        </span>
        {after}
      </span>
    );
  };

  const isNameInvalid = Boolean(
    highlightContactErrors &&
      (!customerContactDetails.customerFullName ||
        !customerContactDetails.customerFullName.trim())
  );

  const isPhoneInvalid = Boolean(
    highlightContactErrors &&
      (!customerContactDetails.customerPhoneNumber ||
        !customerContactDetails.customerPhoneNumber.trim())
  );

  const isEmailValid = (email?: string): boolean => {
    if (!email) {
      return false;
    }

    const trimmed = email.trim();
    return trimmed.length > 0 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
  };

  const isEmailInvalid = Boolean(
    highlightContactErrors &&
      !isEmailValid(customerContactDetails.customerEmailAddress)
  );

  return (
    <div className="mel-vehicle-form-root space-y-5">
      {/* 1. Core Essentials (Name & Mobile) */}
      <fieldset className="mel-form-fieldset">
        <legend className="mel-form-legend">
          <User className="w-4 h-4 text-[#CE7F20]" aria-hidden="true" />
          <span>{t.customerLegend}</span>
        </legend>
        <p className="mel-form-hint">
          {t.customerHint}
        </p>

        <div className="mel-form-row customer-contact-row grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="mel-form-field customer-name-field">
            <label htmlFor="customer-full-name-input" className="mel-form-label">
              {t.nameLabel} <span className="mel-form-required-star text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              id="customer-full-name-input"
              name="customerFullName"
              type="text"
              required
              aria-required="true"
              aria-label={t.nameLabel}
              aria-invalid={isNameInvalid}
              autoComplete="name"
              placeholder={t.namePlaceholder}
              value={customerContactDetails.customerFullName}
              onChange={(changeEvent) => {
                onCustomerContactChange({
                  customerFullName: changeEvent.target.value,
                });
              }}
              onBlur={(blurEvent) => {
                onCustomerContactChange({
                  customerFullName: blurEvent.target.value.trim(),
                });
              }}
              className={`mel-form-input ${
                isNameInvalid ? 'mel-form-input-error' : ''
              }`}
            />
          </div>

          <div className="mel-form-field customer-phone-field">
            <label htmlFor="customer-phone-number-input" className="mel-form-label">
              {t.phoneLabel} <span className="mel-form-required-star text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              id="customer-phone-number-input"
              name="customerPhoneNumber"
              type="tel"
              required
              aria-required="true"
              aria-label={t.phoneLabel}
              aria-invalid={isPhoneInvalid}
              autoComplete="tel"
              placeholder="0917 123 4567"
              value={customerContactDetails.customerPhoneNumber}
              onChange={(changeEvent) => {
                onCustomerContactChange({
                  customerPhoneNumber: changeEvent.target.value,
                });
              }}
              onBlur={(blurEvent) => {
                onCustomerContactChange({
                  customerPhoneNumber: blurEvent.target.value.trim(),
                });
              }}
              className={`mel-form-input ${
                isPhoneInvalid ? 'mel-form-input-error' : ''
              }`}
            />
          </div>

          <div className="mel-form-field customer-email-field sm:col-span-2">
            <label htmlFor="customer-email-address-input" className="mel-form-label">
              {t.emailLabel} <span className="mel-form-required-star text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              id="customer-email-address-input"
              name="customerEmailAddress"
              type="email"
              required
              aria-required="true"
              aria-label={t.emailLabel}
              aria-invalid={isEmailInvalid}
              autoComplete="email"
              placeholder={t.emailPlaceholder || 'name@example.com'}
              value={customerContactDetails.customerEmailAddress || ''}
              onChange={(changeEvent) => {
                onCustomerContactChange({
                  customerEmailAddress: changeEvent.target.value,
                });
              }}
              onBlur={(blurEvent) => {
                onCustomerContactChange({
                  customerEmailAddress: blurEvent.target.value.trim(),
                });
              }}
              className={`mel-form-input customer-email-input ${
                isEmailInvalid ? 'mel-form-input-error' : ''
              }`}
            />
          </div>
        </div>
      </fieldset>

      {/* 2. Core Vehicle (Make & Model) */}
      <fieldset className="mel-form-fieldset">
        <legend className="mel-form-legend">
          <Car className="w-4 h-4 text-[#CE7F20]" aria-hidden="true" />
          <span>{t.vehicleLegend}</span>
          <span className="text-gray-400 font-normal text-xs">({common.optional})</span>
        </legend>

        {/* 1-Tap Quick Make Suggestions */}
        <div className="mel-form-make-picker-wrapper">
          <span className="mel-form-make-picker-label block text-xs font-semibold text-gray-700 mb-1.5 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-500" aria-hidden="true" />
            {t.makePickerLabel}
          </span>
          <div className="mel-form-make-picker">
            {POPULAR_PHILIPPINE_MAKES.map((popularMake) => (
              <button
                key={popularMake}
                type="button"
                onClick={() => {
                  setIsOtherMakeActive(false);
                  onCustomerVehicleChange({
                    manufacturerMake: popularMake,
                  });
                  setHighlightedSuggestionIndex(-1);
                }}
                className={`mel-make-chip ${
                  !isOtherMakeActive &&
                  customerVehicleDetails.manufacturerMake.toLowerCase() ===
                    popularMake.toLowerCase()
                    ? 'active mel-make-chip-active'
                    : 'mel-make-chip-idle'
                }`}
              >
                {popularMake}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setIsOtherMakeActive(true);
                if (
                  POPULAR_PHILIPPINE_MAKES.some(
                    (make) =>
                      make.toLowerCase() === customerVehicleDetails.manufacturerMake.toLowerCase()
                  )
                ) {
                  onCustomerVehicleChange({
                    manufacturerMake: '',
                  });
                }
                setHighlightedSuggestionIndex(-1);
                makeInputRef.current?.focus();
              }}
              className={`mel-make-chip ${
                isOtherMakeSelected
                  ? 'active mel-make-chip-active'
                  : 'mel-make-chip-idle'
              }`}
            >
              Others
            </button>
          </div>
        </div>

        <div className="mel-form-row grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-3">
          <div className="mel-form-field">
            <label htmlFor="vehicle-manufacturer-make-input" className="mel-form-label">
              {t.makeLabel}
            </label>
            <input
              ref={makeInputRef}
              id="vehicle-manufacturer-make-input"
              name="vehicleManufacturerMake"
              type="text"
              aria-label={t.makeLabel}
              placeholder={t.makePlaceholder}
              value={customerVehicleDetails.manufacturerMake}
              onChange={(changeEvent) => {
                const inputValue = changeEvent.target.value;
                onCustomerVehicleChange({
                  manufacturerMake: inputValue,
                });
                setHighlightedSuggestionIndex(-1);
                const isPopular = POPULAR_PHILIPPINE_MAKES.some(
                  (make) => make.toLowerCase() === inputValue.trim().toLowerCase()
                );
                if (isPopular) {
                  setIsOtherMakeActive(false);
                } else if (inputValue.trim()) {
                  setIsOtherMakeActive(true);
                }
              }}
              className="mel-form-input vehicle-manufacturer-make-input"
            />
          </div>

          <div className="mel-form-field relative" ref={modelSuggestionsContainerRef}>
            <label htmlFor="vehicle-model-name-input" className="mel-form-label">
              {t.modelLabel}
            </label>
            <input
              ref={modelInputRef}
              id="vehicle-model-name-input"
              name="vehicleModelName"
              type="text"
              aria-label={t.modelLabel}
              placeholder={t.modelPlaceholder}
              value={customerVehicleDetails.modelName}
              onChange={(changeEvent) => {
                onCustomerVehicleChange({
                  modelName: changeEvent.target.value,
                });
                setIsModelSuggestionsOpen(true);
                setHighlightedSuggestionIndex(-1);
              }}
              onFocus={() => {
                if ((customerVehicleDetails.modelName?.trim() || '').length >= 2) {
                  setIsModelSuggestionsOpen(true);
                }
              }}
              onKeyDown={handleModelInputKeyDown}
              role="combobox"
              aria-expanded={shouldShowSuggestions && matchingModels.length > 0}
              aria-autocomplete="list"
              aria-controls="vehicle-model-suggestions-list"
              aria-activedescendant={
                highlightedSuggestionIndex >= 0
                  ? `vehicle-model-option-${highlightedSuggestionIndex}`
                  : undefined
              }
              autoComplete="off"
              className="mel-form-input vehicle-model-name-input"
            />

            {/* Scoped Model Suggestions Dropdown */}
            {shouldShowSuggestions && (
              <div
                id="vehicle-model-suggestions-list"
                role="listbox"
                aria-label="Vehicle model suggestions"
                className="mel-model-suggestions-dropdown absolute z-50 left-0 right-0 top-full mt-1.5 max-h-56 overflow-y-auto rounded-xl border border-(--border) bg-(--surface) shadow-lg p-1.5 space-y-0.5 focus:outline-none"
              >
                {matchingModels.length > 0 ? (
                  matchingModels.map((modelName, index) => {
                    const isHighlighted = index === highlightedSuggestionIndex;
                    return (
                      <div
                        key={modelName}
                        id={`vehicle-model-option-${index}`}
                        role="option"
                        aria-selected={isHighlighted}
                        onMouseEnter={() => {
                          setHighlightedSuggestionIndex(index);
                        }}
                        onMouseDown={(mouseEvent) => {
                          mouseEvent.preventDefault();
                          handleSelectModel(modelName);
                        }}
                        className={`mel-model-suggestion-item px-3 py-2 rounded-lg text-xs sm:text-sm font-medium flex items-center justify-between cursor-pointer transition-colors ${
                          isHighlighted
                            ? 'bg-(--surface-alt) text-(--primary) font-semibold'
                            : 'text-(--foreground) hover:bg-(--surface-alt)'
                        }`}
                      >
                        {renderHighlightedText(modelName, currentModelQuery)}
                        <span className="text-3xs uppercase tracking-wider text-(--muted-foreground) bg-(--surface) px-1.5 py-0.5 rounded border border-(--border)">
                          {currentMake}
                        </span>
                      </div>
                    );
                  })
                ) : (
                  <div className="mel-model-suggestions-empty px-3.5 py-2.5 text-xs text-(--muted-foreground) text-center italic">
                    {currentMake ? (
                      <span>
                        No &ldquo;{currentMake}&rdquo; models matching &ldquo;{currentModelQuery.trim()}&rdquo;
                      </span>
                    ) : (
                      <span>Select a car brand above to see matching models</span>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </fieldset>

      {/* 3. Optional Accordion (Plate Number, Model Year, Mileage, Notes) */}
      <div className="mel-form-accordion rounded-2xl border border-(--border) bg-(--surface) overflow-hidden shadow-xs">
        <button
          type="button"
          onClick={() => setShowOptionalDetails((prev) => !prev)}
          className="mel-form-accordion-toggle w-full px-4 py-3 min-h-11 flex items-center justify-between text-left text-xs font-bold text-(--foreground) hover:bg-(--surface-alt) transition-interactive"
        >
          <span className="mel-form-accordion-title flex items-center gap-2">
            <PlusCircle className="w-4 h-4 text-[#CE7F20]" aria-hidden="true" />
            <span>{t.optionalToggle}</span>
          </span>
          {showOptionalDetails ? (
            <ChevronUp className="w-4 h-4 text-gray-400" aria-hidden="true" />
          ) : (
            <ChevronDown className="w-4 h-4 text-gray-400" aria-hidden="true" />
          )}
        </button>

        {showOptionalDetails && (
          <div className="mel-form-accordion-body p-4 pt-1 border-t border-(--border) space-y-4">
            <div className="mel-form-row grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
              <div className="mel-form-field">
                <label htmlFor="vehicle-license-plate-input" className="mel-form-label">
                  {t.plateLabel}
                </label>
                <input
                  id="vehicle-license-plate-input"
                  name="vehicleLicensePlate"
                  type="text"
                  aria-label={t.plateLabel}
                  placeholder={t.platePlaceholder}
                  value={customerVehicleDetails.licensePlateNumber || ''}
                  onChange={(changeEvent) =>
                    onCustomerVehicleChange({
                      licensePlateNumber: changeEvent.target.value,
                    })
                  }
                  className="mel-form-input"
                />
              </div>

              <div className="mel-form-field">
                <label htmlFor="vehicle-model-year-input" className="mel-form-label">
                  {t.yearLabel}
                </label>
                <input
                  id="vehicle-model-year-input"
                  name="vehicleModelYear"
                  type="number"
                  aria-label={t.yearLabel}
                  min="1980"
                  max={currentCalendarYear + 1}
                  value={customerVehicleDetails.modelYear || ''}
                  onChange={(changeEvent) =>
                    onCustomerVehicleChange({
                      modelYear:
                        parseInt(changeEvent.target.value, 10) || currentCalendarYear,
                    })
                  }
                  placeholder="2020"
                  className="mel-form-input"
                />
              </div>

              <div className="mel-form-field">
                <label htmlFor="vehicle-odometer-input" className="mel-form-label">
                  {t.odometerLabel}
                </label>
                <input
                  id="vehicle-odometer-input"
                  name="vehicleOdometer"
                  type="number"
                  aria-label={t.odometerLabel}
                  placeholder="e.g. 45000"
                  value={customerVehicleDetails.currentOdometerKm || ''}
                  onChange={(changeEvent) =>
                    onCustomerVehicleChange({
                      currentOdometerKm:
                        parseInt(changeEvent.target.value, 10) || undefined,
                    })
                  }
                  className="mel-form-input"
                />
              </div>
            </div>

            <div className="mel-form-field space-y-1.5">
              <label
                htmlFor="customer-symptoms-notes-textarea"
                className="mel-form-label flex items-center gap-1.5"
              >
                <FileText className="w-3.5 h-3.5 text-[#CE7F20]" aria-hidden="true" />
                <span>{t.symptomsLabel}</span>
              </label>
              <textarea
                id="customer-symptoms-notes-textarea"
                name="customerAdditionalNotes"
                rows={2}
                aria-label={t.symptomsLabel}
                value={customerAdditionalNotes}
                onChange={(changeEvent) => onCustomerNotesChange(changeEvent.target.value)}
                placeholder={t.symptomsPlaceholder}
                className="mel-form-input mel-form-textarea"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
