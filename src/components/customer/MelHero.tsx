'use client';

import React from 'react';
import { ArrowRight, Calendar } from 'lucide-react';
import { useParallax } from '@/hooks/useParallax';
import { useLanguage } from '@/context/LanguageContext';
import { useGarageStatus } from '@/context/GarageStatusContext';

interface MelHeroProps {
  onOpenBookingModal?: (options?: { serviceId?: string; step: number }) => void;
}

export default function MelHero({ onOpenBookingModal }: MelHeroProps = {}) {
  const { translations } = useLanguage();
  const { garageStatus } = useGarageStatus();
  const parallaxBgRef = useParallax<HTMLDivElement>({
    speed: 0.35,
    maxOffset: 160,
    direction: 'down',
    scale: 1.18,
  });

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="mel-hero-section"
    >
      {/* Background Hero Media with GPU Parallax & Video Integration */}
      <div className="mel-hero-bg-wrapper">
        <div
          ref={parallaxBgRef}
          className="mel-hero-parallax-element"
        >
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster="/images/services/kuya-mel-obd2-diagnostics.webp"
            className="mel-hero-video absolute inset-0 w-full h-full object-cover object-center"
            aria-hidden="true"
          >
            <source src="/videos/kuya-mel-obd2-loop.mp4" type="video/mp4" />
            {/* Fallback image if HTML5 video is unsupported */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/services/kuya-mel-obd2-diagnostics.webp"
              alt="Kuya Mel, authentic Filipino automotive mechanic, operating a digital OBD-II diagnostic scanner in his auto shop"
              className="mel-hero-fallback-img absolute inset-0 w-full h-full object-cover object-center"
            />
          </video>
          {/* Dark High-Contrast Gradient Overlay Inspired by Mel */}
          <div className="mel-hero-overlay" />
        </div>
      </div>

      {/* Hero Content Container */}
      <div className="mel-hero-container">
        <div className="mel-hero-text-stack">
          {/* Main Title */}
          <h1
            id="hero-heading"
            className="mel-hero-heading"
          >
            {translations.hero.title}
          </h1>

          {/* Subtitle */}
          <p className="mel-hero-subtitle">
            {translations.hero.subtitle}
          </p>

          {/* Kuya Mel Live Workshop Status Badge */}
          <div className="mel-hero-status-badge-container">
            <span
              className={`mel-hero-status-badge mel-hero-status-badge-${garageStatus}`}
              role="status"
              aria-live="polite"
            >
              <span
                className={`mel-hero-status-indicator-dot mel-hero-status-indicator-dot-${garageStatus}`}
                aria-hidden="true"
              />
              <span>
                {garageStatus === 'open' && translations.hero.statusBadgeOpen}
                {garageStatus === 'lunch_pause' && translations.hero.statusBadgeLunch}
                {garageStatus === 'day_closed' && translations.hero.statusBadgeClosed}
              </span>
            </span>
          </div>

          {/* CTA with Unified Transitions */}
          <div className="mel-hero-cta-group">
            <a
              href="#"
              onClick={(e) => {
                if (onOpenBookingModal) {
                  e.preventDefault();
                  onOpenBookingModal({ step: 1 });
                }
              }}
              className="mel-hero-cta-primary"
            >
              <Calendar className="mel-hero-cta-icon w-4 h-4" aria-hidden="true" />
              <span>{translations.hero.ctaBook}</span>
              <ArrowRight className="mel-hero-cta-arrow w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Interactive Scroll Down Prompt */}
      <div className="mel-hero-scroll-prompt">
        <a
          href="#services"
          className="mel-hero-scroll-link group"
          aria-label={translations.hero.scrollPrompt}
        >
          <span className="mel-hero-scroll-label">
            {translations.hero.scrollPrompt}
          </span>
          <div className="mel-hero-scroll-mouse">
            <div className="mel-hero-scroll-wheel" />
          </div>
        </a>
      </div>
    </section>
  );
}
