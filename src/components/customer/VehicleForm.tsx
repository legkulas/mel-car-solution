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
import { User, Car, FileText, Gauge, Sparkles } from 'lucide-react';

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
      <fieldset className="space-y-3.5 border-0 p-0 m-0">
        <legend className="text-sm font-bold text-gray-900 flex items-center gap-2 mb-1">
          <User className="w-4 h-4 text-[#f4581f]" aria-hidden="true" />
          <span>Step 3A: Contact Details / Impormasyon ng May-ari</span>
        </legend>
        <p className="text-xs text-gray-600">
          We will send your bay reservation receipt and SMS notification here.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor="customer-full-name-input"
              className="block text-xs font-semibold text-gray-800 mb-1"
            >
              Full Name / Buong Pangalan <span className="text-red-600" aria-hidden="true">*</span>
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
              className="w-full px-3.5 py-2.5 text-sm bg-white border-2 border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 font-medium focus:outline-none focus:border-[#f4581f] focus:ring-2 focus:ring-[#f4581f]/20"
            />
          </div>

          <div>
            <label
              htmlFor="customer-phone-number-input"
              className="block text-xs font-semibold text-gray-800 mb-1"
            >
              Mobile Number (Globe / Smart / DITO) <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              id="customer-phone-number-input"
              name="customerPhoneNumber"
              type="tel"
              required
              aria-required="true"
              autoComplete="tel"
              placeholder="0917 123 4567"
              value={customerContactDetails.customerPhoneNumber}
              onChange={(changeEvent) =>
                onCustomerContactChange({
                  customerPhoneNumber: changeEvent.target.value,
                })
              }
              className="w-full px-3.5 py-2.5 text-sm bg-white border-2 border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 font-medium focus:outline-none focus:border-[#f4581f] focus:ring-2 focus:ring-[#f4581f]/20"
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="customer-email-address-input"
              className="block text-xs font-semibold text-gray-800 mb-1"
            >
              Email Address <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              id="customer-email-address-input"
              name="customerEmailAddress"
              type="email"
              required
              aria-required="true"
              autoComplete="email"
              placeholder="juandelacruz@gmail.com"
              value={customerContactDetails.customerEmailAddress}
              onChange={(changeEvent) =>
                onCustomerContactChange({
                  customerEmailAddress: changeEvent.target.value,
                })
              }
              className="w-full px-3.5 py-2.5 text-sm bg-white border-2 border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 font-medium focus:outline-none focus:border-[#f4581f] focus:ring-2 focus:ring-[#f4581f]/20"
            />
            <p className="text-[11px] text-gray-500 mt-1">
              Receipt with shop map pin and bay schedule is instantly sent here.
            </p>
          </div>
        </div>
      </fieldset>

      {/* 2. Vehicle Details Fieldset */}
      <fieldset className="space-y-3.5 border-0 p-0 m-0">
        <legend className="text-sm font-bold text-gray-900 flex items-center gap-2 mb-1">
          <Car className="w-4 h-4 text-[#f4581f]" aria-hidden="true" />
          <span>Step 3B: Vehicle Specification / Detalye ng Kotse</span>
        </legend>

        {/* Quick Tap Make Suggestions */}
        <div>
          <span className="block text-xs font-medium text-gray-600 mb-1.5 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-500" aria-hidden="true" />
            Quick Select Make / Mabilisang Pili:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {POPULAR_PHILIPPINE_MAKES.map((popularMake) => (
              <button
                key={popularMake}
                type="button"
                onClick={() =>
                  onCustomerVehicleChange({
                    manufacturerMake: popularMake,
                  })
                }
                className={`px-2.5 py-1 text-xs rounded-lg border font-semibold transition-interactive hover:scale-[1.02] active:scale-[0.98] ${
                  customerVehicleDetails.manufacturerMake.toLowerCase() ===
                  popularMake.toLowerCase()
                    ? 'bg-[#f4581f] border-[#f4581f] text-white'
                    : 'bg-gray-100 hover:bg-gray-200 border-gray-200 text-gray-800'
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
              className="block text-xs font-semibold text-gray-800 mb-1"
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
              className="w-full px-3.5 py-2.5 text-sm bg-white border-2 border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 font-medium focus:outline-none focus:border-[#f4581f] focus:ring-2 focus:ring-[#f4581f]/20"
            />
          </div>

          <div>
            <label
              htmlFor="vehicle-manufacturer-make-input"
              className="block text-xs font-semibold text-gray-800 mb-1"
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
              className="w-full px-3.5 py-2.5 text-sm bg-white border-2 border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 font-medium focus:outline-none focus:border-[#f4581f] focus:ring-2 focus:ring-[#f4581f]/20"
            />
          </div>

          <div>
            <label
              htmlFor="vehicle-model-name-input"
              className="block text-xs font-semibold text-gray-800 mb-1"
            >
              Model / Variant <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              id="vehicle-model-name-input"
              name="vehicleModelName"
              type="text"
              required
              aria-required="true"
              placeholder="e.g. Vios, Innova, Montero, City"
              value={customerVehicleDetails.modelName}
              onChange={(changeEvent) =>
                onCustomerVehicleChange({
                  modelName: changeEvent.target.value,
                })
              }
              className="w-full px-3.5 py-2.5 text-sm bg-white border-2 border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 font-medium focus:outline-none focus:border-[#f4581f] focus:ring-2 focus:ring-[#f4581f]/20"
            />
          </div>

          <div>
            <label
              htmlFor="vehicle-license-plate-number-input"
              className="block text-xs font-semibold text-gray-800 mb-1"
            >
              LTO Plate / Conduction Sticker
            </label>
            <input
              id="vehicle-license-plate-number-input"
              name="vehicleLicensePlateNumber"
              type="text"
              placeholder="e.g. NBD 1234 or NDX 7890"
              value={customerVehicleDetails.licensePlateNumber || ''}
              onChange={(changeEvent) =>
                onCustomerVehicleChange({
                  licensePlateNumber: changeEvent.target.value.toUpperCase(),
                })
              }
              className="w-full px-3.5 py-2.5 text-sm bg-white border-2 border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 uppercase tracking-wider font-semibold focus:outline-none focus:border-[#f4581f] focus:ring-2 focus:ring-[#f4581f]/20"
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="vehicle-current-odometer-input"
              className="block text-xs font-semibold text-gray-800 mb-1 flex items-center gap-1.5"
            >
              <Gauge className="w-3.5 h-3.5 text-gray-600" aria-hidden="true" />
              <span>Current Mileage / Odometer (Kilometers)</span>
              <span className="text-gray-400 font-normal">(Optional for PMS schedule)</span>
            </label>
            <input
              id="vehicle-current-odometer-input"
              name="vehicleCurrentOdometerKm"
              type="number"
              min="0"
              step="1000"
              placeholder="e.g. 45,000 km"
              value={customerVehicleDetails.currentOdometerKm || ''}
              onChange={(changeEvent) =>
                onCustomerVehicleChange({
                  currentOdometerKm:
                    parseInt(changeEvent.target.value, 10) || undefined,
                })
              }
              className="w-full px-3.5 py-2.5 text-sm bg-white border-2 border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 font-medium focus:outline-none focus:border-[#f4581f] focus:ring-2 focus:ring-[#f4581f]/20"
            />
          </div>
        </div>
      </fieldset>

      {/* 3. Symptoms and Driving Context */}
      <div className="space-y-2">
        <label
          htmlFor="customer-symptoms-notes-textarea"
          className="block text-xs font-semibold text-gray-800 flex items-center gap-1.5"
        >
          <FileText className="w-3.5 h-3.5 text-[#f4581f]" aria-hidden="true" />
          <span>Vehicle Symptoms or Travel Notes / Napapansin sa Sasakyan (Optional)</span>
        </label>
        <p className="text-[11px] text-gray-500">
          Tip: Mention any recent flood wading, overheating in traffic, weak aircon cooling, brake squeaking, or preparation for long provincial trips (byahe).
        </p>
        <textarea
          id="customer-symptoms-notes-textarea"
          name="customerAdditionalNotes"
          rows={3}
          value={customerAdditionalNotes}
          onChange={(changeEvent) => onCustomerNotesChange(changeEvent.target.value)}
          placeholder="Halimbawa: Mahina ang lamig ng aircon pag tirik ang araw, may kalampag sa lubak, o naitawid sa baha kamakailan..."
          className="w-full px-3.5 py-2.5 text-sm bg-white border-2 border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 font-medium focus:outline-none focus:border-[#f4581f] focus:ring-2 focus:ring-[#f4581f]/20"
        />
      </div>
    </div>
  );
}
