'use client';

import React from 'react';
import Image from 'next/image';
import { AutomotiveService } from '@/types/booking';
import { CATALOG_AUTOMOTIVE_SERVICES } from './ServiceSelector';
import { ArrowRight, Calendar } from 'lucide-react';
import CopyPhoneNumberButton from './CopyPhoneNumberButton';
import ScrollReveal from './ScrollReveal';
import { useLanguage } from '@/context/LanguageContext';

interface MelServicesSectionProps {
  onSelectService?: (service: AutomotiveService) => void;
  onOpenBookingModal?: (options: { serviceId?: string; step: number }) => void;
}

interface ServiceDisplayItem {
  id: string;
  category: string;
  title: string;
  description: string;
  priceInPhp: number;
  durationMins: number;
  imageUrl: string;
  imageAlt: string;
}

const Mel_DISPLAY_SERVICES: ServiceDisplayItem[] = [
  {
    id: 'service-heavy-pms',
    category: 'Milestone Maintenance • Comprehensive PMS',
    title: 'Heavy PMS & Multi-Point Inspection',
    description:
      'Major periodic maintenance: complete fluids flush (brake, coolant, gear oil), all filters, belts inspection, spark plugs, and underchassis retorque.',
    priceInPhp: 5200,
    durationMins: 120,
    imageUrl: '/images/services/kuya-mel-pms-inspection.webp',
    imageAlt: 'Kuya Mel with an LED inspection light and clipboard examining an SUV engine bay fluid levels and belts in his neighborhood talyer',
  },
  {
    id: 'service-engine-overhaul',
    category: 'Major Engine • Overhaul',
    title: 'Engine Overhaul & General Rebuild',
    description:
      'Complete teardown, cylinder head gasket, piston ring replacement, valve seating, and precision block rebuild for engines with severe oil burning or power loss.',
    priceInPhp: 16500,
    durationMins: 120,
    imageUrl: '/images/services/kuya-mel-engine-overhaul.webp',
    imageAlt: 'Kuya Mel using a calibrated torque wrench on an exposed cylinder head during an engine overhaul in his local Filipino workshop',
  },
  {
    id: 'service-change-oil',
    category: 'Maintenance • Oil & Filter',
    title: 'Change Oil & 30-Point Safety PMS',
    description:
      'Engine flush, fresh high-grade synthetic/regular motor oil, genuine OEM filter replacement, fluid top-offs, and 30-point safety audit.',
    priceInPhp: 2200,
    durationMins: 45,
    imageUrl: '/images/services/kuya-mel-change-oil.webp',
    imageAlt: 'Kuya Mel pouring fresh golden synthetic motor oil through a clean funnel during a 30-point safety PMS at his local garage',
  },
  {
    id: 'service-brake-repair-rotation',
    category: 'Brakes • Tires • Safety',
    title: 'Brake Repair & Wheel Rotation',
    description:
      'Pad & shoe replacement, caliper lubrication, fluid bleeding, computerized wheel balancing, and 4-wheel rotation for safe stopping power.',
    priceInPhp: 2400,
    durationMins: 60,
    imageUrl: '/images/services/kuya-mel-brake-repair.webp',
    imageAlt: 'Kuya Mel inspecting a disc brake rotor and caliper assembly on a car raised on jack stands in his authentic talyer',
  },
  {
    id: 'service-underchassis',
    category: 'Suspension • Steering',
    title: 'Underchassis Repair & Kalampag Elimination',
    description:
      'Replacement of tie rod ends, ball joints, rack ends, suspension bushings, stabilizer links, and shock absorbers for high-pothole city roads.',
    priceInPhp: 3200,
    durationMins: 90,
    imageUrl: '/images/services/kuya-mel-underchassis-repair.webp',
    imageAlt: 'Kuya Mel using a work lamp to inspect suspension control arms and bushings under a car to fix kalampag in his local shop',
  },
  {
    id: 'service-scan',
    category: 'Diagnostics • OBD-II Scan',
    title: 'OBD-II Computer Scan & Sensor Diagnostics',
    description:
      'Digital scanner readout of Check Engine, ABS, SRS airbag, and AT/CVT fault codes, freeze-frame inspection, and fault code resetting.',
    priceInPhp: 750,
    durationMins: 30,
    imageUrl: '/images/services/kuya-mel-obd2-diagnostics.webp',
    imageAlt: 'Kuya Mel seated in a vehicle operating a rugged touchscreen OBD-II diagnostic scanner in his open-air neighborhood garage',
  },
  {
    id: 'service-painting-body',
    category: 'Body Work • Paint & Collision',
    title: 'Painting & Collision Body Repair',
    description:
      'Dent pulling (PDR & panel beating), scratch & collision repair, anti-rust primer coat, polyurethane oven-baked automotive painting, and mirror buffing.',
    priceInPhp: 3500,
    durationMins: 120,
    imageUrl: '/images/services/kuya-mel-body-paint-repair.webp',
    imageAlt: 'Kuya Mel inspecting the mirror-like glossy clear coat on a freshly painted car door panel in his local auto body shop',
  },
];

