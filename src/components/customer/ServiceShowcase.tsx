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
    if (activeTab === 'all') {
      return true;
    }

    if (activeTab === 'engine') {
      return svc.id.includes('engine') || svc.id.includes('tune');
    }

    if (activeTab === 'maintenance') {
      return svc.id.includes('oil') || svc.id.includes('pms') || svc.id.includes('clutch');
    }

    if (activeTab === 'brakes') {
      return svc.id.includes('brake');
    }

    if (activeTab === 'chassis') {
      return svc.id.includes('underchassis') || svc.id.includes('eps');
    }

    if (activeTab === 'electronics') {
      return svc.id.includes('scan') || svc.id.includes('ecu') || svc.id.includes('electrical');
    }

    if (activeTab === 'body') {
      return svc.id.includes('painting');
    }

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
      className="mel-showcase-section"
    >
      <div className="mel-showcase-container">
        {/* Section Heading */}
        <div className="mel-showcase-header">
          <div className="mel-showcase-badge">
            <Sparkles className="w-3.5 h-3.5 text-[#CE7F20]" aria-hidden="true" />
            <span>Alagang Presyong Tapat · Labor & Basic Fluids Included</span>
          </div>
          <h2
            id="services-showcase-heading"
            className="mel-showcase-title"
          >
            Mga Serbisyong Akma sa Kalsada ng Pilipinas
          </h2>
          <p className="mel-showcase-subtitle">
            Designed for heavy traffic idling, monsoon floods, steep mountain inclines, and hot Philippine weather.
          </p>
        </div>

        {/* Filter Tabs Inspired by Reference Sheet 4 & 7 */}
        <div className="mel-showcase-tabs" role="tablist" aria-label="Service categories">
          {FILTER_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`mel-showcase-tab ${
                  isActive
                    ? 'mel-showcase-tab-active'
                    : 'mel-showcase-tab-idle'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Services Cards Grid Inspired by Reference Sheets 2, 3, 6 */}
        <div className="mel-showcase-grid">
          {filteredServices.map((service) => (
            <article
              key={service.id}
              className="mel-showcase-card group"
            >
              {/* Card Top Accent / Price Banner */}
              <div className="mel-showcase-card-body">
                <div className="mel-showcase-card-top">
                  <span className="mel-showcase-card-tag">
                    {service.categoryTag || 'Workshop Service'}
                  </span>
                  <span className="mel-showcase-card-duration">
                    <Clock className="w-3 h-3" aria-hidden="true" />
                    {service.durationInMinutes} mins
                  </span>
                </div>

                <h3 className="mel-showcase-card-title">
                  {service.name}
                </h3>

                {/* Price Display */}
                <div className="mel-showcase-card-price-box">
                  <span className="mel-showcase-card-price">
                    ₱{service.estimatedPriceInPhp.toLocaleString('en-PH')}
                  </span>
                  <span className="mel-showcase-card-price-sub">tantyang simula</span>
                </div>

                <p className="mel-showcase-card-desc">
                  {service.description}
                </p>
              </div>

              {/* Highlights & Inclusions */}
              <div className="mel-showcase-card-highlights">
                {service.idealForContext && (
                  <div className="mel-showcase-card-highlight-item">
                    <Car className="w-3.5 h-3.5 text-brand-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="mel-showcase-highlight-text text-2xs leading-snug">
                      <strong>Para sa:</strong> {service.idealForContext}
                    </span>
                  </div>
                )}
                {service.mileageInterval && (
                  <div className="mel-showcase-card-highlight-item-center">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-green shrink-0" aria-hidden="true" />
                    <span className="mel-showcase-highlight-text text-2xs">
                      <strong>Interval:</strong> {service.mileageInterval}
                    </span>
                  </div>
                )}
                <div className="mel-showcase-card-highlight-item-center">
                  <ShieldCheck className="w-3.5 h-3.5 text-brand-green shrink-0" aria-hidden="true" />
                  <span className="mel-showcase-highlight-text text-2xs font-medium">Walang downpayment · Pay after service</span>
                </div>
              </div>

              {/* Action Button */}
              <div className="mel-showcase-card-footer">
                <button
                  type="button"
                  onClick={() => handleChooseService(service)}
                  className="mel-showcase-card-btn"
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
