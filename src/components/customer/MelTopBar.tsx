'use client';

import React from 'react';
import Image from 'next/image';
import CopyPhoneNumberButton from './CopyPhoneNumberButton';
import LanguageSelector from './LanguageSelector';
import { useLanguage } from '@/context/LanguageContext';

export default function MelTopBar() {
  const { translations } = useLanguage();

  return (
    <aside
      aria-label="Urgent hotline and language bar"
      className="mel-topbar-aside"
    >
      <div className="mel-topbar-container">
        {/* Top Left: Language Selector */}
        <div className="mel-topbar-left">
          <LanguageSelector />
        </div>

        {/* Top Right: Direct Contact & Hotline Details */}
        <div className="mel-topbar-right">
          <span className="mel-topbar-label">{translations.topbar.helpText}</span>
          <div className="mel-topbar-phone-group">
            <Image
              src="/smartphone.svg"
              alt=""
              width={14}
              height={14}
              className="mel-topbar-phone-icon"
              aria-hidden="true"
            />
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

