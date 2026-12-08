'use client';

import React from 'react';
import Image from 'next/image';
import { AutomotiveService } from '@/types/booking';
import { CATALOG_AUTOMOTIVE_SERVICES } from './ServiceSelector';
import { ArrowRight, Phone, Calendar } from 'lucide-react';
import CopyPhoneNumberButton from './CopyPhoneNumberButton';
import ScrollReveal from './ScrollReveal';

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
    id: 'service-engine-overhaul',
    category: 'Major Engine • Overhaul',
    title: 'Engine Overhaul & General Rebuild',
    description:
      'Complete teardown, cylinder head gasket, piston ring replacement, valve seating, and precision block rebuild for engines with severe oil burning or power loss.',
    priceInPhp: 16500,
    durationMins: 120,
    imageUrl:
      'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'service-change-oil',
    category: 'Maintenance • Oil & Filter',
    title: 'Change Oil & 30-Point Safety PMS',
    description:
      'Engine flush, fresh high-grade synthetic/regular motor oil, genuine OEM filter replacement, fluid top-offs, and 30-point safety audit.',
    priceInPhp: 2200,
    durationMins: 45,
    imageUrl:
      'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'service-brake-repair-rotation',
    category: 'Brakes • Tires • Safety',
    title: 'Brake Repair & Wheel Rotation',
    description:
      'Pad & shoe replacement, caliper lubrication, fluid bleeding, computerized wheel balancing, and 4-wheel rotation for safe stopping power.',
    priceInPhp: 2400,
    durationMins: 60,
    imageUrl:
      'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'service-underchassis',
    category: 'Suspension • Steering',
    title: 'Underchassis Repair & Kalampag Elimination',
    description:
      'Replacement of tie rod ends, ball joints, rack ends, suspension bushings, stabilizer links, and shock absorbers for high-pothole city roads.',
    priceInPhp: 3200,
    durationMins: 90,
    imageUrl:
      'https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'service-scan',
    category: 'Diagnostics • OBD-II Scan',
    title: 'OBD-II Computer Scan & Sensor Diagnostics',
    description:
      'Digital scanner readout of Check Engine, ABS, SRS airbag, and AT/CVT fault codes, freeze-frame inspection, and fault code resetting.',
    priceInPhp: 750,
    durationMins: 30,
    imageUrl:
      'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'service-painting-body',
    category: 'Body Work • Paint & Collision',
    title: 'Painting & Collision Body Repair',
    description:
      'Dent pulling (PDR & panel beating), scratch & collision repair, anti-rust primer coat, polyurethane oven-baked automotive painting, and mirror buffing.',
    priceInPhp: 3500,
    durationMins: 120,
    imageUrl:
      'https://images.unsplash.com/photo-1625047509168-a7026f36de04?auto=format&fit=crop&w=600&q=80',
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
      className="motix-services-section"
    >
      <div className="motix-services-container">
        {/* Split Grid Inspired by MOTIX */}
        <div className="motix-services-grid">

          {/* Left Column: Heading & Subtitle (Sticky on Desktop) */}
          <ScrollReveal animation="slide-left" className="motix-services-aside">
            <h2
              id="services-heading"
              className="motix-services-heading"
            >
              Our Services
            </h2>
            <p className="motix-services-desc">
              Our mechanics quickly diagnose and fix engine, brake, and suspension issues using proper tools. Guaranteed 1-car, 1-bay reservation!
            </p>

            <div className="motix-services-aside-actions">
              <a
                href="#booking-wizard"
                className="motix-services-reserve-btn"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Reserve a Service Bay</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <div className="motix-services-contact-row">
                <div className="motix-services-contact-item">
                  <Phone className="w-3.5 h-3.5 text-[#f4581f] shrink-0" aria-hidden="true" />
                  <span>Tanong bago mag-book?</span>
                </div>
                <div className="motix-services-contact-item">
                  <a
                    href="tel:09063598012"
                    className="motix-services-phone-link"
                  >
                    0906-359-8012
                  </a>
                  <CopyPhoneNumberButton phoneNumber="0906-359-8012" variant="badge" />
                </div>
                <span className="text-slate-400 select-none">/</span>
                <div className="motix-services-contact-item">
                  <a
                    href="tel:09332610344"
                    className="motix-services-phone-link"
                  >
                    0933-261-0344
                  </a>
                  <CopyPhoneNumberButton phoneNumber="0933-261-0344" variant="badge" />
                </div>
              </div>
            </div>

            {/* Complete Services Offered Pill Cloud */}
            <div className="motix-services-cloud-box">
              <span className="motix-services-cloud-label">
                Services Offered / Kumpletong Serbisyo:
              </span>
              <div className="motix-services-cloud-pills">
                {[
                  'Engine Overhaul',
                  'Change Oil',
                  'Tune Up',
                  'Heavy PMS',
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
                    className="motix-services-cloud-pill"
                  >
                    ✓ {svc}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column: Stacked Horizontal Service Cards with Photos */}
          <div className="motix-services-cards-list">
            {MOTIX_DISPLAY_SERVICES.map((item, index) => (
              <ScrollReveal
                key={item.id}
                delayMs={index * 70}
                animation="fade-up"
                as="article"
                className="motix-service-card group"
              >
                {/* Text Content */}
                <div className="motix-service-card-body">
                  <span className="motix-service-card-category">
                    {item.category}
                  </span>
                  <h3 className="motix-service-card-title">
                    {item.title}
                  </h3>
                  <p className="motix-service-card-desc">
                    {item.description}
                  </p>

                  <div className="motix-service-card-meta">
                    <span className="motix-service-card-price">
                      ₱{item.priceInPhp.toLocaleString('en-PH')}
                    </span>
                    <span className="motix-service-card-separator">·</span>
                    <span className="motix-service-card-duration">
                      ⏱️ {item.durationMins} mins
                    </span>
                    <span className="motix-service-card-separator">·</span>
                    <button
                      type="button"
                      onClick={() => handleServiceClick(item.id)}
                      className="motix-service-card-book-btn"
                    >
                      <span>Book This Bay</span>
                      <ArrowRight className="motix-service-card-book-icon" />
                    </button>
                  </div>
                </div>

                {/* Right Image Thumbnail Matching MOTIX */}
                <div className="motix-service-card-thumbnail">
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    className="motix-service-card-img"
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
