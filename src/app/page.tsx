'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import BookingWizard from '@/components/customer/BookingWizard';
import BrandTicker from '@/components/customer/BrandTicker';
import StatsBanner from '@/components/customer/StatsBanner';
import ServiceShowcase from '@/components/customer/ServiceShowcase';
import WhyChooseUs from '@/components/customer/WhyChooseUs';
import TestimonialsSection from '@/components/customer/TestimonialsSection';
import FaqSection from '@/components/customer/FaqSection';
import WorkshopLocationSection from '@/components/customer/WorkshopLocationSection';
import { AutomotiveService } from '@/types/booking';
import {
  Sparkles,
  Phone,
  LayoutDashboard,
  ShieldCheck,
  Calendar,
  Wrench,
  Clock,
  ArrowRight,
  MapPin,
  Car,
} from 'lucide-react';

export default function Home() {
  const [selectedServiceId, setSelectedServiceId] = useState<string | undefined>(undefined);

  const handleSelectServiceFromShowcase = (service: AutomotiveService) => {
    setSelectedServiceId(service.id);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-gray-900 flex flex-col justify-between font-sans">
      {/* Top Banner & Navigation Bar */}
      <header
        role="banner"
        className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b-2 border-blue-100 shadow-xs"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
          {/* Logo & Brand Identity (Preserved existing /logo.jpg) */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-2xl overflow-hidden border-2 border-blue-200 bg-black shrink-0 shadow-xs group-hover:border-blue-400 transition-colors">
              <Image
                src="/logo.jpg"
                alt="Mel Gives Car Solution official shop logo"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div>
              <span className="font-black text-slate-950 tracking-tight text-base sm:text-lg block leading-tight group-hover:text-blue-700 transition-colors">
                Mel Gives Car Solution
              </span>
              <span className="text-[11px] font-bold text-blue-700 hidden sm:block">
                Talyer & Maintenance Hub · Metro Manila
              </span>
            </div>
          </Link>

          {/* Center Navigation Links (W3C Accessible smooth anchors) */}
          <nav
            aria-label="Main site navigation"
            className="hidden md:flex items-center gap-6 text-xs font-extrabold text-slate-700"
          >
            <a href="#services" className="hover:text-blue-600 transition-colors py-1">
              Mga Serbisyo
            </a>
            <a href="#why-us" className="hover:text-blue-600 transition-colors py-1">
              Bakit Kami
            </a>
            <a href="#reviews" className="hover:text-blue-600 transition-colors py-1">
              Reviews
            </a>
            <a href="#faq" className="hover:text-blue-600 transition-colors py-1">
              FAQ
            </a>
            <a href="#location" className="hover:text-blue-600 transition-colors py-1">
              Lokasyon
            </a>
          </nav>

          {/* Action Buttons: Phone Call & Mechanic Dashboard */}
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="tel:09178882277"
              className="flex items-center gap-1.5 px-3 py-1.5 sm:py-2 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-300 hover:bg-emerald-100 font-extrabold text-xs transition shadow-xs"
              aria-label="Call Mel Gives Car Solution at 0917-888-2277"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
              <span className="hidden xs:inline">0917 888 2277</span>
              <span className="xs:hidden">Tawag</span>
            </a>

            <a
              href="#booking-wizard"
              className="hidden lg:flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 text-white font-extrabold text-xs hover:bg-blue-700 transition shadow-sm"
            >
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Mag-book ng Bay</span>
            </a>

            <Link
              href="/dashboard"
              className="flex items-center gap-1.5 px-3 py-1.5 sm:py-2 rounded-xl border-2 border-slate-200 bg-white hover:bg-slate-100 text-slate-800 font-bold text-xs transition"
              aria-label="Go to Mechanic Dashboard"
            >
              <LayoutDashboard className="w-3.5 h-3.5 text-slate-600" aria-hidden="true" />
              <span className="hidden sm:inline">Mechanic Login</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Landmark Area */}
      <main id="main-content" role="main" className="flex-1">
        {/* Hero Section Inspired by Reference Sheets 1 & 4 */}
        <section
          aria-labelledby="hero-main-heading"
          className="relative pt-10 sm:pt-14 pb-8 sm:pb-12 px-4 sm:px-6 bg-gradient-to-b from-blue-50/80 via-white to-slate-50 border-b border-blue-100 overflow-hidden"
        >
          <div className="max-w-5xl mx-auto text-center">
            {/* Top Pill / Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-100 border border-blue-300 text-blue-900 text-xs font-bold mb-4 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-blue-700" aria-hidden="true" />
              <span>Alagang Mekaniko · Certified PMS & Concurrency Bay Booking</span>
            </div>

            {/* High-Impact Headline */}
            <h1
              id="hero-main-heading"
              className="text-3xl sm:text-5xl md:text-6xl font-black text-slate-950 tracking-tight leading-tight"
            >
              Drive With Confidence <br className="hidden sm:inline" />
              <span className="text-blue-700">sa Kalsada ng Pilipinas</span>
            </h1>

            {/* Context Subtitle */}
            <p className="text-sm sm:text-base md:text-lg text-slate-700 max-w-2xl mx-auto mt-4 font-medium leading-relaxed">
              Designed for everyday Philippine driving realities: heavy stop-and-go traffic (EDSA/C5), summer heat, monsoon baha, and long provincial byahe. Guaranteed 1-car, 1-bay reserved slot—<strong>walang singitan, walang mahabang pila</strong>.
            </p>

            {/* Quick Hero Actions */}
            <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
              <a
                href="#booking-wizard"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm shadow-lg shadow-blue-500/25 transition-all transform active:scale-95"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Mag-book ng Oras Ngayon</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#services"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white hover:bg-blue-50 text-slate-800 border-2 border-slate-300 font-extrabold text-sm transition shadow-xs"
              >
                <Wrench className="w-4 h-4 text-blue-600" aria-hidden="true" />
                <span>Tingnan ang Packages & Presyo</span>
              </a>
            </div>

            {/* Quick-Scan Road Context Badges */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-6 text-xs font-bold text-slate-800">
              <span className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 shadow-2xs flex items-center gap-1.5">
                <Car className="w-3.5 h-3.5 text-blue-600" aria-hidden="true" />
                Stop-and-Go Traffic Formulated
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 shadow-2xs flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-600" aria-hidden="true" />
                Tag-Ulan & Baha Protection
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 shadow-2xs flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-blue-600" aria-hidden="true" />
                Zero Singitan Bay Lockout
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 shadow-2xs flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-blue-600" aria-hidden="true" />
                GCash / Maya / Cash Accepted
              </span>
            </div>
          </div>
        </section>

        {/* Supported Vehicle Manufacturers Ticker Inspired by Reference Sheets 1 & 4 */}
        <BrandTicker />

        {/* Workshop Numbers & Metrics Banner Inspired by Reference Sheets 3 & 4 */}
        <StatsBanner />

        {/* Customer Interactive Booking Flow Section */}
        <section
          aria-label="Appointment reservation tool"
          className="max-w-5xl mx-auto px-4 sm:px-6 w-full py-10"
        >
          <div className="text-center max-w-xl mx-auto mb-6">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
              Instant Online Reservation
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 mt-2">
              Pumili ng Araw at Oras
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
              Real-time slot checking · Agad na ila-lock ang service bay para sa kotse mo
            </p>
          </div>

          <BookingWizard initialServiceId={selectedServiceId} />
        </section>

        {/* Visual Service Packages Grid with Filter Tabs Inspired by Reference Sheets 2, 4, 7 */}
        <ServiceShowcase onSelectService={handleSelectServiceFromShowcase} />

        {/* 4 Core Pillars: Why Choose Mel Gives Car Solution Inspired by Reference Sheets 3 & 4 */}
        <WhyChooseUs />

        {/* Verified Customer Testimonials with Philippine Vehicles Inspired by Reference Sheets 3 & 6 */}
        <TestimonialsSection />

        {/* FAQ Accordion Section Inspired by Reference Sheets 4 & 6 */}
        <FaqSection />

        {/* Workshop Location, Working Hours & Direction Banner Inspired by Reference Sheet 6 */}
        <WorkshopLocationSection />
      </main>

      {/* Comprehensive Footer Landmark */}
      <footer role="contentinfo" className="bg-slate-900 text-white border-t border-slate-800 py-12 text-xs">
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
                  <span className="text-[11px] text-blue-400 font-medium">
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
              <ul className="space-y-2 text-slate-400 text-xs">
                <li><a href="#services" className="hover:text-blue-400 transition-colors">Comprehensive PMS & Oil Change</a></li>
                <li><a href="#services" className="hover:text-blue-400 transition-colors">Heavy-Traffic Brake Service</a></li>
                <li><a href="#services" className="hover:text-blue-400 transition-colors">Tag-Ulan & Flood Check</a></li>
                <li><a href="#services" className="hover:text-blue-400 transition-colors">Computer OBD-II Diagnostics</a></li>
                <li><a href="#services" className="hover:text-blue-400 transition-colors">Radiator & Coolant Flush</a></li>
                <li><a href="#services" className="hover:text-blue-400 transition-colors">Camber & Alignment Tuning</a></li>
              </ul>
            </div>

            {/* Col 3: Philippine Vehicles Supported */}
            <div>
              <h3 className="font-extrabold text-white text-xs uppercase tracking-wider mb-3">
                Sasakyang Kinukumpuni
              </h3>
              <p className="text-slate-400 text-xs leading-relaxed mb-2">
                Specialized sa popular passenger and commercial models:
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

            {/* Col 4: Contact & Operating Hours */}
            <div>
              <h3 className="font-extrabold text-white text-xs uppercase tracking-wider mb-3">
                Makipag-ugnayan
              </h3>
              <div className="space-y-2 text-slate-400 text-xs">
                <p className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                  <a href="tel:09178882277" className="hover:text-white font-bold text-slate-300">0917 888 2277</a>
                </p>
                <p className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
                  <span>Lunes–Sabado: 8:00 AM – 5:00 PM</span>
                </p>
                <p className="flex items-start gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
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
            <p>© {new Date().getFullYear()} Mel Gives Car Solution. All rights reserved. Proudly serving Filipino drivers.</p>
            <div className="flex items-center gap-4">
              <Link href="/dashboard" className="hover:text-blue-400 transition-colors">
                Mechanic Portal Login
              </Link>
              <span>·</span>
              <a href="#main-content" className="hover:text-blue-400 transition-colors">
                Bumalik sa Taas ↑
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
