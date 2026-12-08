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
import ScrollProgressBar from '@/components/customer/ScrollProgressBar';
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
    <div className="motix-page-root">
      {/* 0. Top Interactive Scroll Progress Bar */}
      <ScrollProgressBar />

      {/* 1. Top Red Announcement Bar (MOTIX Top Bar) */}
      <MotixTopBar />

      {/* 2. Main White Navigation Header (MOTIX Header) */}
      <MotixHeader />

      {/* Main Content Landmarks */}
      <main id="main-content" role="main" className="motix-main-content">
        {/* 3. Hero Section (MOTIX Hero with dark workshop photo, dual CTAs, & Trustpilot/Google badges) */}
        <MotixHero />

        {/* 4. Social Proof & Customer Satisfaction Banner (MOTIX 2-Column Sub-Hero) */}
        <MotixCustomerProof />

        {/* 5. Supported Vehicle Brands Ticker (Toyota, Mitsubishi, Honda, Nissan, Isuzu, Hyundai, Suzuki, Ford) */}
        <ScrollReveal animation="fade-up" delayMs={60}>
          <BrandTicker />
        </ScrollReveal>

        {/* 6. "Our Services" Split 2-Column Section with Horizontal Cards & Photos (MOTIX Services Layout) */}
        <MotixServicesSection onSelectService={handleSelectServiceFromShowcase} />

        {/* 7. Interactive 1-Car, 1-Bay Reservation Flow */}
        <ScrollReveal animation="fade-up">
          <section
            id="booking-wizard"
            aria-label="Appointment reservation tool"
            className="motix-wizard-section"
          >
            <div className="motix-wizard-header">
              <span className="motix-wizard-badge">
                Guaranteed 1-Car, 1-Bay Reservation
              </span>
              <h2 className="motix-wizard-title">
                Pumili ng Araw at Oras ng Pagbisita
              </h2>
              <p className="motix-wizard-subtitle">
                Real-time slot lockout · Walang singitan, walang mahabang pila sa talyer
              </p>
            </div>

            <BookingWizard initialServiceId={selectedServiceId} />
          </section>
        </ScrollReveal>

        {/* 8. 4 Core Pillars: Why Choose Us */}
        <section id="about" className="scroll-mt-24">
          <WhyChooseUs />
        </section>

        {/* 9. Verified Customer Testimonials with Philippine Vehicles */}
        <TestimonialsSection />

        {/* 10. Frequently Asked Questions (FAQ Accordion) */}
        <ScrollReveal animation="fade-up">
          <FaqSection />
        </ScrollReveal>

        {/* 11. Workshop Location, Operating Hours & Directions */}
        <section id="contact" className="scroll-mt-24">
          <WorkshopLocationSection />
        </section>
      </main>

      {/* 12. Footer Landmark */}
      <footer role="contentinfo" className="motix-footer-root">
        <div className="motix-footer-container">
          <div className="motix-footer-grid">
            {/* Col 1: Brand & Logo */}
            <div className="motix-footer-brand-col">
              <div className="motix-footer-brand-header">
                <div className="motix-footer-brand-logo-frame">
                  <Image
                    src="/logo.jpg"
                    alt="Mel Gives Car Solution emblem"
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <span className="motix-footer-brand-title">
                    Mel Gives Car Solution
                  </span>
                  <span className="motix-footer-brand-subtitle">
                    Talyer & Maintenance Hub
                  </span>
                </div>
              </div>
              <p className="motix-footer-brand-desc">
                Tapat na serbisyo para sa bawat motorista. 1-car, 1-bay guaranteed reservation na may malinaw na presyo at walang singitan.
              </p>
            </div>

            {/* Col 2: Services Quick Links */}
            <div>
              <h3 className="motix-footer-heading">
                Mga Serbisyo
              </h3>
              <ul className="motix-footer-services-list">
                <li><a href="#services" className="motix-footer-service-link">Engine Overhaul & Tune Up</a></li>
                <li><a href="#services" className="motix-footer-service-link">Change Oil & Heavy PMS</a></li>
                <li><a href="#services" className="motix-footer-service-link">Brake Repair & Wheel Rotation</a></li>
                <li><a href="#services" className="motix-footer-service-link">Brake Clearing & Resurfacing</a></li>
                <li><a href="#services" className="motix-footer-service-link">Clutch Repair & Overhaul</a></li>
                <li><a href="#services" className="motix-footer-service-link">Underchassis & EPS Repair</a></li>
                <li><a href="#services" className="motix-footer-service-link">OBD-II Scan & ECU Repair</a></li>
                <li><a href="#services" className="motix-footer-service-link">Auto Electrical & Wiring</a></li>
                <li><a href="#services" className="motix-footer-service-link">Painting & Body Repair</a></li>
              </ul>
            </div>

            {/* Col 3: Popular Philippine Vehicles */}
            <div>
              <h3 className="motix-footer-heading">
                Sasakyang Kinukumpuni
              </h3>
              <p className="motix-footer-vehicles-desc">
                Specialized sa popular passenger and commercial fleet models:
              </p>
              <div className="motix-footer-tags-wrapper">
                <span className="motix-footer-vehicle-tag">Toyota Vios / Fortuner / Innova</span>
                <span className="motix-footer-vehicle-tag">Mitsubishi Mirage / Montero / Xpander</span>
                <span className="motix-footer-vehicle-tag">Honda City / CR-V / Civic</span>
                <span className="motix-footer-vehicle-tag">Nissan Navara / Terra</span>
                <span className="motix-footer-vehicle-tag">Isuzu D-Max / mu-X</span>
                <span className="motix-footer-vehicle-tag">Suzuki Ertiga / Dzire</span>
              </div>
            </div>

            {/* Col 4: Contact & Hours */}
            <div>
              <h3 className="motix-footer-heading">
                Makipag-ugnayan
              </h3>
              <div className="motix-footer-contact-stack">
                <div className="motix-footer-phone-row">
                  <Phone className="motix-footer-info-icon" aria-hidden="true" />
                  <div className="motix-footer-phone-item">
                    <a href="tel:09063598012" className="motix-footer-phone-link">
                      0906 359 8012
                    </a>
                    <CopyPhoneNumberButton
                      phoneNumber="0906-359-8012"
                      variant="ghost"
                      size="xs"
                      accessibleLabel="Copy 0906-359-8012 footer contact"
                    />
                  </div>
                  <span className="motix-footer-phone-separator">/</span>
                  <div className="motix-footer-phone-item">
                    <a href="tel:09332610344" className="motix-footer-phone-link">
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
                <p className="motix-footer-info-row">
                  <Clock className="motix-footer-info-icon" aria-hidden="true" />
                  <span>Lunes–Sabado: 8:00 AM – 5:00 PM</span>
                </p>
                <p className="motix-footer-info-row-start">
                  <MapPin className="motix-footer-info-icon mt-0.5" aria-hidden="true" />
                  <span>Service Road, Metro Manila (Accessible via SLEX / NLEX)</span>
                </p>
                <div className="motix-footer-payment-wrapper">
                  <span className="motix-footer-payment-badge">
                    💳 GCash · Maya · Bank Transfer · Cash
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Copyright & Bottom Bar */}
          <div className="motix-footer-bottom-bar">
            <p className="motix-footer-copyright">© {new Date().getFullYear()} Mel Gives Car Solution. All rights reserved. Built for Filipino drivers.</p>
            <div className="motix-footer-bottom-links">
              <Link href="/dashboard" className="motix-footer-bottom-link">
                Mechanic Portal Login
              </Link>
              <span className="motix-footer-bottom-dot">·</span>
              <a href="#main-content" className="motix-footer-bottom-link">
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
