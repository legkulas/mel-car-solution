'use client';

import React from 'react';
import { Phone } from 'lucide-react';
import CopyPhoneNumberButton from './CopyPhoneNumberButton';

export default function MotixTopBar() {
  return (
    <aside
      aria-label="Urgent hotline announcement"
      className="bg-[#f4581f] text-white text-xs font-semibold py-2 px-4 text-center border-b border-[#dc450e] tracking-wide"
    >
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
        <span>Need quick automotive help or roadside advice?</span>
        <div className="inline-flex items-center gap-2">
          <Phone className="w-3 h-3 inline text-white" aria-hidden="true" />
          <div className="inline-flex items-center gap-1">
            <a
              href="tel:09063598012"
              className="font-extrabold underline hover:text-orange-100 transition-interactive"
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
          <span className="text-orange-200">/</span>
          <div className="inline-flex items-center gap-1">
            <a
              href="tel:09332610344"
              className="font-extrabold underline hover:text-orange-100 transition-interactive"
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

