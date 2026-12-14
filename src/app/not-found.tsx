'use client';

/**
 * Custom 404 Not Found Page
 * Renders on unmatched routes and returns proper 404 semantics with
 * automotive workshop branding, bilingual support, and quick navigation.
 */

import React, { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Compass,
  Home,
  Calendar,
  ArrowLeft,
  AlertTriangle,
  Phone,
} from 'lucide-react';
import MelTopBar from '@/components/customer/MelTopBar';
import MelHeader from '@/components/customer/MelHeader';
import CopyPhoneNumberButton from '@/components/customer/CopyPhoneNumberButton';
import { useLanguage } from '@/context/LanguageContext';

export default function NotFound() {
  const { translations } = useLanguage();
  const router = useRouter();
  const t = translations.notFound;
  const f = translations.footer;

  useEffect(() => {
    document.title = '404 - Page Not Found | Mel Gives Car Solution';
  }, []);

  const handleGoBack = () => {
    if (typeof window === 'undefined') {
      return;
    }

    if (window.history.length > 1) {
      window.history.back();
      return;
    }

    router.push('/');
  };

  return (
    <div className="mel-notfound-page">
      {/* 1. Mel Top Bar (Announcements, Phone & Language Switcher) */}
      <MelTopBar />

      {/* 2. Mel Navigation Header & Theme Switcher */}
      <MelHeader />

      {/* 3. Main Content Area */}
      <main id="main-content" role="main" className="mel-notfound-main">
        <section
          aria-labelledby="not-found-heading"
          className="mel-notfound-card"
        >
          {/* Automotive Detour Icon */}
          <div className="mel-notfound-compass-frame" aria-hidden="true">
            <Compass className="mel-notfound-compass-icon" />
          </div>

          {/* Status Badge */}
          <div className="mel-notfound-badge-slot">
            <span className="mel-notfound-badge">
              <AlertTriangle
                className="mel-notfound-badge-icon"
                aria-hidden="true"
              />
              <span className="mel-notfound-badge-text">{t.badge}</span>
            </span>
          </div>

          {/* Heading & Explanation */}
          <div className="mel-notfound-header-group">
            <h1 id="not-found-heading" className="mel-notfound-title">
              {t.title}
            </h1>
            <p className="mel-notfound-desc">{t.description}</p>
          </div>

          {/* Helpful Diagnosis Checklist */}
          <div className="mel-notfound-reasons-card">
            <h2 className="mel-notfound-reasons-title">
              <span className="mel-notfound-reasons-title-text">{t.possibleReasonsTitle}</span>
            </h2>
            <ul className="mel-notfound-reasons-list">
              {t.reasons.map((reason, index) => (
                <li key={index} className="mel-notfound-reasons-item">
                  <span className="mel-notfound-reasons-text">{reason}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Primary Action Buttons */}
          <nav
            aria-label="Not found recovery navigation"
            className="mel-notfound-actions"
          >
            <Link href="/" className="mel-notfound-btn-primary">
              <Home className="mel-notfound-btn-icon" aria-hidden="true" />
              <span className="mel-notfound-btn-label">{t.actionHome}</span>
            </Link>

            <Link
              href="/#booking-wizard"
              className="mel-notfound-btn-secondary"
            >
              <Calendar
                className="mel-notfound-btn-icon-accent"
                aria-hidden="true"
              />
              <span className="mel-notfound-btn-label">{t.actionBook}</span>
            </Link>

            <button
              type="button"
              onClick={handleGoBack}
              className="mel-notfound-btn-back"
            >
              <ArrowLeft className="mel-notfound-btn-icon" aria-hidden="true" />
              <span className="mel-notfound-btn-label">{t.actionBack}</span>
            </button>
          </nav>

          {/* Need Help Direct Workshop Support Line */}
          <div className="mel-notfound-support-channel">
            <Phone
              className="mel-notfound-phone-icon"
              aria-hidden="true"
            />
            <span className="mel-notfound-support-text">{t.needHelp}</span>
            <div className="mel-notfound-phone-contact-group">
              <a href="tel:+639063598012" className="mel-notfound-support-link">
                +63 906 359 8012
              </a>
              <CopyPhoneNumberButton
                phoneNumber="+63 906 359 8012"
                variant="ghost"
                size="xs"
                accessibleLabel="Copy +63 906 359 8012 customer contact number"
              />
            </div>
          </div>
        </section>
      </main>

      {/* 4. Minimalist Accessible Footer */}
      <footer
        role="contentinfo"
        className="mel-notfound-footer"
      >
        <p className="mel-notfound-copyright" suppressHydrationWarning>{f.copyright(new Date().getFullYear())}</p>
      </footer>
    </div>
  );
}
