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
      className="relative min-h-[580px] sm:min-h-[640px] flex items-center bg-slate-950 text-white overflow-hidden"
    >
      {/* Background Hero Image with GPU Parallax */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div
          ref={parallaxBgRef}
          className="absolute -inset-y-16 inset-x-0 will-change-transform scale-110"
        >
          <Image
            src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1800&q=85"
            alt="Professional automotive technician inspecting vehicle underchassis on hydraulic hoist"
            fill
            priority
            className="object-cover object-center"
          />
          {/* Dark High-Contrast Gradient Overlay Inspired by MOTIX */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/80 to-black/40" />
        </div>
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 w-full">
        <div className="max-w-2xl space-y-6">
          {/* Main Title */}
          <h1
            id="hero-heading"
            className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.12]"
          >
            Your Local Auto Repair Workshop
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base md:text-lg text-slate-200 font-medium leading-relaxed max-w-xl">
            Our certified mechanics quickly diagnose and fix engine, brake, and flood issues using proper tools. Guaranteed 1-car, 1-bay reservation—<strong>walang singitan, walang mahabang pila</strong>.
          </p>

          {/* Dual CTAs Matching MOTIX Layout with Unified Transitions */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#booking-wizard"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#f4581f] hover:bg-[#dc450e] active:bg-[#c43c0c] text-white font-extrabold text-sm shadow-lg shadow-[#f4581f]/30 transition-interactive cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>Mag-book ng Bay Slot</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href="#services"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-black/40 hover:bg-black/60 text-white border-2 border-white/80 hover:border-white font-extrabold text-sm transition-interactive backdrop-blur-xs cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Get a Quote / Presyo</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          {/* Dual Trust Badges Inspired by MOTIX (Trustpilot & Google / Slot Guarantee) */}
          <div
            ref={parallaxBadgesRef}
            className="pt-6 border-t border-white/20 flex flex-wrap items-center gap-6 sm:gap-10 text-xs will-change-transform"
          >
            {/* Trustpilot / Customer Trust Badge */}
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 font-black text-white text-sm">
                <span className="text-emerald-400 text-base">★</span>
                <span>Trustpilot</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="flex text-amber-400" aria-hidden="true">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>
                <span className="font-bold text-slate-300 text-[11px]">4.9 out of 5</span>
              </div>
            </div>

            {/* Google / Concurrency Bay Guarantee Badge */}
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 font-black text-white text-sm">
                <ShieldCheck className="w-4 h-4 text-[#f4581f]" aria-hidden="true" />
                <span>Google Verified Reviews</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="flex text-amber-400" aria-hidden="true">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>
                <span className="font-bold text-slate-300 text-[11px]">4.9 out of 5 (1,800+ Drivers)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Scroll Down Prompt */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center text-white/75 hover:text-white transition-interactive">
        <a
          href="#services"
          className="flex flex-col items-center gap-1 group focus:outline-none"
          aria-label="Scroll down to automotive services"
        >
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-300 group-hover:text-[#f4581f] transition-interactive">
            Scroll to Explore
          </span>
          <div className="w-5 h-8 rounded-full border-2 border-white/40 group-hover:border-[#f4581f] flex items-start justify-center p-1 transition-interactive">
            <div className="w-1.5 h-2 bg-[#f4581f] rounded-full animate-scroll-bounce" />
          </div>
        </a>
      </div>
    </section>
  );
}
