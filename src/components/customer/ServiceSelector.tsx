'use client';

/**
 * ServiceSelector Component
 * Specially designed for Asian and Philippine driving conditions:
 * - Stop-and-go city traffic, monsoon flood exposure, high-ambient heat, and rough road surfaces.
 * Conforms to W3C WAI-ARIA standards for selectable option groups with high-contrast, glare-resistant styling.
 */

import React from 'react';
import { AutomotiveService } from '@/types/booking';
import { useLanguage } from '@/context/LanguageContext';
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
  Sparkles,
} from 'lucide-react';

export const CATALOG_AUTOMOTIVE_SERVICES: AutomotiveService[] = [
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

type ServiceCategoryFilter = 'all' | 'pms' | 'underchassis' | 'major';

interface ServiceCategoryTab {
  id: ServiceCategoryFilter;
  label: string;
}

export default function ServiceSelector({
  currentlySelectedServiceId,
  onServiceSelectionChange,
}: ServiceSelectorProps) {
  const { translations } = useLanguage();
  const t = translations.serviceSelector;
  const [activeCategory, setActiveCategory] = React.useState<ServiceCategoryFilter>('all');

  const scanService = CATALOG_AUTOMOTIVE_SERVICES.find((s) => s.id === 'service-scan');
  const isScanSelected = currentlySelectedServiceId === 'service-scan';

  const categoryTabs: ServiceCategoryTab[] = [
    { id: 'all', label: t.tabAll },
    { id: 'pms', label: t.tabPms },
    { id: 'underchassis', label: t.tabUnderchassis },
    { id: 'major', label: t.tabMajor },
  ];

  const filteredServices = React.useMemo(() => {
    switch (activeCategory) {
      case 'pms':
        return CATALOG_AUTOMOTIVE_SERVICES.filter((s) =>
          ['service-heavy-pms', 'service-change-oil', 'service-tune-up'].includes(s.id)
        );
      case 'underchassis':
        return CATALOG_AUTOMOTIVE_SERVICES.filter((s) =>
          ['service-brake-repair-rotation', 'service-brake-clearing', 'service-underchassis', 'service-eps-repair'].includes(s.id)
        );
      case 'major':
        return CATALOG_AUTOMOTIVE_SERVICES.filter((s) =>
          ['service-scan', 'service-engine-diagnose', 'service-engine-overhaul', 'service-clutch-repair', 'service-electrical', 'service-ecu-repair', 'service-painting-body'].includes(s.id)
        );
      case 'all':
      default:
        return CATALOG_AUTOMOTIVE_SERVICES;
    }
  }, [activeCategory]);

  function renderServiceCategoryIcon(serviceIdentifier: string) {
    const iconBaseClasses = 'w-5 h-5 shrink-0';
    switch (serviceIdentifier) {
      case 'service-engine-overhaul':
        return <Settings className={`${iconBaseClasses} text-[#CE7F20]`} aria-hidden="true" />;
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
        return <Wrench className={`${iconBaseClasses} text-[#CE7F20]`} aria-hidden="true" />;
    }
  }

  return (
    <fieldset className="mel-form-fieldset">
      <legend className="mel-form-legend uppercase tracking-wide">
        {t.legend}
      </legend>
      <p className="mel-form-hint mb-4">
        {t.hint}
      </p>

      {/* Hero Intent Card for Patrons who aren't sure */}
      {scanService && (
        <div
          role="button"
          tabIndex={0}
          onClick={() => onServiceSelectionChange(scanService)}
          onKeyDown={(e) => {
            if (e.key === ' ' || e.key === 'Enter') {
              e.preventDefault();
              onServiceSelectionChange(scanService);
            }
          }}
          className={`mel-service-intent-card mb-5 p-4 sm:p-5 rounded-2xl border-2 cursor-pointer transition-all ${
            isScanSelected
              ? 'bg-amber-500/10 border-brand-primary shadow-sm ring-2 ring-brand-primary/30'
              : 'bg-(--surface-alt) border-(--border) hover:border-brand-primary/60 hover:bg-(--surface)'
          }`}
        >
          <div className="mel-service-intent-body flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="mel-service-intent-main flex items-start gap-3">
              <div className="mel-service-intent-icon-frame w-10 h-10 rounded-xl bg-amber-500/15 flex items-center justify-center shrink-0 mt-0.5 text-brand-primary">
                <Sparkles className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="mel-service-intent-text-group">
                <div className="mel-service-intent-badge-row flex items-center gap-2 flex-wrap">
                  <span className="mel-service-intent-badge text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-500/20 text-brand-primary">
                    {t.intentBadge}
                  </span>
                  <span className="mel-service-intent-audit text-xs text-(--muted-foreground)">{t.intentAudit}</span>
                </div>
                <h4 className="mel-service-intent-title font-bold text-base text-(--foreground) mt-1">
                  {t.intentTitle}
                </h4>
                <p className="mel-service-intent-desc text-xs sm:text-sm text-(--muted-foreground) mt-0.5">
                  {t.intentDesc}
                </p>
              </div>
            </div>
            <div className="mel-service-intent-action-col flex sm:flex-col items-center sm:items-end justify-between shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-(--border)">
              <span className="mel-service-intent-price text-base sm:text-lg font-extrabold text-brand-primary">{t.estPrefix} ₱750</span>
              <span
                className={`mel-service-intent-status text-xs font-semibold px-3 py-1 rounded-full ${
                  isScanSelected
                    ? 'bg-brand-primary text-white'
                    : 'bg-(--surface) border border-(--border) text-(--foreground)'
                }`}
              >
                {isScanSelected ? t.intentSelected : t.intentSelect}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Category Intent Tabs */}
      <div className="mel-service-tabs-wrapper mb-4">
        <div
          className="mel-service-tabs-list flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none"
          role="tablist"
          aria-label={t.tabsAria}
        >
          {categoryTabs.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(tab.id)}
                className={`mel-service-tab-btn min-h-11 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 shrink-0 ${
                  isActive
                    ? 'bg-brand-primary text-white shadow-sm'
                    : 'bg-(--surface-alt) text-(--foreground) border border-(--border) hover:bg-(--surface)'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Reminder if currently selected service is in another category */}
      {currentlySelectedServiceId &&
        !filteredServices.some((s) => s.id === currentlySelectedServiceId) && (
          <div className="mel-service-category-notice mb-3 px-3.5 py-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs flex items-center justify-between">
            <span className="mel-service-notice-text text-[var(--foreground)]">
              {t.selectedNotice}{' '}
              <strong>
                {CATALOG_AUTOMOTIVE_SERVICES.find((s) => s.id === currentlySelectedServiceId)?.name}
              </strong>
            </span>
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className="mel-service-notice-show-all font-bold text-[#CE7F20] hover:underline shrink-0 ml-2"
            >
              {t.showAll}
            </button>
          </div>
        )}

      <div
        role="radiogroup"
        aria-label="Available auto repair and PMS services for Philippine drivers"
        className="mel-service-grid"
      >
        {filteredServices.map((automotiveService) => {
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
              className={`mel-service-option-card ${
                isServiceSelected
                  ? 'mel-service-option-card-selected'
                  : 'mel-service-option-card-idle'
              }`}
            >
              {/* Category Pill and Check Indicator */}
              <div className="mel-service-option-header">
                <div className="mel-service-option-badge-wrap flex items-center gap-2">
                  <div
                    className="mel-service-icon-box"
                    aria-hidden="true"
                  >
                    {renderServiceCategoryIcon(automotiveService.id)}
                  </div>
                  {automotiveService.categoryTag && (
                    <span className="mel-service-category-badge">
                      {automotiveService.categoryTag}
                    </span>
                  )}
                </div>

                {isServiceSelected ? (
                  <span
                    className="mel-service-check-active"
                    aria-label={t.selectedAria}
                  >
                    <Check className="w-3.5 h-3.5 stroke-3" aria-hidden="true" />
                  </span>
                ) : (
                  <span className="mel-service-check-idle" aria-hidden="true" />
                )}
              </div>

              {/* Service Title & Description */}
              <div className="mel-service-body">
                <h3 className="mel-service-title">
                  {automotiveService.name}
                </h3>
                <p className="mel-service-desc">
                  {automotiveService.description}
                </p>

                {automotiveService.idealForContext && (
                  <p className="mel-service-context-box">
                    <span className="font-semibold text-[#CE7F20]">{t.bestFor}</span> {automotiveService.idealForContext}
                  </p>
                )}
              </div>

              {/* Price */}
              <div className="mel-service-footer">
                <span className="mel-service-price">
                  {t.estPrefix} ₱{automotiveService.estimatedPriceInPhp.toLocaleString('en-PH')}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </fieldset>
  );
}
