'use client';

/**
 * ServiceSelector Component
 * Specially designed for Asian and Philippine driving conditions:
 * - Stop-and-go city traffic, monsoon flood exposure, high-ambient heat, and rough road surfaces.
 * Conforms to W3C WAI-ARIA standards for selectable option groups with high-contrast, glare-resistant styling.
 */

import React from 'react';
import { AutomotiveService } from '@/types/booking';
import {
  Wrench,
  Disc,
  Cpu,
  Gauge,
  RefreshCw,
  Droplets,
  Check,
  Zap,
  Activity,
  Paintbrush,
  Cog,
  ShieldAlert,
  Car,
  Settings,
} from 'lucide-react';

export const CATALOG_AUTOMOTIVE_SERVICES: AutomotiveService[] = [
  {
    id: 'service-engine-overhaul',
    name: 'Engine Overhaul (Top & General Overhaul)',
    description:
      'Complete teardown, cylinder head gasket, piston ring replacement, valve seating, and precision block rebuild for engines with severe blow-by or oil consumption.',
    durationInMinutes: 120,
    estimatedPriceInPhp: 16500,
    isActive: true,
    categoryTag: 'Engine Overhaul',
    idealForContext: 'Excessive white/blue smoke, low compression, oil burning, high mileage',
    mileageInterval: '100,000+ km or when needed',
  },
  {
    id: 'service-change-oil',
    name: 'Change Oil & Filter (Regular / Synthetic)',
    description:
      'Engine flush, fresh high-grade motor oil, genuine OEM filter replacement, and 30-point fluid & safety audit for extreme city crawling traffic.',
    durationInMinutes: 45,
    estimatedPriceInPhp: 2200,
    isActive: true,
    categoryTag: 'Change Oil',
    idealForContext: 'Daily commuters, Grab/taxi vehicles, city hatchbacks, sedans & MPVs',
    mileageInterval: 'Every 5,000–10,000 km',
  },
  {
    id: 'service-tune-up',
    name: 'Engine Tune Up & Spark Plugs Service',
    description:
      'Spark plug replacement or cleaning, throttle body servicing, fuel injector cleaner, MAF/MAP sensor cleaning, and electronic idle calibration.',
    durationInMinutes: 60,
    estimatedPriceInPhp: 1850,
    isActive: true,
    categoryTag: 'Tune Up',
    idealForContext: 'Rough idling, hard starting, sluggish throttle response, high fuel consumption',
    mileageInterval: 'Every 15,000–20,000 km',
  },
  {
    id: 'service-heavy-pms',
    name: 'Heavy PMS (Comprehensive Milestone Service)',
    description:
      'Major periodic maintenance: complete fluids flush (brake, coolant, gear oil), all filters, belts inspection, spark plugs, and underchassis retorque.',
    durationInMinutes: 120,
    estimatedPriceInPhp: 5200,
    isActive: true,
    categoryTag: 'Heavy PMS',
    idealForContext: 'Vehicles reaching 40,000 / 80,000 / 100,000 km or preparing for long trips',
    mileageInterval: 'Every 40,000 km or 2 years',
  },
  {
    id: 'service-clutch-repair',
    name: 'Clutch System Repair & Overhaul',
    description:
      'Clutch disc, pressure plate, and release bearing replacement. Flywheel resurfacing, clutch master/secondary slave cylinder overhaul, and hydraulic bleeding.',
    durationInMinutes: 90,
    estimatedPriceInPhp: 3800,
    isActive: true,
    categoryTag: 'Clutch Repair',
    idealForContext: 'Slipping clutch, hard gear shifting, high pedal biting point, uphill drag',
    mileageInterval: 'When clutch slips or every 60,000 km',
  },
  {
    id: 'service-brake-repair-rotation',
    name: 'Brake Repair & Wheel Rotation',
    description:
      'Brake pad & shoe replacement, caliper slider pin lubrication, brake fluid bleeding, computerized wheel balancing, and 4-wheel rotation.',
    durationInMinutes: 60,
    estimatedPriceInPhp: 2400,
    isActive: true,
    categoryTag: 'Brake & Wheel Rotation',
    idealForContext: 'Squeaking brakes, pedal pulsation, uneven tire wear, expressway vibrations',
    mileageInterval: 'Every 10,000–15,000 km',
  },
  {
    id: 'service-brake-clearing',
    name: 'Brake Clearing & Rotor Resurfacing',
    description:
      'Precision rotor disc refacing/resurfacing to eliminate brake shudder, squealing noises, uneven rotor grooves, and brake dust clearing.',
    durationInMinutes: 45,
    estimatedPriceInPhp: 1450,
    isActive: true,
    categoryTag: 'Brake Clearing',
    idealForContext: 'Steering wheel shake when braking at speed, glazed or grooved rotors',
    mileageInterval: 'Every 20,000–30,000 km',
  },
  {
    id: 'service-engine-diagnose',
    name: 'Engine Diagnostics & Troubleshooting',
    description:
      'In-depth diagnosis for engine knocking, hesitation, misfires, vacuum leaks, cylinder compression test, and overheating root-cause investigation.',
    durationInMinutes: 60,
    estimatedPriceInPhp: 1500,
    isActive: true,
    categoryTag: 'Engine Diagnose',
    idealForContext: 'Check engine light on, abnormal engine noises, sudden loss of power',
    mileageInterval: 'Upon symptom appearance',
  },
  {
    id: 'service-electrical',
    name: 'Auto Electrical & Wiring System Repair',
    description:
      'Alternator charging diagnostics, starter motor rebuild, phantom parasitic battery drain troubleshooting, headlight/tail light wiring, and fuse relays.',
    durationInMinutes: 60,
    estimatedPriceInPhp: 1750,
    isActive: true,
    categoryTag: 'Electrical',
    idealForContext: 'Battery discharge overnight, weak cranking, dim headlights, blown fuses',
    mileageInterval: 'When electrical issues occur',
  },
  {
    id: 'service-underchassis',
    name: 'Underchassis Repair & Suspension Overhaul',
    description:
      'Replacement of worn ball joints, tie rod ends, rack ends, suspension bushings, stabilizer links, and shock absorbers for high-pothole city roads.',
    durationInMinutes: 90,
    estimatedPriceInPhp: 3200,
    isActive: true,
    categoryTag: 'Under Chassis',
    idealForContext: 'Kalampag on humps and potholes, steering play, loose suspension feel',
    mileageInterval: 'Post-flood or every 30,000 km',
  },
  {
    id: 'service-eps-repair',
    name: 'EPS (Electronic Power Steering) Repair',
    description:
      'EPS motor troubleshooting, torque sensor calibration, steering column noise reduction, EPS warning light troubleshooting, and electric rack repairs.',
    durationInMinutes: 90,
    estimatedPriceInPhp: 4200,
    isActive: true,
    categoryTag: 'EPS Repair',
    idealForContext: 'Heavy steering wheel, EPS dashboard light on, clicking steering sound',
    mileageInterval: 'When steering feels heavy or erratic',
  },
  {
    id: 'service-scan',
    name: 'OBD-II Computer Scanning & Reset',
    description:
      'Digital scanner readout of Check Engine, ABS, SRS airbag, and AT/CVT fault codes, freeze-frame inspection, fault reset, and live sensor graphing.',
    durationInMinutes: 30,
    estimatedPriceInPhp: 750,
    isActive: true,
    categoryTag: 'Computer Scan',
    idealForContext: 'Active dashboard warning light, pre-purchase vehicle health check',
    mileageInterval: 'On-demand or before long road trips',
  },
  {
    id: 'service-ecu-repair',
    name: 'ECU / ECM Engine Computer Repair',
    description:
      'Advanced circuit board diagnostics, burnt driver transistor repair, capacitor refresh, flood water corrosion restoration, and engine computer testing.',
    durationInMinutes: 120,
    estimatedPriceInPhp: 6500,
    isActive: true,
    categoryTag: 'ECU Repair',
    idealForContext: 'No spark, no injector pulse, communication error with scanner, water-damaged ECU',
    mileageInterval: 'When ECU faults are diagnosed',
  },
  {
    id: 'service-painting-body',
    name: 'Painting & Collision Body Repair',
    description:
      'Dent pulling (PDR & panel beating), scratch & collision repair, anti-rust primer coat, polyurethane oven-baked automotive painting, and mirror buffing.',
    durationInMinutes: 120,
    estimatedPriceInPhp: 3500,
    isActive: true,
    categoryTag: 'Paint & Body Repair',
    idealForContext: 'Scratches, bumper dents, paint oxidation, collision damage, panel repainting',
    mileageInterval: 'As needed per body panel',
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
      case 'service-engine-overhaul':
        return <Settings className={`${iconBaseClasses} text-[#f4581f]`} aria-hidden="true" />;
      case 'service-change-oil':
        return <Droplets className={`${iconBaseClasses} text-amber-600`} aria-hidden="true" />;
      case 'service-tune-up':
        return <Activity className={`${iconBaseClasses} text-sky-600`} aria-hidden="true" />;
      case 'service-heavy-pms':
        return <ShieldAlert className={`${iconBaseClasses} text-emerald-600`} aria-hidden="true" />;
      case 'service-clutch-repair':
        return <Cog className={`${iconBaseClasses} text-slate-700`} aria-hidden="true" />;
      case 'service-brake-repair-rotation':
        return <Disc className={`${iconBaseClasses} text-red-600`} aria-hidden="true" />;
      case 'service-brake-clearing':
        return <RefreshCw className={`${iconBaseClasses} text-orange-600`} aria-hidden="true" />;
      case 'service-engine-diagnose':
        return <Activity className={`${iconBaseClasses} text-indigo-600`} aria-hidden="true" />;
      case 'service-electrical':
        return <Zap className={`${iconBaseClasses} text-amber-500`} aria-hidden="true" />;
      case 'service-underchassis':
        return <Car className={`${iconBaseClasses} text-teal-600`} aria-hidden="true" />;
      case 'service-eps-repair':
        return <Gauge className={`${iconBaseClasses} text-violet-600`} aria-hidden="true" />;
      case 'service-scan':
        return <Cpu className={`${iconBaseClasses} text-blue-600`} aria-hidden="true" />;
      case 'service-ecu-repair':
        return <Cpu className={`${iconBaseClasses} text-purple-600`} aria-hidden="true" />;
      case 'service-painting-body':
        return <Paintbrush className={`${iconBaseClasses} text-pink-600`} aria-hidden="true" />;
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
