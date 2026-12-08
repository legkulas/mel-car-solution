import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Phone, LayoutDashboard } from 'lucide-react';

export default function MotixHeader() {
  return (
    <header
      role="banner"
      className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-2xs"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-18 sm:h-20 flex items-center justify-between">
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

        {/* Center Nav Links Inspired by MOTIX */}
        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-8 text-sm font-bold text-slate-700"
        >
          <a href="#services" className="hover:text-[#f4581f] transition-interactive">
            Services
          </a>
          <a href="#about" className="hover:text-[#f4581f] transition-interactive">
            About Us
          </a>
          <a href="#reviews" className="hover:text-[#f4581f] transition-interactive">
            Reviews
          </a>
          <a href="#faq" className="hover:text-[#f4581f] transition-interactive">
            FAQ
          </a>
          <a href="#contact" className="hover:text-[#f4581f] transition-interactive">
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
            <a
              href="tel:09063598012"
              className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-lg bg-[#f4581f] hover:bg-[#dc450e] active:bg-[#c43c0c] text-white font-extrabold text-xs sm:text-sm shadow-md shadow-[#f4581f]/25 transition-interactive hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              aria-label="Call Mel Gives Car Solution at 0906-359-8012"
            >
              <Phone className="w-3.5 h-3.5 hidden xs:inline" aria-hidden="true" />
              <span>0906-359-8012</span>
            </a>
            <a
              href="tel:09332610344"
              className="hidden lg:inline-flex items-center gap-1.5 px-3 py-2 sm:py-2.5 rounded-lg border-2 border-[#f4581f] text-[#f4581f] hover:bg-[#fff3ed] font-extrabold text-xs sm:text-sm transition-interactive hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              aria-label="Call Mel Gives Car Solution at 0933-261-0344"
            >
              <span>0933-261-0344</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
