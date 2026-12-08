'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowRight, Star, ShieldCheck, Calendar } from 'lucide-react';
import { useParallax } from '@/hooks/useParallax';

export default function MotixHero() {
  const parallaxBgRef = useParallax<HTMLDivElement>({
    speed: 0.35,
    maxOffset: 160,
    direction: 'down',
    scale: 1.18,
  });

  const parallaxBadgesRef = useParallax<HTMLDivElement>({
    speed: 0.12,
    maxOffset: 45,
    direction: 'up',
  });

  return (
    <section
      aria-labelledby="hero-heading"
      className="motix-hero-section"
    >
      {/* Background Hero Image with GPU Parallax */}
      <div className="motix-hero-bg-wrapper">
        <div
          ref={parallaxBgRef}
          className="motix-hero-parallax-element"
        >
          <Image
            src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1800&q=85"
            alt="Professional automotive technician inspecting vehicle underchassis on hydraulic hoist"
            fill
            priority
            className="object-cover object-center"
          />
          {/* Dark High-Contrast Gradient Overlay Inspired by MOTIX */}
          <div className="motix-hero-overlay" />
        </div>
      </div>

      {/* Hero Content Container */}
      <div className="motix-hero-container">
        <div className="motix-hero-text-stack">
          {/* Main Title */}
          <h1
            id="hero-heading"
            className="motix-hero-heading"
          >
            Your Local Auto Repair Workshop
          </h1>

          {/* Subtitle */}
          <p className="motix-hero-subtitle">
            Our certified mechanics quickly diagnose and fix engine, brake, and flood issues using proper tools. Guaranteed 1-car, 1-bay reservation—<strong>walang singitan, walang mahabang pila</strong>.
          </p>

          {/* Dual CTAs Matching MOTIX Layout with Unified Transitions */}
          <div className="motix-hero-cta-group">
            <a
              href="#booking-wizard"
              className="motix-hero-cta-primary"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>Mag-book ng Bay Slot</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href="#services"
              className="motix-hero-cta-secondary"
            >
              <span>Get a Quote / Presyo</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          {/* Dual Trust Badges Inspired by MOTIX (Trustpilot & Google / Slot Guarantee) */}
          <div
            ref={parallaxBadgesRef}
            className="motix-hero-trust-bar"
          >
            {/* Trustpilot / Customer Trust Badge */}
            <div className="motix-hero-trust-card">
              <div className="motix-hero-trust-header">
                <span className="text-emerald-400 text-base">★</span>
                <span>Trustpilot</span>
              </div>
              <div className="motix-hero-trust-stars">
                <div className="flex text-amber-400" aria-hidden="true">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>
                <span className="motix-hero-trust-score">4.9 out of 5</span>
              </div>
            </div>

            {/* Google / Concurrency Bay Guarantee Badge */}
            <div className="motix-hero-trust-card">
              <div className="motix-hero-trust-header">
                <ShieldCheck className="w-4 h-4 text-[#f4581f]" aria-hidden="true" />
                <span>Google Verified Reviews</span>
              </div>
              <div className="motix-hero-trust-stars">
                <div className="flex text-amber-400" aria-hidden="true">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>
                <span className="motix-hero-trust-score">4.9 out of 5 (1,800+ Drivers)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Scroll Down Prompt */}
      <div className="motix-hero-scroll-prompt">
        <a
          href="#services"
          className="motix-hero-scroll-link group"
          aria-label="Scroll down to automotive services"
        >
          <span className="motix-hero-scroll-label">
            Scroll to Explore
          </span>
          <div className="motix-hero-scroll-mouse">
            <div className="motix-hero-scroll-wheel" />
          </div>
        </a>
      </div>
    </section>
  );
}
