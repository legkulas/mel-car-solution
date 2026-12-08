import React from 'react';
import { Phone } from 'lucide-react';

export default function MotixTopBar() {
  return (
    <aside
      aria-label="Urgent hotline announcement"
      className="bg-[#f4581f] text-white text-xs font-semibold py-2 px-4 text-center border-b border-[#dc450e] tracking-wide"
    >
      <div className="max-w-6xl mx-auto flex items-center justify-center gap-2">
        <span>Need quick automotive help or roadside advice?</span>
        <a
          href="tel:09178882277"
          className="font-extrabold underline hover:text-orange-100 inline-flex items-center gap-1 transition-interactive"
        >
          <Phone className="w-3 h-3 inline" aria-hidden="true" />
          <span>Call us: 0917-888-2277</span>
        </a>
      </div>
    </aside>
  );
}
