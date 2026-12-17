'use client';

import React from 'react';
import Image from 'next/image';
import CopyPhoneNumberButton from './CopyPhoneNumberButton';
import LanguageSelector from './LanguageSelector';
import { useLanguage } from '@/context/LanguageContext';
import { useGarageStatus } from '@/context/GarageStatusContext';

export default function MelTopBar() {
  const { translations } = useLanguage();
  const { garageStatus } = useGarageStatus();

  return (
    <aside
      aria-label="Urgent hotline and language bar"
      className="mel-topbar-aside"
    >
      <div className="mel-topbar-container">
        {/* Top Left: Language Selector & Live Workshop Status */}
        <div className="mel-topbar-left">
          <LanguageSelector />
          <span
            className={`mel-topbar-status-pill ${
              garageStatus === 'open'
                ? 'mel-topbar-status-pill-open'
                : garageStatus === 'lunch_pause'
                ? 'mel-topbar-status-pill-lunch'
                : 'mel-topbar-status-pill-closed'
            }`}
            role="status"
            aria-live="polite"
          >
            <span
              className={
                garageStatus === 'open'
                  ? 'mel-topbar-status-dot-open'
                  : garageStatus === 'lunch_pause'
                  ? 'mel-topbar-status-dot-lunch'
                  : 'mel-topbar-status-dot-closed'
              }
              aria-hidden="true"
            />
            <span>
              {garageStatus === 'open' && translations.topbar.statusOpen}
              {garageStatus === 'lunch_pause' && translations.topbar.statusLunch}
              {garageStatus === 'day_closed' && translations.topbar.statusClosed}
            </span>
          </span>
        </div>

        {/* Top Right: Direct Contact & Hotline Details */}
        <div className="mel-topbar-right">
          <span className="mel-topbar-label">{translations.topbar.helpText}</span>
          <div className="mel-topbar-phone-group">
            <div className="mel-topbar-phone-item">
              <a
                href="tel:+639063598012"
                className="mel-topbar-phone-link"
                aria-label="Call Mel Gives Car Solution at +63 906 359 8012"
              >
                +63 906 359 8012
              </a>
              <CopyPhoneNumberButton
                phoneNumber="+63 906 359 8012"
                variant="ghost"
                size="xs"
                accessibleLabel="Copy +63 906 359 8012 hotline"
              />
            </div>
            <span className="mel-topbar-separator">/</span>
            <div className="mel-topbar-phone-item">
              <a
                href="tel:+639332610344"
                className="mel-topbar-phone-link"
                aria-label="Call Mel Gives Car Solution at +63 933 261 0344"
              >
                +63 933 261 0344
              </a>
              <CopyPhoneNumberButton
                phoneNumber="+63 933 261 0344"
                variant="ghost"
                size="xs"
                accessibleLabel="Copy +63 933 261 0344 hotline"
              />
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}

