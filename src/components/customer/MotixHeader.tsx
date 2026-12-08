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
      className={`motix-header-banner ${
        isScrolled ? 'motix-header-banner-scrolled' : 'motix-header-banner-normal'
      }`}
    >
      <div
        className={`motix-header-container ${
          isScrolled ? 'motix-header-container-scrolled' : 'motix-header-container-normal'
        }`}
      >
        {/* Brand & Logo (Strict Guardrail: Logo preserved intact) */}
        <Link href="/" className="motix-header-brand-link group">
          <div className="motix-header-logo-frame">
            <Image
              src="/logo.jpg"
              alt="Mel Gives Car Solution official logo"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="motix-header-brand-block">
            <span className="motix-header-brand-title">
              Mel Gives Car Solution
            </span>
            <span className="motix-header-brand-subtitle">
              Talyer & Maintenance Hub · Metro Manila
            </span>
          </div>
        </Link>

        {/* Center Nav Links with Smooth Header-Offset Scrolling */}
        <nav
          aria-label="Main navigation"
          className="motix-header-nav"
        >
          <a
            href="#services"
            onClick={(e) => handleNavClick(e, 'services')}
            className="motix-header-nav-link"
          >
            Services
          </a>
          <a
            href="#about"
            onClick={(e) => handleNavClick(e, 'about')}
            className="motix-header-nav-link"
          >
            About Us
          </a>
          <a
            href="#reviews"
            onClick={(e) => handleNavClick(e, 'reviews')}
            className="motix-header-nav-link"
          >
            Reviews
          </a>
          <a
            href="#faq"
            onClick={(e) => handleNavClick(e, 'faq')}
            className="motix-header-nav-link"
          >
            FAQ
          </a>
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, 'contact')}
            className="motix-header-nav-link"
          >
            Contact
          </a>
        </nav>

        {/* Right CTA Actions */}
        <div className="motix-header-actions">
          <Link
            href="/dashboard"
            className="motix-header-mechanic-btn"
            aria-label="Mechanic portal login"
          >
            <LayoutDashboard className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
            <span>Mechanic Login</span>
          </Link>

          <div className="motix-header-phone-cluster">
            <div className="inline-flex items-center gap-1">
              <a
                href="tel:09063598012"
                className="motix-header-call-btn"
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
