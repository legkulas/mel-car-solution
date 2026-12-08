'use client';

import React from 'react';
import { Phone } from 'lucide-react';
import CopyPhoneNumberButton from './CopyPhoneNumberButton';

export default function MotixTopBar() {
  return (
    <aside
      aria-label="Urgent hotline announcement"
      className="motix-topbar-aside"
    >
      <div className="motix-topbar-container">
        <span className="motix-topbar-label">Need quick automotive help or roadside advice?</span>
        <div className="motix-topbar-phone-group">
          <Phone className="motix-topbar-phone-icon" aria-hidden="true" />
          <div className="motix-topbar-phone-item">
            <a
              href="tel:09063598012"
              className="motix-topbar-phone-link"
              aria-label="Call Mel Gives Car Solution at 0906-359-8012"
            >
              0906-359-8012
            </a>
            <CopyPhoneNumberButton
              phoneNumber="0906-359-8012"
              variant="ghost"
              size="xs"
              accessibleLabel="Copy 0906-359-8012 hotline"
            />
          </div>
          <span className="motix-topbar-separator">/</span>
          <div className="motix-topbar-phone-item">
            <a
              href="tel:09332610344"
              className="motix-topbar-phone-link"
              aria-label="Call Mel Gives Car Solution at 0933-261-0344"
            >
              0933-261-0344
            </a>
            <CopyPhoneNumberButton
              phoneNumber="0933-261-0344"
              variant="ghost"
              size="xs"
              accessibleLabel="Copy 0933-261-0344 hotline"
            />
          </div>
        </div>
      </div>
    </aside>
  );
}