export default function MelServicesSection({
  onSelectService,
  onOpenBookingModal,
}: MelServicesSectionProps) {
  const { translations } = useLanguage();
  const t = translations.servicesSection;

  const handleReserveButtonClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const defaultService = CATALOG_AUTOMOTIVE_SERVICES[0];
    if (defaultService && onSelectService) {
      onSelectService(defaultService);
    }
    if (onOpenBookingModal) {
      onOpenBookingModal({
        serviceId: defaultService?.id || 'service-heavy-pms',
        step: 1,
      });
    }
  };

  const handleServiceCardBookClick = (serviceId: string) => {
    const matchedService = CATALOG_AUTOMOTIVE_SERVICES.find((s) => s.id === serviceId);
    if (matchedService && onSelectService) {
      onSelectService(matchedService);
    }
    if (onOpenBookingModal) {
      onOpenBookingModal({
        serviceId,
        step: 2,
      });
    }
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="mel-services-section"
    >
      <div className="mel-services-container">
        {/* Split Grid Inspired by Mel */}
        <div className="mel-services-grid">

          {/* Left Column: Heading & Subtitle (Sticky on Desktop) */}
          <ScrollReveal animation="slide-left" className="mel-services-aside">
            <h2
              id="services-heading"
              className="mel-services-heading"
            >
              {t.heading}
            </h2>
            <p className="mel-services-desc">
              {t.desc}
            </p>

            <div className="mel-services-aside-actions">
              <button
                type="button"
                onClick={handleReserveButtonClick}
                className="mel-services-reserve-btn"
                suppressHydrationWarning
              >
                <Calendar className="mel-services-reserve-icon w-4 h-4" aria-hidden="true" />
                <span>{t.reserveCta}</span>
                <ArrowRight className="mel-services-reserve-arrow w-4 h-4" aria-hidden="true" />
              </button>

              <div className="mel-services-contact-row">
                <div className="mel-services-contact-item">
                  <Image
                    src="/smartphone.svg"
                    alt=""
                    width={14}
                    height={14}
                    className="mel-services-phone-icon"
                    aria-hidden="true"
                  />
                  <span>{t.questionBeforeBook}</span>
                </div>
                <div className="mel-services-contact-item">
                  <a
                    href="tel:+639063598012"
                    className="mel-services-phone-link"
                  >
                    +63 906 359 8012
                  </a>
                  <CopyPhoneNumberButton phoneNumber="+63 906 359 8012" variant="badge" />
                </div>
                <span className="mel-services-phone-separator text-slate-400 select-none">/</span>
                <div className="mel-services-contact-item">
                  <a
                    href="tel:+639332610344"
                    className="mel-services-phone-link"
                  >
                    +63 933 261 0344
                  </a>
                  <CopyPhoneNumberButton phoneNumber="+63 933 261 0344" variant="badge" />
                </div>
              </div>
            </div>

            {/* Complete Services Offered Pill Cloud */}
            <div className="mel-services-cloud-box">
              <span className="mel-services-cloud-label">
                {t.offeredCloudLabel}
              </span>
              <div className="mel-services-cloud-pills">
                {[
                  'Heavy PMS',
                  'Engine Overhaul',
                  'Change Oil',
                  'Tune Up',
                  'Clutch Repair',
                  'Brake Repair & Wheel Rotation',
                  'Brake Clearing',
                  'Engine Diagnose',
                  'Electrical',
                  'Under Chassis',
                  'EPS Repair',
                  'Scan',
                  'ECU Repair',
                  'Painting & Body Repair',
                ].map((svc) => (
                  <span
                    key={svc}
                    className="mel-services-cloud-pill"
                  >
                    ✓ {svc}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column: Stacked Horizontal Service Cards with Photos */}
          <div className="mel-services-cards-list">
            {Mel_DISPLAY_SERVICES.map((item, index) => (
              <ScrollReveal
                key={item.id}
                delayMs={index * 70}
                animation="fade-up"
                as="article"
                className="mel-service-card group"
              >
                {/* Text Content */}
                <div className="mel-service-card-body">
                  <span className="mel-service-card-category">
                    {item.category}
                  </span>
                  <h3 className="mel-service-card-title">
                    {item.title}
                  </h3>
                  <p className="mel-service-card-desc">
                    {item.description}
                  </p>

                  <div className="mel-service-card-meta">
                    <button
                      type="button"
                      onClick={() => handleServiceCardBookClick(item.id)}
                      className="mel-service-card-book-btn"
                      aria-label={t.bookServiceAria(item.title)}
                      suppressHydrationWarning
                    >
                      <span>{t.bookServiceBtn}</span>
                      <ArrowRight className="mel-service-card-book-icon" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Right Image Thumbnail Matching Mel */}
                <div className="mel-service-card-thumbnail">
                  <Image
                    src={item.imageUrl}
                    alt={item.imageAlt || item.title}
                    fill
                    sizes="(max-width: 640px) calc(100vw - 3.5rem), 176px"
                    className="mel-service-card-img"
                  />
                </div>
              </ScrollReveal>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
