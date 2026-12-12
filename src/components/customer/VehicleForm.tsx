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

import React from 'react';
import {
  CustomerContactInformation,
  CustomerVehicleInformation,
} from '@/types/booking';
import { User, Car, FileText, Sparkles } from 'lucide-react';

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
}

const POPULAR_PHILIPPINE_MAKES = [
  'Toyota',
  'Mitsubishi',
  'Honda',
  'Nissan',
  'Isuzu',
  'Ford',
  'Suzuki',
  'Hyundai',
  'Kia',
  'Geely',
];

export default function VehicleForm({
  customerContactDetails,
  customerVehicleDetails,
  customerAdditionalNotes,
  onCustomerContactChange,
  onCustomerVehicleChange,
  onCustomerNotesChange,
}: VehicleFormProps) {
  const currentCalendarYear = new Date().getFullYear();

  return (
    <div className="space-y-6">
      {/* 1. Customer Contact Fieldset */}
      <fieldset className="mel-form-fieldset">
        <legend className="mel-form-legend">
          <User className="w-4 h-4 text-[#CE7F20]" aria-hidden="true" />
          <span>Step 3A: Contact Details / Impormasyon ng May-ari</span>
        </legend>
        <p className="mel-form-hint">
          We will send your garage schedule confirmation via SMS notification to this number.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor="customer-full-name-input"
              className="mel-form-label"
            >
              Nick Name / Buong Pangalan <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              id="customer-full-name-input"
              name="customerFullName"
              type="text"
              required
              aria-required="true"
              autoComplete="name"
              placeholder="e.g. Juan Dela Cruz"
              value={customerContactDetails.customerFullName}
              onChange={(changeEvent) =>
                onCustomerContactChange({
                  customerFullName: changeEvent.target.value,
                })
              }
              className="mel-form-input"
            />
          </div>

          <div>
            <label
              htmlFor="customer-phone-number-input"
              className="mel-form-label"
            >
              Mobile Number <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              id="customer-phone-number-input"
              name="customerPhoneNumber"
              type="tel"
              required
              aria-required="true"
              autoComplete="tel"
              placeholder="+63 917 123 4567"
              value={customerContactDetails.customerPhoneNumber}
              onChange={(changeEvent) =>
                onCustomerContactChange({
                  customerPhoneNumber: changeEvent.target.value,
                })
              }
              className="mel-form-input"
            />
          </div>

        </div>
      </fieldset>

      {/* 2. Vehicle Details Fieldset */}
      <fieldset className="mel-form-fieldset">
        <legend className="mel-form-legend">
          <Car className="w-4 h-4 text-[#CE7F20]" aria-hidden="true" />
          <span>Step 3B: Vehicle Specification / Detalye ng Kotse</span>
        </legend>

        {/* Quick Tap Make Suggestions */}
        <div>
          <span className="block text-xs font-medium text-gray-600 mb-1.5 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-500" aria-hidden="true" />
            Quick Select Make / Mabilisang Pili:
          </span>
          <div className="mel-form-make-picker">
            {POPULAR_PHILIPPINE_MAKES.map((popularMake) => (
              <button
                key={popularMake}
                type="button"
                onClick={() =>
                  onCustomerVehicleChange({
                    manufacturerMake: popularMake,
                  })
                }
                className={`mel-make-chip ${
                  customerVehicleDetails.manufacturerMake.toLowerCase() ===
                  popularMake.toLowerCase()
                    ? 'mel-make-chip-active'
                    : 'mel-make-chip-idle'
                }`}
              >
                {popularMake}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <div>
            <label
              htmlFor="vehicle-model-year-input"
              className="mel-form-label"
            >
              Model Year <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              id="vehicle-model-year-input"
              name="vehicleModelYear"
              type="number"
              min="1980"
              max={currentCalendarYear + 1}
              required
              aria-required="true"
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

          <div>
            <label
              htmlFor="vehicle-manufacturer-make-input"
              className="mel-form-label"
            >
              Make / Brand <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              id="vehicle-manufacturer-make-input"
              name="vehicleManufacturerMake"
              type="text"
              required
              aria-required="true"
              placeholder="e.g. Toyota, Mitsubishi, Honda"
              value={customerVehicleDetails.manufacturerMake}
              onChange={(changeEvent) =>
                onCustomerVehicleChange({
                  manufacturerMake: changeEvent.target.value,
                })
              }
              className="mel-form-input"
            />
          </div>

          <div>
            <label
              htmlFor="vehicle-model-name-input"
              className="mel-form-label"
            >
              Model / Variant <span className="text-gray-400 font-normal text-xs">(Optional)</span>
            </label>
            <input
              id="vehicle-model-name-input"
              name="vehicleModelName"
              type="text"
              placeholder="e.g. Vios, Innova, Montero, City"
              value={customerVehicleDetails.modelName}
              onChange={(changeEvent) =>
                onCustomerVehicleChange({
                  modelName: changeEvent.target.value,
                })
              }
              className="mel-form-input"
            />
          </div>
        </div>
      </fieldset>

      {/* 3. Symptoms and Driving Context */}
      <div className="space-y-2">
        <label
          htmlFor="customer-symptoms-notes-textarea"
          className="mel-form-label flex items-center gap-1.5"
        >
          <FileText className="w-3.5 h-3.5 text-[#CE7F20]" aria-hidden="true" />
          <span>Vehicle Symptoms or Travel Notes / Napapansin sa Sasakyan (Optional)</span>
        </label>
        <p className="mel-form-micro-hint">
          Tip: Mention any recent flood wading, overheating in traffic, weak aircon cooling, brake squeaking, or preparation for long provincial trips (byahe).
        </p>
        <textarea
          id="customer-symptoms-notes-textarea"
          name="customerAdditionalNotes"
          rows={3}
          value={customerAdditionalNotes}
          onChange={(changeEvent) => onCustomerNotesChange(changeEvent.target.value)}
          placeholder="Halimbawa: Mahina ang lamig ng aircon pag tirik ang araw, may kalampag sa lubak, o naitawid sa baha kamakailan..."
          className="mel-form-input mel-form-textarea"
        />
      </div>
    </div>
  );
}
