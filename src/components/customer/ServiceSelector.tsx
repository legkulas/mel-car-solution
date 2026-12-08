'use client';

/**
 * ServiceSelector Component
 * Specially designed for Asian and Philippine driving conditions:
 * - Stop-and-go city traffic, monsoon flood exposure, high-ambient heat, and rough road surfaces.
 * Conforms to W3C WAI-ARIA standards for selectable option groups with high-contrast, glare-resistant styling.
 */

import React from 'react';
import { AutomotiveService } from '@/types/booking';
import { Wrench, Disc, Cpu, Gauge, RefreshCw, Droplets, Check } from 'lucide-react';

export const CATALOG_AUTOMOTIVE_SERVICES: AutomotiveService[] = [
  {
    id: 'service-synthetic-oil-change',
    name: 'Comprehensive PMS & Full Synthetic Oil Change',
    description:
      'Formulated for severe stop-and-go city idling (EDSA/C5). Includes 4L–5L synthetic motor oil, OEM oil filter, 30-point flood/underchassis safety audit, and essential fluid top-offs.',
    durationInMinutes: 60,
    estimatedPriceInPhp: 3200,
    estimatedPriceInDollars: 58,
    isActive: true,
    categoryTag: 'Stop-and-Go Traffic Essential',
    idealForContext: 'Daily commuters, Grab/taxi vehicles, city hatchbacks & MPVs',
    mileageInterval: 'Every 5,000–10,000 km',
  },
  {
    id: 'service-brake-pad-replacement',
    name: 'Heavy-Traffic Brake Service & Ceramic Pad Replacement',
    description:
      'Critical for bumper-to-bumper city traffic and steep highway ramps. Includes rotor thickness measurement, caliper pin lubrication, brake fluid test, and ceramic pad installation.',
    durationInMinutes: 90,
    estimatedPriceInPhp: 2850,
    estimatedPriceInDollars: 52,
    isActive: true,
    categoryTag: 'Brakes & Mountain Byahe Ready',
    idealForContext: 'Squeaking brakes, pedal pulsation, provincial trips to Baguio/Tagaytay',
    mileageInterval: 'Every 20,000–30,000 km',
  },
  {
    id: 'service-flood-underchassis-check',
    name: 'Tag-Ulan & Flood Water Underchassis Inspection',
    description:
      'Specialized post-flood or rainy season checkup. Full inspection of steering rack boots, suspension bushings, ball joints, wheel bearing seals, and exhaust rust protection.',
    durationInMinutes: 60,
    estimatedPriceInPhp: 1450,
    estimatedPriceInDollars: 26,
    isActive: true,
    categoryTag: 'Monsoon & Flood Defense',
    idealForContext: 'Vehicles driven through floodwater, pothole-heavy routes, rainy season',
    mileageInterval: 'Post-flood or twice a year',
  },
  {
    id: 'service-engine-diagnostics',
    name: 'Computer Diagnostics & High-Heat Aircon Inspection',
    description:
      '35°C+ tropical heat diagnostics. OBD-II sensor scanner review, alternator charging test, 12V battery health, cabin AC vent cooling pressure, and radiator fan motor check.',
    durationInMinutes: 60,
    estimatedPriceInPhp: 1800,
    estimatedPriceInDollars: 33,
    isActive: true,
    categoryTag: 'Iwas-Tirik & Cooling Check',
    idealForContext: 'Check engine light, weak air conditioning, battery warning lights',
    mileageInterval: 'When warning lights appear or before summer',
  },
  {
    id: 'service-fluid-flush-exchange',
    name: 'Radiator Coolant & ATF / CVT Transmission Flush',
    description:
      'Prevents engine overheating and transmission slippage in brutal midday traffic jams. Complete pressurized coolant exchange and fresh transmission fluid refresh.',
    durationInMinutes: 90,
    estimatedPriceInPhp: 3950,
    estimatedPriceInDollars: 72,
    isActive: true,
    categoryTag: 'Overheating & Gearbox Defense',
    idealForContext: 'Automatic & CVT transmissions over 40,000 km, crawling traffic',
    mileageInterval: 'Every 40,000 km or 2 years',
  },
  {
    id: 'service-tire-rotation-balance',
    name: 'Camber Alignment, Wheel Balancing & Tire Rotation',
    description:
      'Corrects steering drift caused by street potholes, concrete ruts, and road work. Electronic wheel balancing, tire rotation, and tire pressure calibration.',
    durationInMinutes: 45,
    estimatedPriceInPhp: 1200,
    estimatedPriceInDollars: 22,
    isActive: true,
    categoryTag: 'Pothole & Rough Road Realignment',
    idealForContext: 'Steering vibration at 80 km/h on expressways, uneven tire wear',
    mileageInterval: 'Every 10,000 km',
  },
];

interface ServiceSelectorProps {
  currentlySelectedServiceId: string | null;
  onServiceSelectionChange: (selectedService: AutomotiveService) => void;
}

