import React from 'react';
import { Banknote, Wrench, ShieldCheck, Gauge, Check } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

interface Pillar {
  icon: React.ReactNode;
  badge: string;
  title: string;
  description: string;
  checklist: string[];
}

const PILLARS: Pillar[] = [
  {
    icon: <Banknote className="w-6 h-6 text-[#f4581f]" aria-hidden="true" />,
    badge: 'Presyong Tapat',
    title: 'Walang Surprise Charges & Pay After Work',
    description:
      'Malinaw ang breakdown ng piyesa at labor bago simulan. Walang hidden fees o sapilitang upgrade. Bayaran lamang sa talyer pagkatapos ng test drive.',
    checklist: ['Upfront quote bago galawin ang sasakyan', 'GCash, Maya, at Cash accepted', 'Walang required advance deposit'],
  },
  {
    icon: <Wrench className="w-6 h-6 text-[#f4581f]" aria-hidden="true" />,
    badge: 'Master Technicians',
    title: 'Dalubhasang Mekaniko & OBD-II Diagnostics',
    description:
      'Certified technicians na kabisado ang Japanese at Asian car models (Toyota, Mitsubishi, Honda, Nissan, Isuzu, Hyundai, Suzuki). Walang hula-hula.',
    checklist: ['Digital OBD-II scanner health report', '15+ taon ng aktwal na repair experience', 'Pina-paliwanag sa may-ari bawat papalitan'],
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-[#f4581f]" aria-hidden="true" />,
    badge: 'Zero Singitan Bay',
    title: '1-Car, 1-Bay Concurrency Guarantee',
    description:
      'Kapag nag-book ka ng oras, nakareserba ang bay para sa iyong kotse. Pinangangalagaan ng aming slot reservation database—walang unahan at walang mahabang pila.',
    checklist: ['Naka-lock ang schedule para sa iyo', 'Mabilis na turnover at on-time release', 'Maluwag na customer waiting lounge'],
  },
  {
    icon: <Gauge className="w-6 h-6 text-[#f4581f]" aria-hidden="true" />,
    badge: 'Tropicalized Quality',
    title: 'Genuine OEM Parts & Extreme-Heat Fluids',
    description:
      'Gumagamit lamang ng de-kalidad at 100% genuine fluids at filters na matibay sa tropical 35°C+ summer heat at bumper-to-bumper city traffic.',
    checklist: ['Extreme-heat rated synthetic motor oils', 'OEM fit oil, air, and cabin filters', 'Underchassis rust and water seal protection'],
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why-us"
      aria-labelledby="why-choose-us-heading"
      className="motix-why-section"
    >
      <div className="motix-why-container">
        {/* Header */}
        <div className="motix-why-header">
          <span className="motix-why-badge">
            Bakit Kami Pinagkakatiwalaan
          </span>
          <h2
            id="why-choose-us-heading"
            className="motix-why-title"
          >
            Alagang Maaasahan sa Bawat Byahe
          </h2>
          <p className="motix-why-subtitle">
            Apat na haligi ng tapat, mabilis, at de-kalidad na serbisyo para sa iyong pamilya at sasakyan.
          </p>
        </div>

        {/* 4 Pillars Grid Inspired by Reference Sheets 3 & 4 */}
        <div className="motix-why-grid">
          {PILLARS.map((pillar, idx) => (
            <ScrollReveal
              key={idx}
              delayMs={idx * 90}
              animation="fade-up"
              className="motix-pillar-card group"
            >
              <div>
                <div className="motix-pillar-icon-box">
                  {pillar.icon}
                </div>
                <span className="motix-pillar-badge">
                  {pillar.badge}
                </span>
                <h3 className="motix-pillar-title">
                  {pillar.title}
                </h3>
                <p className="motix-pillar-desc">
                  {pillar.description}
                </p>
              </div>

              <div className="motix-pillar-checklist">
                {pillar.checklist.map((item, i) => (
                  <div key={i} className="motix-pillar-check-item">
                    <Check className="motix-pillar-check-icon" aria-hidden="true" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
