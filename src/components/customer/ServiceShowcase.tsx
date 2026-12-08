'use client';

import React, { useState } from 'react';
import { CATALOG_AUTOMOTIVE_SERVICES } from './ServiceSelector';
import { AutomotiveService } from '@/types/booking';
import {
  CheckCircle2,
  Clock,
  Car,
  Calendar,
  ArrowRight,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

interface ServiceShowcaseProps {
  onSelectService?: (service: AutomotiveService) => void;
}

type CategoryFilter = 'all' | 'engine' | 'maintenance' | 'brakes' | 'chassis' | 'electronics' | 'body';

interface FilterTab {
  id: CategoryFilter;
  label: string;
}

const FILTER_TABS: FilterTab[] = [
  { id: 'all', label: 'Lahat ng Serbisyo (14)' },
  { id: 'engine', label: 'Engine & Overhaul' },
  { id: 'maintenance', label: 'Change Oil & Heavy PMS' },
  { id: 'brakes', label: 'Brake Repair & Clearing' },
  { id: 'chassis', label: 'Underchassis & EPS' },
  { id: 'electronics', label: 'Scan, ECU & Electrical' },
  { id: 'body', label: 'Painting & Body Repair' },
];

export default function ServiceShowcase({ onSelectService }: ServiceShowcaseProps) {
  const [activeTab, setActiveTab] = useState<CategoryFilter>('all');

  const filteredServices = CATALOG_AUTOMOTIVE_SERVICES.filter((svc) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'engine') return svc.id.includes('engine') || svc.id.includes('tune');
    if (activeTab === 'maintenance') return svc.id.includes('oil') || svc.id.includes('pms') || svc.id.includes('clutch');
    if (activeTab === 'brakes') return svc.id.includes('brake');
    if (activeTab === 'chassis') return svc.id.includes('underchassis') || svc.id.includes('eps');
    if (activeTab === 'electronics') return svc.id.includes('scan') || svc.id.includes('ecu') || svc.id.includes('electrical');
    if (activeTab === 'body') return svc.id.includes('painting');
    return true;
  });

  const handleChooseService = (service: AutomotiveService) => {
    if (onSelectService) {
      onSelectService(service);
    }
    // Smooth scroll to booking wizard
    const wizardEl = document.getElementById('booking-wizard');
    if (wizardEl) {
      wizardEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="services"
      aria-labelledby="services-showcase-heading"
      className="py-14 bg-gradient-to-b from-white via-orange-50/30 to-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#fff3ed] text-[#dc450e] text-xs font-bold mb-2 border border-[#fed5c2]">
            <Sparkles className="w-3.5 h-3.5 text-[#f4581f]" aria-hidden="true" />
            <span>Alagang Presyong Tapat · Labor & Basic Fluids Included</span>
          </div>
          <h2
            id="services-showcase-heading"
            className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-950 tracking-tight"
          >
            Mga Serbisyong Akma sa Kalsada ng Pilipinas
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-2 font-medium">
            Designed for heavy traffic idling, monsoon floods, steep mountain inclines, and hot Philippine weather.
          </p>
        </div>

        {/* Filter Tabs Inspired by Reference Sheet 4 & 7 */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8" role="tablist" aria-label="Service categories">
          {FILTER_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-interactive hover:scale-[1.02] active:scale-[0.98] cursor-pointer ${
                  isActive
                    ? 'bg-[#f4581f] text-white shadow-md shadow-[#f4581f]/20'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-[#f4581f] hover:bg-[#fff3ed]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Services Cards Grid Inspired by Reference Sheets 2, 3, 6 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <article
              key={service.id}
              className="bg-white rounded-2xl border-2 border-slate-200 hover:border-[#f4581f] hover:shadow-xl transition-surface hover:-translate-y-0.5 flex flex-col justify-between overflow-hidden group"
            >
              {/* Card Top Accent / Price Banner */}
              <div className="p-5 sm:p-6 pb-4">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <span className="inline-block px-2.5 py-1 rounded-md text-[11px] font-extrabold uppercase tracking-wide bg-[#fff3ed] text-[#f4581f] border border-[#fed5c2]">
                    {service.categoryTag || 'Workshop Service'}
                  </span>
                  <span className="flex items-center gap-1 text-[11px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                    <Clock className="w-3 h-3 text-slate-500" aria-hidden="true" />
                    {service.durationInMinutes} mins
                  </span>
                </div>

                <h3 className="font-black text-slate-900 text-lg group-hover:text-[#f4581f] transition-interactive line-clamp-2">
                  {service.name}
                </h3>

                {/* Price Display */}
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-3xl font-black text-[#f4581f] tracking-tight">
                    ₱{service.estimatedPriceInPhp.toLocaleString('en-PH')}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">tantyang simula</span>
                </div>

                <p className="text-xs text-slate-600 mt-2.5 leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Highlights & Inclusions */}
              <div className="px-5 sm:px-6 py-3 bg-slate-50/80 border-y border-slate-100 space-y-2 text-xs">
                {service.idealForContext && (
                  <div className="flex items-start gap-2 text-slate-700">
                    <Car className="w-3.5 h-3.5 text-[#f4581f] shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-[11px] leading-snug">
                      <strong>Para sa:</strong> {service.idealForContext}
                    </span>
                  </div>
                )}
                {service.mileageInterval && (
                  <div className="flex items-center gap-2 text-slate-600">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
                    <span className="text-[11px]">
                      <strong>Interval:</strong> {service.mileageInterval}
                    </span>
                  </div>
                )}
                <div className="flex items-center gap-2 text-slate-600">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#f4581f] shrink-0" aria-hidden="true" />
                  <span className="text-[11px] font-medium">Walang downpayment · Pay after service</span>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-4 sm:p-5 pt-3 bg-white">
                <button
                  type="button"
                  onClick={() => handleChooseService(service)}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-extrabold text-xs sm:text-sm bg-[#f4581f] hover:bg-[#dc450e] active:bg-[#c43c0c] text-white shadow-md shadow-[#f4581f]/20 transition-interactive hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                  aria-label={`Piliin ang ${service.name} at pumunta sa appointment booking`}
                >
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  <span>Piliin at Mag-book ng Bay</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-interactive" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