export default function ServiceSelector({
  currentlySelectedServiceId,
  onServiceSelectionChange,
}: ServiceSelectorProps) {
  function renderServiceCategoryIcon(serviceIdentifier: string) {
    const iconBaseClasses = 'w-5 h-5 shrink-0';
    switch (serviceIdentifier) {
      case 'service-brake-pad-replacement':
        return <Disc className={`${iconBaseClasses} text-amber-600`} aria-hidden="true" />;
      case 'service-flood-underchassis-check':
        return <Droplets className={`${iconBaseClasses} text-sky-600`} aria-hidden="true" />;
      case 'service-engine-diagnostics':
        return <Cpu className={`${iconBaseClasses} text-indigo-600`} aria-hidden="true" />;
      case 'service-tire-rotation-balance':
        return <Gauge className={`${iconBaseClasses} text-emerald-600`} aria-hidden="true" />;
      case 'service-fluid-flush-exchange':
        return <RefreshCw className={`${iconBaseClasses} text-teal-600`} aria-hidden="true" />;
      default:
        return <Wrench className={`${iconBaseClasses} text-[#f4581f]`} aria-hidden="true" />;
    }
  }

  return (
    <fieldset className="space-y-3.5 border-0 p-0 m-0">
      <legend className="text-sm font-bold text-gray-900 uppercase tracking-wide block mb-1">
        Hakbang 1: Select Your Service / Piliin ang Serbisyo
      </legend>
      <p className="text-xs text-gray-600 mb-3">
        Tailored for Philippine road conditions—heavy traffic, rainy season, high heat, and long provincial byahe.
      </p>

      <div
        role="radiogroup"
        aria-label="Available auto repair and PMS services for Philippine drivers"
        className="grid grid-cols-1 md:grid-cols-2 gap-3.5"
      >
        {CATALOG_AUTOMOTIVE_SERVICES.map((automotiveService) => {
          const isServiceSelected =
            currentlySelectedServiceId === automotiveService.id;

          return (
            <div
              key={automotiveService.id}
              role="radio"
              aria-checked={isServiceSelected}
              tabIndex={0}
              onClick={() => onServiceSelectionChange(automotiveService)}
              onKeyDown={(keyboardEvent) => {
                if (keyboardEvent.key === ' ' || keyboardEvent.key === 'Enter') {
                  keyboardEvent.preventDefault();
                  onServiceSelectionChange(automotiveService);
                }
              }}
              className={`cursor-pointer text-left p-4.5 rounded-2xl border-2 transition-surface hover:-translate-y-0.5 flex flex-col justify-between relative select-none focus:outline-none focus-visible:ring-3 focus-visible:ring-[#f4581f] focus-visible:ring-offset-2 ${
                isServiceSelected
                  ? 'border-[#f4581f] bg-[#fff3ed]/60 shadow-sm ring-1 ring-[#f4581f]'
                  : 'border-gray-200 bg-white hover:border-[#fed5c2] hover:shadow-xs'
              }`}
            >
              {/* Category Pill and Check Indicator */}
              <div className="flex items-start justify-between w-full gap-2 mb-2.5">
                <div className="flex items-center gap-2">
                  <div
                    className="p-2 rounded-xl bg-gray-100/90 border border-gray-200/80 flex items-center justify-center"
                    aria-hidden="true"
                  >
                    {renderServiceCategoryIcon(automotiveService.id)}
                  </div>
                  {automotiveService.categoryTag && (
                    <span className="text-[11px] font-bold text-slate-700 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-md tracking-tight">
                      {automotiveService.categoryTag}
                    </span>
                  )}
                </div>

                {isServiceSelected ? (
                  <span
                    className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#f4581f] text-white shrink-0 shadow-xs"
                    aria-label="Napili / Selected"
                  >
                    <Check className="w-3.5 h-3.5 stroke-[3]" aria-hidden="true" />
                  </span>
                ) : (
                  <span className="w-5 h-5 rounded-full border-2 border-gray-300 shrink-0" aria-hidden="true" />
                )}
              </div>

              {/* Service Title & Description */}
              <div className="space-y-1.5 flex-1">
                <h3 className="font-bold text-gray-900 text-base leading-snug">
                  {automotiveService.name}
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {automotiveService.description}
                </p>

                {automotiveService.idealForContext && (
                  <p className="text-[11px] text-slate-800 bg-[#fff3ed] border border-[#fed5c2] rounded-lg px-2 py-1 mt-2 font-medium">
                    <span className="font-semibold text-[#f4581f]">Best for:</span> {automotiveService.idealForContext}
                  </p>
                )}
              </div>

              {/* Price and Duration */}
              <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-200/70 text-xs">
                <span className="text-gray-600 font-medium flex items-center gap-1">
                  ⏱️ {automotiveService.durationInMinutes} mins allocated bay
                </span>
                <span className="font-extrabold text-[#f4581f] text-base">
                  Est. ₱{automotiveService.estimatedPriceInPhp.toLocaleString('en-PH')}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </fieldset>
  );
}
