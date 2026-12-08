'use client';

import React from 'react';
import Image from 'next/image';
import { AutomotiveService } from '@/types/booking';
import { CATALOG_AUTOMOTIVE_SERVICES } from './ServiceSelector';
import { ArrowRight, Phone, Calendar } from 'lucide-react';

interface MotixServicesSectionProps {
  onSelectService?: (service: AutomotiveService) => void;
}

interface ServiceDisplayItem {
  id: string;
  category: string;
  title: string;
  description: string;
  priceInPhp: number;
  durationMins: number;
  imageUrl: string;
}

const MOTIX_DISPLAY_SERVICES: ServiceDisplayItem[] = [
  {
    id: 'service-engine-diagnostics',
    category: 'Car • SUV • Engine',
    title: 'Engine Diagnostics & Computer OBD-II Scan',
    description:
      'We inspect the engine for power loss causes, check-engine lights, and sensor faults. Proper OBD-II diagnosis prevents expensive roadside breakdowns.',
    priceInPhp: 1800,
    durationMins: 60,
    imageUrl:
      'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'service-brake-pad-replacement',
    category: 'Car • Brakes • Safety',
    title: 'Heavy-Traffic Brake Repair & Ceramic Pads',
    description:
      'If brakes feel weak, noisy, or vibrating in stop-and-go traffic, we inspect rotors, lubricate slider pins, and replace pads to restore full stopping power.',
    priceInPhp: 2850,
    durationMins: 90,
    imageUrl:
      'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'service-synthetic-oil-change',
    category: 'Maintenance • Oil & Filter',
    title: 'Comprehensive PMS & Synthetic Oil Change',
    description:
      'Engineered for extreme city idling (EDSA/C5). Includes 4L–5L synthetic motor oil, OEM oil filter, 30-point safety audit, and essential fluid top-offs.',
    priceInPhp: 3200,
    durationMins: 60,
    imageUrl:
      'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'service-flood-underchassis-check',
    category: 'Tag-Ulan • Flood Defense',
    title: 'Tag-Ulan & Flood Water Underchassis Inspection',
    description:
      'Post-flood checkup. Full inspection of steering rack boots, suspension bushings, ball joints, wheel bearing seals, and underbody anti-rust protection.',
    priceInPhp: 1450,
    durationMins: 60,
    imageUrl:
      'https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=600&q=80',
  },
];

export default function MotixServicesSection({ onSelectService }: MotixServicesSectionProps) {
  const handleServiceClick = (serviceId: string) => {
    const matchedService = CATALOG_AUTOMOTIVE_SERVICES.find((s) => s.id === serviceId);
    if (matchedService && onSelectService) {
      onSelectService(matchedService);
    }
    const wizardEl = document.getElementById('booking-wizard');
    if (wizardEl) {
      wizardEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="py-16 sm:py-24 bg-white border-b border-gray-200 scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Split Grid Inspired by MOTIX */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">

          {/* Left Column: Heading & Subtitle (Sticky on Desktop) */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
            <h2
              id="services-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight leading-tight"
            >
              Our Services
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
              Our mechanics quickly diagnose and fix engine, brake, and suspension issues using proper tools. Guaranteed 1-car, 1-bay reservation!
            </p>

            <div className="pt-4 space-y-3">
              <a
                href="#booking-wizard"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#f4581f] hover:bg-[#dc450e] active:bg-[#c43c0c] text-white font-extrabold text-xs sm:text-sm shadow-md shadow-[#f4581f]/20 transition-interactive hover:scale-[1.02] active:scale-[0.98]"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Reserve a Service Bay</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <p className="text-xs text-slate-500 font-semibold flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#f4581f] inline" aria-hidden="true" />
                <span>Questions? Call 0917-888-2277</span>
              </p>
            </div>
          </div>

          {/* Right Column: Stacked Horizontal Service Cards with Photos */}
          <div className="lg:col-span-8 divide-y divide-gray-200">
            {MOTIX_DISPLAY_SERVICES.map((item) => (
              <article
                key={item.id}
                className="py-6 sm:py-8 first:pt-0 last:pb-0 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 group hover:bg-slate-50/70 p-3 sm:p-4 rounded-2xl transition-surface hover:shadow-xs"
              >
                {/* Text Content */}
                <div className="flex-1 space-y-1.5">
                  <span className="text-xs font-black uppercase tracking-wider text-[#f4581f] block">
                    {item.category}
                  </span>
                  <h3 className="text-lg sm:text-xl font-black text-slate-950 group-hover:text-[#f4581f] transition-interactive">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-md">
                    {item.description}
                  </p>

                  <div className="pt-2 flex items-center gap-4">
                    <span className="text-sm font-black text-slate-900">
                      ₱{item.priceInPhp.toLocaleString('en-PH')}
                    </span>
                    <span className="text-xs text-slate-400">·</span>
                    <span className="text-xs text-slate-500 font-medium">
                      ⏱️ {item.durationMins} mins
                    </span>
                    <span className="text-xs text-slate-400">·</span>
                    <button
                      type="button"
                      onClick={() => handleServiceClick(item.id)}
                      className="text-xs font-extrabold text-[#f4581f] hover:text-[#dc450e] underline flex items-center gap-1 cursor-pointer transition-interactive"
                    >
                      <span>Book This Bay</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-interactive" />
                    </button>
                  </div>
                </div>

                {/* Right Image Thumbnail Matching MOTIX */}
                <div className="relative w-full sm:w-44 h-36 sm:h-28 rounded-xl overflow-hidden shrink-0 border border-gray-200 shadow-2xs group-hover:shadow-md transition-surface">
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-surface"
                  />
                </div>
              </article>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
