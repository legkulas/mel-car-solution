'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import MotixTopBar from '@/components/customer/MotixTopBar';
import MotixHeader from '@/components/customer/MotixHeader';
import MotixHero from '@/components/customer/MotixHero';
import MotixCustomerProof from '@/components/customer/MotixCustomerProof';
import MotixServicesSection from '@/components/customer/MotixServicesSection';
import BrandTicker from '@/components/customer/BrandTicker';
import BookingWizard from '@/components/customer/BookingWizard';
import WhyChooseUs from '@/components/customer/WhyChooseUs';
import TestimonialsSection from '@/components/customer/TestimonialsSection';
import FaqSection from '@/components/customer/FaqSection';
import WorkshopLocationSection from '@/components/customer/WorkshopLocationSection';
import ScrollReveal from '@/components/customer/ScrollReveal';
import ScrollToTopButton from '@/components/customer/ScrollToTopButton';
import CopyPhoneNumberButton from '@/components/customer/CopyPhoneNumberButton';
import { AutomotiveService } from '@/types/booking';
import { Phone, Clock, MapPin } from 'lucide-react';

export default function Home() {
  const [selectedServiceId, setSelectedServiceId] = useState<string | undefined>(undefined);

  const handleSelectServiceFromShowcase = (service: AutomotiveService) => {
    setSelectedServiceId(service.id);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 flex flex-col justify-between font-sans">
      {/* 1. Top Red Announcement Bar (MOTIX Top Bar) */}
      <MotixTopBar />

      {/* 2. Main White Navigation Header (MOTIX Header) */}
      <MotixHeader />

      {/* Main Content Landmarks */}
      <main id="main-content" role="main" className="flex-1 scroll-mt-24">
        {/* 3. Hero Section (MOTIX Hero with dark workshop photo, dual CTAs, & Trustpilot/Google badges) */}
        <MotixHero />

        {/* 4. Social Proof & Customer Satisfaction Banner (MOTIX 2-Column Sub-Hero) */}
        <ScrollReveal>
          <MotixCustomerProof />
        </ScrollReveal>

        {/* 5. Supported Vehicle Brands Ticker (Toyota, Mitsubishi, Honda, Nissan, Isuzu, Hyundai, Suzuki, Ford) */}
        <ScrollReveal delayMs={100}>
          <BrandTicker />
        </ScrollReveal>

        {/* 6. "Our Services" Split 2-Column Section with Horizontal Cards & Photos (MOTIX Services Layout) */}
        <ScrollReveal>
          <MotixServicesSection onSelectService={handleSelectServiceFromShowcase} />
        </ScrollReveal>

        {/* 7. Interactive 1-Car, 1-Bay Reservation Flow */}
        <ScrollReveal>
          <section
            id="booking-wizard"
            aria-label="Appointment reservation tool"
            className="max-w-5xl mx-auto px-4 sm:px-6 w-full py-12 scroll-mt-24"
          >
            <div className="text-center max-w-xl mx-auto mb-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#f4581f] bg-[#fff3ed] px-3 py-1 rounded-full border border-[#fed5c2]">
                Guaranteed 1-Car, 1-Bay Reservation
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-950 mt-2">
                Pumili ng Araw at Oras ng Pagbisita
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
                Real-time slot lockout · Walang singitan, walang mahabang pila sa talyer
              </p>
            </div>

            <BookingWizard initialServiceId={selectedServiceId} />
          </section>
        </ScrollReveal>

        {/* 8. 4 Core Pillars: Why Choose Us */}
        <ScrollReveal>
          <section id="about" className="scroll-mt-24">
            <WhyChooseUs />
          </section>
        </ScrollReveal>

        {/* 9. Verified Customer Testimonials with Philippine Vehicles */}
        <ScrollReveal>
          <TestimonialsSection />
        </ScrollReveal>

        {/* 10. Frequently Asked Questions (FAQ Accordion) */}
        <ScrollReveal>
          <FaqSection />
        </ScrollReveal>

        {/* 11. Workshop Location, Operating Hours & Directions */}
        <ScrollReveal>
          <section id="contact" className="scroll-mt-24">
            <WorkshopLocationSection />
          </section>
        </ScrollReveal>
      </main>

      {/* 12. Footer Landmark */}
      <footer role="contentinfo" className="bg-slate-950 text-white border-t border-slate-800 py-12 text-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 pb-8 border-b border-slate-800">
            {/* Col 1: Brand & Logo */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-slate-700 bg-black shrink-0">
                  <Image
                    src="/logo.jpg"
                    alt="Mel Gives Car Solution emblem"
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <span className="font-black text-white text-base block leading-tight">
                    Mel Gives Car Solution
                  </span>
                  <span className="text-[11px] text-[#f4581f] font-medium">
                    Talyer & Maintenance Hub
                  </span>
                </div>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed">
                Tapat na serbisyo para sa bawat motorista. 1-car, 1-bay guaranteed reservation na may malinaw na presyo at walang singitan.
              </p>
            </div>

            {/* Col 2: Services Quick Links */}
            <div>
              <h3 className="font-extrabold text-white text-xs uppercase tracking-wider mb-3">
                Mga Serbisyo
              </h3>
              <ul className="space-y-1.5 text-slate-400 text-xs">
                <li><a href="#services" className="hover:text-[#f4581f] transition-interactive">Engine Overhaul & Tune Up</a></li>
                <li><a href="#services" className="hover:text-[#f4581f] transition-interactive">Change Oil & Heavy PMS</a></li>
                <li><a href="#services" className="hover:text-[#f4581f] transition-interactive">Brake Repair & Wheel Rotation</a></li>
                <li><a href="#services" className="hover:text-[#f4581f] transition-interactive">Brake Clearing & Resurfacing</a></li>
                <li><a href="#services" className="hover:text-[#f4581f] transition-interactive">Clutch Repair & Overhaul</a></li>
                <li><a href="#services" className="hover:text-[#f4581f] transition-interactive">Underchassis & EPS Repair</a></li>
                <li><a href="#services" className="hover:text-[#f4581f] transition-interactive">OBD-II Scan & ECU Repair</a></li>
                <li><a href="#services" className="hover:text-[#f4581f] transition-interactive">Auto Electrical & Wiring</a></li>
                <li><a href="#services" className="hover:text-[#f4581f] transition-interactive">Painting & Body Repair</a></li>
              </ul>
            </div>

            {/* Col 3: Popular Philippine Vehicles */}
            <div>
              <h3 className="font-extrabold text-white text-xs uppercase tracking-wider mb-3">
                Sasakyang Kinukumpuni
              </h3>
              <p className="text-slate-400 text-xs leading-relaxed mb-2">
                Specialized sa popular passenger and commercial fleet models:
              </p>
              <div className="flex flex-wrap gap-1.5 text-[10px] font-bold text-slate-300">
                <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700">Toyota Vios / Fortuner / Innova</span>
                <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700">Mitsubishi Mirage / Montero / Xpander</span>
                <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700">Honda City / CR-V / Civic</span>
                <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700">Nissan Navara / Terra</span>
                <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700">Isuzu D-Max / mu-X</span>
                <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700">Suzuki Ertiga / Dzire</span>
              </div>
            </div>

            {/* Col 4: Contact & Hours */}
            <div>
              <h3 className="font-extrabold text-white text-xs uppercase tracking-wider mb-3">
                Makipag-ugnayan
              </h3>
              <div className="space-y-2 text-slate-400 text-xs">
                <div className="flex items-center gap-2 flex-wrap">
                  <Phone className="w-3.5 h-3.5 text-[#f4581f] shrink-0" aria-hidden="true" />
                  <div className="inline-flex items-center gap-1">
                    <a href="tel:09063598012" className="hover:text-white font-bold text-slate-300 transition-interactive">
                      0906 359 8012
                    </a>
                    <CopyPhoneNumberButton
                      phoneNumber="0906-359-8012"
                      variant="ghost"
                      size="xs"
                      accessibleLabel="Copy 0906-359-8012 footer contact"
                    />
                  </div>
                  <span className="text-slate-600">/</span>
                  <div className="inline-flex items-center gap-1">
                    <a href="tel:09332610344" className="hover:text-white font-bold text-slate-300 transition-interactive">
                      0933 261 0344
                    </a>
                    <CopyPhoneNumberButton
                      phoneNumber="0933-261-0344"
                      variant="ghost"
                      size="xs"
                      accessibleLabel="Copy 0933-261-0344 footer contact"
                    />
                  </div>
                </div>
                <p className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#f4581f]" aria-hidden="true" />
                  <span>Lunes–Sabado: 8:00 AM – 5:00 PM</span>
                </p>
                <p className="flex items-start gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#f4581f] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Service Road, Metro Manila (Accessible via SLEX / NLEX)</span>
                </p>
                <div className="pt-2">
                  <span className="inline-block text-[10px] font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-800 px-2 py-0.5 rounded">
                    💳 GCash · Maya · Bank Transfer · Cash
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Copyright & Bottom Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-500 text-[11px]">
            <p>© {new Date().getFullYear()} Mel Gives Car Solution. All rights reserved. Built for Filipino drivers.</p>
            <div className="flex items-center gap-4">
              <Link href="/dashboard" className="hover:text-[#f4581f] transition-interactive">
                Mechanic Portal Login
              </Link>
              <span>·</span>
              <a href="#main-content" className="hover:text-[#f4581f] transition-interactive">
                Bumalik sa Taas ↑
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* 13. Floating Scroll-to-Top Button */}
      <ScrollToTopButton />
    </div>
  );
}
