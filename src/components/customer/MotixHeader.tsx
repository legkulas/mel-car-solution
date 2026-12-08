'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Phone, LayoutDashboard } from 'lucide-react';
import CopyPhoneNumberButton from './CopyPhoneNumberButton';

export default function MotixHeader() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let animationFrameId: number | null = null;

    const handleScroll = () => {
      if (animationFrameId !== null) return;
      animationFrameId = window.requestAnimationFrame(() => {
        animationFrameId = null;
        setIsScrolled(window.scrollY > 24);
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const targetElement = document.getElementById(targetId);
    if (!targetElement) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Header offset: 80px sticky header height + 12px breathing room so titles aren't clipped
    const headerOffset = 84;
    const elementPosition = targetElement.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.scrollY - headerOffset;

    window.scrollTo({
      top: offsetPosition,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });

    if (typeof window !== 'undefined' && window.history.pushState) {
      window.history.pushState(null, '', `#${targetId}`);
    }
  };

  return (
    <header
      role="banner"
      className={`sticky top-0 z-40 transition-surface ${
        isScrolled
          ? 'bg-white/98 backdrop-blur-lg border-b border-orange-200/70 shadow-md py-0'
          : 'bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-2xs py-1'
      }`}
    >
      <div
        className={`max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between transition-surface ${
          isScrolled ? 'h-16 sm:h-18' : 'h-18 sm:h-20'
        }`}
      >
        {/* Brand & Logo (Strict Guardrail: Logo preserved intact) */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-11 h-11 rounded-xl overflow-hidden border-2 border-gray-200 bg-black shrink-0 shadow-xs group-hover:border-[#f4581f] transition-interactive">
            <Image
              src="/logo.jpg"
              alt="Mel Gives Car Solution official logo"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div>
            <span className="font-black text-slate-950 tracking-tight text-base sm:text-lg block leading-tight group-hover:text-[#f4581f] transition-interactive uppercase">
              Mel Gives Car Solution
            </span>
            <span className="text-[11px] font-bold text-slate-500 hidden sm:block">
              Talyer & Maintenance Hub · Metro Manila
            </span>
          </div>
        </Link>

        {/* Center Nav Links with Smooth Header-Offset Scrolling */}
        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-8 text-sm font-bold text-slate-700"
        >
          <a
            href="#services"
            onClick={(e) => handleNavClick(e, 'services')}
            className="hover:text-[#f4581f] transition-interactive cursor-pointer"
          >
            Services
          </a>
          <a
            href="#about"
            onClick={(e) => handleNavClick(e, 'about')}
            className="hover:text-[#f4581f] transition-interactive cursor-pointer"
          >
            About Us
          </a>
          <a
            href="#reviews"
            onClick={(e) => handleNavClick(e, 'reviews')}
            className="hover:text-[#f4581f] transition-interactive cursor-pointer"
          >
            Reviews
          </a>
          <a
            href="#faq"
            onClick={(e) => handleNavClick(e, 'faq')}
            className="hover:text-[#f4581f] transition-interactive cursor-pointer"
          >
            FAQ
          </a>
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, 'contact')}
            className="hover:text-[#f4581f] transition-interactive cursor-pointer"
          >
            Contact
          </a>
        </nav>

        {/* Right CTA Actions */}
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100 font-bold text-xs transition-interactive"
            aria-label="Mechanic portal login"
          >
            <LayoutDashboard className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
            <span>Mechanic Login</span>
          </Link>

          <div className="flex items-center gap-2">
            <div className="inline-flex items-center gap-1">
              <a
                href="tel:09063598012"
                className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-lg bg-[#f4581f] hover:bg-[#dc450e] active:bg-[#c43c0c] text-white font-extrabold text-xs sm:text-sm shadow-md shadow-[#f4581f]/25 transition-interactive hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                aria-label="Call Mel Gives Car Solution at 0906-359-8012"
              >
                <Phone className="w-3.5 h-3.5 hidden xs:inline" aria-hidden="true" />
                <span>0906-359-8012</span>
              </a>
              <CopyPhoneNumberButton
                phoneNumber="0906-359-8012"
                variant="icon"
                size="sm"
                className="border border-slate-200 shadow-2xs hover:border-[#f4581f]"
                accessibleLabel="Copy 0906-359-8012 hotline number"
              />
            </div>

            <div className="hidden lg:inline-flex items-center gap-1">
              <a
                href="tel:09332610344"
                className="inline-flex items-center gap-1.5 px-3 py-2 sm:py-2.5 rounded-lg border-2 border-[#f4581f] text-[#f4581f] hover:bg-[#fff3ed] font-extrabold text-xs sm:text-sm transition-interactive hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                aria-label="Call Mel Gives Car Solution at 0933-261-0344"
              >
                <span>0933-261-0344</span>
              </a>
              <CopyPhoneNumberButton
                phoneNumber="0933-261-0344"
                variant="icon"
                size="sm"
                className="border border-[#fed5c2] shadow-2xs hover:border-[#f4581f]"
                accessibleLabel="Copy 0933-261-0344 hotline number"
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
