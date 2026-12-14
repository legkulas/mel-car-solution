import React from 'react';
import { Banknote, Wrench, Clock, Gauge, Check } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import { useLanguage } from '@/context/LanguageContext';

const PILLAR_ICONS = [
  <Banknote key="0" className="w-6 h-6 text-(--primary) transition-interactive" aria-hidden="true" />,
  <Wrench key="1" className="w-6 h-6 text-(--primary) transition-interactive" aria-hidden="true" />,
  <Clock key="2" className="w-6 h-6 text-(--primary) transition-interactive" aria-hidden="true" />,
  <Gauge key="3" className="w-6 h-6 text-(--primary) transition-interactive" aria-hidden="true" />,
];

export default function WhyChooseUs() {
  const { translations } = useLanguage();
  const t = translations.whyChooseUs;

  return (
    <section
      id="about"
      aria-labelledby="why-choose-us-heading"
      className="mel-why-section"
    >
      <div className="mel-why-container">
        {/* Header */}
        <div className="mel-why-header">
          <span className="mel-why-badge">
            {t.badge}
          </span>
          <h2
            id="why-choose-us-heading"
            className="mel-why-title"
          >
            {t.title}
          </h2>
          <p className="mel-why-subtitle">
            {t.subtitle}
          </p>
        </div>

        {/* 4 Pillars Grid Inspired by Reference Sheets 3 & 4 */}
        <div className="mel-why-grid">
          {t.pillars.map((pillar, idx) => (
            <ScrollReveal
              key={idx}
              delayMs={idx * 90}
              animation="fade-up"
              className="mel-pillar-card group"
            >
              <div className="mel-pillar-main">
                <div className="mel-pillar-icon-box">
                  {PILLAR_ICONS[idx]}
                </div>
                <span className="mel-pillar-badge">
                  {pillar.badge}
                </span>
                <h3 className="mel-pillar-title">
                  {pillar.title}
                </h3>
                <p className="mel-pillar-desc">
                  {pillar.description}
                </p>
              </div>

              <div className="mel-pillar-checklist">
                {pillar.checklist.map((item, i) => (
                  <div key={i} className="mel-pillar-check-item">
                    <Check className="mel-pillar-check-icon" aria-hidden="true" />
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
