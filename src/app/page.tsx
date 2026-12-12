'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import MelTopBar from '@/components/customer/MelTopBar';
import MelHeader from '@/components/customer/MelHeader';
import MelHero from '@/components/customer/MelHero';
import MelServicesSection from '@/components/customer/MelServicesSection';
import BookingModal from '@/components/customer/BookingModal';
import WhyChooseUs from '@/components/customer/WhyChooseUs';
import WorkshopLocationSection from '@/components/customer/WorkshopLocationSection';
import ScrollProgressBar from '@/components/customer/ScrollProgressBar';
import ScrollReveal from '@/components/customer/ScrollReveal';
import ScrollToTopButton from '@/components/customer/ScrollToTopButton';
import SmoothScrollManager from '@/components/customer/SmoothScrollManager';
import CopyPhoneNumberButton from '@/components/customer/CopyPhoneNumberButton';
import { AutomotiveService } from '@/types/booking';
import { Check, Clock, MapPin } from 'lucide-react';

export default function Home() {
  const [selectedServiceId, setSelectedServiceId] = useState<string | undefined>('service-heavy-pms');
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [modalInitialStep, setModalInitialStep] = useState<number>(1);

  const handleSelectServiceFromShowcase = (service: AutomotiveService) => {
    setSelectedServiceId(service.id);
  };

  const handleOpenBookingModal = ({
    serviceId,
    step = 1,
  }: {
    serviceId?: string;
    step?: number;
  } = {}) => {
    if (serviceId) {
      setSelectedServiceId(serviceId);
    }
    setModalInitialStep(step);
    setIsBookingModalOpen(true);
  };

  const handleCloseBookingModal = () => {
    setIsBookingModalOpen(false);
    if (typeof window !== 'undefined' && window.location.hash === '#booking-wizard') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };

  // Deep-link handler: Opens the booking modal whenever #booking-wizard is in the URL or navigated to
  useEffect(() => {
    const handleHashChange = () => {
      if (typeof window !== 'undefined') {
        if (window.location.hash === '#booking-wizard') {
          setIsBookingModalOpen(true);
        } else if (!window.location.hash) {
          setIsBookingModalOpen(false);
        }
      }
    };

    if (typeof window !== 'undefined' && window.location.hash === '#booking-wizard') {
      setIsBookingModalOpen(true);
    }

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <div className="mel-page-root">
      {/* 0. Global Smooth Scroll Manager & Progress Bar */}
      <SmoothScrollManager />
      <ScrollProgressBar />

      {/* 1. Top Red Announcement Bar (Mel Top Bar) */}
      <MelTopBar />

      {/* 2. Main White Navigation Header (Mel Header) */}
      <MelHeader />

      {/* Main Content Landmarks */}
      <main id="main-content" role="main" className="mel-main-content">
        {/* 3. Hero Section (Mel Hero with dark workshop photo and dual CTAs) */}
        <MelHero onOpenBookingModal={handleOpenBookingModal} />

        {/* 4. "Our Services" Split 2-Column Section with Horizontal Cards & Photos (Mel Services Layout) */}
        <MelServicesSection
          onSelectService={handleSelectServiceFromShowcase}
          onOpenBookingModal={handleOpenBookingModal}
        />

        {/* Anchor point for #booking-wizard deep links */}
        <div id="booking-wizard" aria-hidden="true" className="sr-only" />

        {/* 6. 4 Core Pillars: Why Choose Us */}
        <WhyChooseUs />

        {/* 7. Workshop Location, Operating Hours & Directions */}
        <WorkshopLocationSection onOpenBookingModal={handleOpenBookingModal} />
      </main>

      {/* 12. Footer Landmark */}
      <footer role="contentinfo" className="mel-footer-root">
        <div className="mel-footer-container">
          <div className="mel-footer-grid">
            {/* Col 1: Brand & Logo */}
            <div className="mel-footer-brand-col">
              <div className="mel-footer-brand-header">
                <div className="mel-footer-brand-logo-frame">
                  <Image
                    src="/logo.jpg"
                    alt="Mel Gives Car Solution emblem"
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <span className="mel-footer-brand-title">
                    Mel Gives Car Solution
                  </span>
                  <span className="mel-footer-brand-subtitle">
                    Talyer & Maintenance Hub
                  </span>
                </div>
              </div>
              <p className="mel-footer-brand-desc">
                Tapat na serbisyo para sa bawat motorista. 1-kotse lang sa garahe na may malinaw na presyo at garantisadong walang singitan.
              </p>
              <ul className="mel-footer-why-list" aria-label="Bakit Kami Pinagkakatiwalaan highlights">
                <li className="mel-footer-why-item">
                  <Check className="mel-footer-why-icon" aria-hidden="true" />
                  <span>Presyong Tapat — Walang hidden fees</span>
                </li>
                <li className="mel-footer-why-item">
                  <Check className="mel-footer-why-icon" aria-hidden="true" />
                  <span>Dalubhasang Mekaniko — OBD-II scan</span>
                </li>
                <li className="mel-footer-why-item">
                  <Check className="mel-footer-why-icon" aria-hidden="true" />
                  <span>1-Car at a time — Walang singitan</span>
                </li>
                <li className="mel-footer-why-item">
                  <Check className="mel-footer-why-icon" aria-hidden="true" />
                  <span>Genuine OEM Parts — Tropicalized fluids</span>
                </li>
              </ul>
            </div>

            {/* Col 2: Services Quick Links */}
            <div>
              <h3 className="mel-footer-heading">
                Mga Serbisyo
              </h3>
              <ol className="mel-footer-services-list">
                <li><a href="#services" className="mel-footer-service-link">Engine Overhaol & Tune Up</a></li>
                <li><a href="#services" className="mel-footer-service-link">Change Oil & Heavy PMS</a></li>
                <li><a href="#services" className="mel-footer-service-link">Brake Repair & Wheel Rotation</a></li>
                <li><a href="#services" className="mel-footer-service-link">Brake Clearing & Resurfacing</a></li>
                <li><a href="#services" className="mel-footer-service-link">Clutch Repair & Overhaul</a></li>
                <li><a href="#services" className="mel-footer-service-link">Underchassis & EPS Repair</a></li>
                <li><a href="#services" className="mel-footer-service-link">OBD-II Scan & ECU Repair</a></li>
                <li><a href="#services" className="mel-footer-service-link">Auto Electrical & Wiring</a></li>
                <li><a href="#services" className="mel-footer-service-link">Painting & Body Repair</a></li>
              </ol>
            </div>

            {/* Col 3: Popular Philippine Vehicles */}
            <div>
              <h3 className="mel-footer-heading">
                Sasakyang Kinukumpuni
              </h3>
              <p className="mel-footer-vehicles-desc">
                Specialized sa popular passenger and commercial fleet models:
              </p>
              <div className="mel-footer-tags-wrapper">
                <span className="mel-footer-vehicle-tag">Toyota Vios / Fortuner / Innova</span>
                <span className="mel-footer-vehicle-tag">Mitsubishi Mirage / Montero / Xpander</span>
                <span className="mel-footer-vehicle-tag">Honda City / CR-V / Civic</span>
                <span className="mel-footer-vehicle-tag">Nissan Navara / Terra</span>
                <span className="mel-footer-vehicle-tag">Isuzu D-Max / mu-X</span>
                <span className="mel-footer-vehicle-tag">Suzuki Ertiga / Dzire</span>
              </div>
            </div>

            {/* Col 4: Contact & Hours */}
            <div>
              <h3 className="mel-footer-heading">
                Makipag-ugnayan
              </h3>
              <div className="mel-footer-contact-stack">
                <div className="mel-footer-phone-row">
                  <Image
                    src="/smartphone.svg"
                    alt=""
                    width={14}
                    height={14}
                    className="mel-footer-phone-icon"
                    aria-hidden="true"
                  />
                  <div className="mel-footer-phone-item">
                    <a href="tel:+639063598012" className="mel-footer-phone-link">
                      +63 906 359 8012
                    </a>
                    <CopyPhoneNumberButton
                      phoneNumber="+63 906 359 8012"
                      variant="ghost"
                      size="xs"
                      accessibleLabel="Copy +63 906 359 8012 footer contact"
                    />
                  </div>
                  <span className="mel-footer-phone-separator">/</span>
                  <div className="mel-footer-phone-item">
                    <a href="tel:+639332610344" className="mel-footer-phone-link">
                      +63 933 261 0344
                    </a>
                    <CopyPhoneNumberButton
                      phoneNumber="+63 933 261 0344"
                      variant="ghost"
                      size="xs"
                      accessibleLabel="Copy +63 933 261 0344 footer contact"
                    />
                  </div>
                </div>
                <p className="mel-footer-info-row">
                  <Clock className="mel-footer-info-icon" aria-hidden="true" />
                  <span>Lunes–Sabado: 8:00 AM – 5:00 PM</span>
                </p>
                <p className="mel-footer-info-row-start">
                  <MapPin className="mel-footer-info-icon mt-0.5" aria-hidden="true" />
                  <span>8 Narra St., Pacita Complex 1, San Pedro, Laguna</span>
                </p>
                <div className="mel-footer-payment-wrapper">
                  <span className="mel-footer-payment-badge">
                    💳 GCash · Maya · Bank Transfer · Cash
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Copyright & Bottom Bar */}
          <div className="mel-footer-bottom-bar">
            <p className="mel-footer-copyright" suppressHydrationWarning>© {new Date().getFullYear()} Mel Gives Car Solution. All rights reserved. Built for Filipino drivers.</p>
            <div className="mel-footer-bottom-links">
              <Link href="/dashboard" className="mel-footer-bottom-link">
                Mechanic Portal Login
              </Link>
              <span className="mel-footer-bottom-dot">·</span>
              <a href="#main-content" className="mel-footer-bottom-link">
                Bumalik sa Taas ↑
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* 13. Interactive 1-Car, 1-Bay Reservation Flow Modal */}
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={handleCloseBookingModal}
        initialServiceId={selectedServiceId}
        initialStep={modalInitialStep}
      />

      {/* 14. Floating Scroll-to-Top Button */}
      <ScrollToTopButton />
    </div>
  );
}
