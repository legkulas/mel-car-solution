'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowRight, Calendar } from 'lucide-react';
import { useParallax } from '@/hooks/useParallax';

interface MelHeroProps {
  onOpenBookingModal?: (options?: { serviceId?: string; step: number }) => void;
}

export default function MelHero({ onOpenBookingModal }: MelHeroProps = {}) {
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
      {/* Background Hero Image with GPU Parallax */}
      <div className="mel-hero-bg-wrapper">
        <div
          ref={parallaxBgRef}
          className="mel-hero-parallax-element"
        >
          <Image
            src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1800&q=85"
            alt="Professional automotive technician inspecting vehicle underchassis on hydraulic hoist"
            fill
            sizes="100vw"
            priority
            className="object-cover object-center"
          />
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
            Your Local Auto Repair Workshop
          </h1>

          {/* Subtitle */}
          <p className="mel-hero-subtitle">
            Our certified mechanics quickly diagnose and fix engine, brake, and flood issues using proper tools. Pribadong 1-car garage—<strong>walang singitan, walang kasabay</strong>.
          </p>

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
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>Magpa-schedule kay Kuya Mel!</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Interactive Scroll Down Prompt */}
      <div className="mel-hero-scroll-prompt">
        <a
          href="#services"
          className="mel-hero-scroll-link group"
          aria-label="Scroll down to automotive services"
        >
          <span className="mel-hero-scroll-label">
            Scroll to Explore
          </span>
          <div className="mel-hero-scroll-mouse">
            <div className="mel-hero-scroll-wheel" />
          </div>
        </a>
      </div>
    </section>
  );
}
