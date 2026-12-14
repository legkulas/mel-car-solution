'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import ThemeSelector from './ThemeSelector';
import { smoothScrollTo } from '@/utils/smoothScroll';
import { Home, Wrench, Info, Phone } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function MelHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const router = useRouter();
  const { translations } = useLanguage();

  useEffect(() => {
    let animationFrameId: number | null = null;

    const handleScroll = () => {
      if (animationFrameId !== null) {
        return;
      }

      animationFrameId = window.requestAnimationFrame(() => {
        animationFrameId = null;
        setIsScrolled(window.scrollY > 12);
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

    if (typeof window !== 'undefined' && window.location.pathname !== '/') {
      router.push(targetId === 'hero' || targetId === 'top' ? '/' : `/#${targetId}`);
      return;
    }

    if (targetId === 'hero' || targetId === 'top') {
      smoothScrollTo(0, {
        headerOffset: 0,
        updateHash: false,
        onComplete: () => {
          if (window.history.pushState) {
            window.history.pushState(null, '', '#');
          }
        },
      });
      return;
    }

    smoothScrollTo(targetId, {
      headerOffset: 88,
      updateHash: true,
    });
  };

  return (
    <header
      role="banner"
      className={`mel-header-banner ${
        isScrolled ? 'mel-header-banner-scrolled' : 'mel-header-banner-normal'
      }`}
    >
      <div
        className={`mel-header-container ${
          isScrolled ? 'mel-header-container-scrolled' : 'mel-header-container-normal'
        }`}
      >
        {/* Brand & Logo (Strict Guardrail: Logo preserved intact) */}
        <Link href="/" className="mel-header-brand-link group">
          <div className="mel-header-logo-frame">
            <Image
              src="/logo.webp"
              alt="Mel Gives Car Solution official logo"
              fill
              sizes="48px"
              className="object-cover"
              priority
            />
          </div>
          <div className="mel-header-brand-block">
            <span className="mel-header-brand-title">
              Mel Gives Car Solution
            </span>
            <span className="mel-header-brand-subtitle">
              {translations.header.brandSubtitle}
            </span>
          </div>
        </Link>

        {/* Right Nav Links & Theme Selector */}
        <div className="mel-header-actions">
          <nav
            aria-label="Main navigation"
            className="mel-header-nav"
          >
            <a
              href="#top"
              onClick={(e) => handleNavClick(e, 'top')}
              className="mel-header-nav-link"
            >
              <Home className="mel-header-nav-icon svg-icon-home" aria-hidden="true" />
              <span>{translations.header.navHome}</span>
            </a>
            <a
              href="#services"
              onClick={(e) => handleNavClick(e, 'services')}
              className="mel-header-nav-link"
            >
              <Wrench className="mel-header-nav-icon svg-icon-services" aria-hidden="true" />
              <span>{translations.header.navServices}</span>
            </a>
            <a
              href="#about"
              onClick={(e) => handleNavClick(e, 'about')}
              className="mel-header-nav-link"
            >
              <Info className="mel-header-nav-icon svg-icon-about" aria-hidden="true" />
              <span>{translations.header.navAbout}</span>
            </a>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, 'contact')}
              className="mel-header-nav-link"
            >
              <Phone className="mel-header-nav-icon svg-icon-contact" aria-hidden="true" />
              <span>{translations.header.navContact}</span>
            </a>
          </nav>

          {/* Modular Theme Selector Control */}
          <ThemeSelector />
        </div>
      </div>
    </header>
  );
}
