import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import BookingWizard from '@/components/customer/BookingWizard';
import {
  ShieldCheck,
  Clock,
  MapPin,
  Phone,
  LayoutDashboard,
  Droplets,
  Sparkles,
  Banknote,
} from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-gray-900 flex flex-col justify-between font-sans">
      {/* Top Banner & Navigation */}
      <header role="banner" className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b-2 border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-xl overflow-hidden border-2 border-gray-300 bg-black shrink-0 shadow-xs">
              <Image
                src="/logo.jpg"
                alt="Mel Gives Car Solution official shop logo"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div>
              <span className="font-extrabold text-gray-900 tracking-tight text-base sm:text-lg block leading-tight">
                Mel Gives Car Solution
              </span>
              <span className="text-[11px] font-semibold text-blue-700 hidden sm:block">
                Talyer & Maintenance Hub · Metro Manila
              </span>
            </div>
          </div>

          <nav aria-label="Main site navigation" className="flex items-center gap-3 sm:gap-4 text-xs font-bold">
            <a
              href="tel:09178882277"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-300 hover:bg-emerald-100 transition"
              aria-label="Call Mel Gives Car Solution at 0917-888-2277"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
              <span>0917 888 2277</span>
            </a>
            <Link
              href="/dashboard"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border-2 border-gray-200 bg-white hover:bg-gray-100 text-gray-800 transition"
            >
              <LayoutDashboard className="w-3.5 h-3.5 text-gray-600" aria-hidden="true" />
              <span>Mechanic Login</span>
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content Area */}
      <main id="main-content" role="main" className="flex-1">
        {/* Hero Section */}
        <section aria-labelledby="hero-main-heading" className="pt-8 pb-4 text-center px-4 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100 border border-blue-300 text-blue-900 text-xs font-bold mb-3 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-blue-700" aria-hidden="true" />
            <span>Alagang Mekaniko · Certified PMS & Concurrency Bay Booking</span>
          </div>

          <h1
            id="hero-main-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-950 tracking-tight leading-tight"
          >
            Iwas-Tirik Car Maintenance <br className="hidden sm:inline" />
            <span className="text-blue-700">& Guaranteed Bay Booking</span>
          </h1>

          <p className="text-sm sm:text-base text-gray-700 max-w-2xl mx-auto mt-3 font-medium leading-relaxed">
            Built for Philippine driving realities: heavy stop-and-go traffic (EDSA/C5), high summer heat, monsoon flash floods, and long provincial byahe. Guaranteed 1-car, 1-bay reserved slot—<strong>walang singitan, walang mahabang pila</strong>.
          </p>

          {/* Quick-Scan Road Context Badges */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-4 text-xs font-bold">
            <span className="px-3 py-1 rounded-full bg-slate-200 text-slate-800 border border-slate-300">
              🚗 Stop-and-Go Traffic Tested
            </span>
            <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300">
              🌊 Tag-Ulan & Flood Water Defense
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300">
              ⛰️ Provincial Byahe Inspection
            </span>
            <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-900 border border-blue-300">
              💳 GCash / Maya / Cash Accepted
            </span>
          </div>
        </section>

        {/* Customer Interactive Booking Flow */}
        <section aria-label="Appointment reservation tool" className="max-w-5xl mx-auto px-4 sm:px-6 w-full py-4 mb-6">
          <BookingWizard />
        </section>

        {/* Asian & Philippine Road Realities: Why Alagang Mel Works */}
        <section
          aria-labelledby="local-conditions-heading"
          className="max-w-5xl mx-auto px-4 sm:px-6 py-8 border-t-2 border-gray-200"
        >
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 id="local-conditions-heading" className="text-2xl font-black text-gray-950 tracking-tight">
              Bakit Iba ang Alagang Mel Gives Car Solution?
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-1 font-medium">
              We design every service package specifically around local vehicle maintenance needs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Card 1: Stop-and-Go City Traffic */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-4.5 shadow-xs flex flex-col justify-between">
              <div>
                <div
                  className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center mb-3 font-bold"
                  aria-hidden="true"
                >
                  <Clock className="w-5 h-5" />
                </div>
                <h3 className="font-extrabold text-gray-900 text-sm">Heavy Traffic & Idling PMS</h3>
                <p className="text-xs text-gray-600 mt-1.5 leading-relaxed">
                  2 hours in city traffic causes severe engine oil breakdown and carbon buildup. Our synthetic oil blend is rated for extreme idling temperatures.
                </p>
              </div>
              <div className="mt-3 pt-2 border-t border-gray-100 text-[11px] font-bold text-blue-700">
                ✓ Extended engine life in gridlock
              </div>
            </div>

            {/* Card 2: Tag-ulan & Flood Water */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-4.5 shadow-xs flex flex-col justify-between">
              <div>
                <div
                  className="w-10 h-10 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center mb-3 font-bold"
                  aria-hidden="true"
                >
                  <Droplets className="w-5 h-5" />
                </div>
                <h3 className="font-extrabold text-gray-900 text-sm">Tag-Ulan & Baha Protection</h3>
                <p className="text-xs text-gray-600 mt-1.5 leading-relaxed">
                  Wading through knee-deep rain floods washes away axle grease and rusts underchassis components. We inspect rubber boots, brakes, and wheel bearings.
                </p>
              </div>
              <div className="mt-3 pt-2 border-t border-gray-100 text-[11px] font-bold text-sky-700">
                ✓ Post-monsoon underchassis check
              </div>
            </div>

            {/* Card 3: Zero Singitan Guarantee */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-4.5 shadow-xs flex flex-col justify-between">
              <div>
                <div
                  className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center mb-3 font-bold"
                  aria-hidden="true"
                >
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="font-extrabold text-gray-900 text-sm">Walang Singitan Bay Guarantee</h3>
                <p className="text-xs text-gray-600 mt-1.5 leading-relaxed">
                  Every booked appointment locks out that service bay in our database using PostgreSQL exclusion locks. Walang unahan—nakalaan ang oras para sa iyo.
                </p>
              </div>
              <div className="mt-3 pt-2 border-t border-gray-100 text-[11px] font-bold text-amber-800">
                ✓ 100% Guaranteed slot availability
              </div>
            </div>

            {/* Card 4: Transparent Pricing */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-4.5 shadow-xs flex flex-col justify-between">
              <div>
                <div
                  className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-3 font-bold"
                  aria-hidden="true"
                >
                  <Banknote className="w-5 h-5" />
                </div>
                <h3 className="font-extrabold text-gray-900 text-sm">Bayad sa Shop Pagkatapos</h3>
                <p className="text-xs text-gray-600 mt-1.5 leading-relaxed">
                  Walang advance deposit. Transparent estimate sa simula, at bayaran lamang sa talyer pagkatapos ng trabaho at test drive. GCash, Maya, at Cash.
                </p>
              </div>
              <div className="mt-3 pt-2 border-t border-gray-100 text-[11px] font-bold text-emerald-700">
                ✓ No hidden charges, no surprises
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer Landmark with Contact and Address */}
      <footer role="contentinfo" className="bg-white border-t-2 border-gray-200 py-6 text-xs text-gray-600">
        <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <address className="flex flex-col sm:flex-row items-center gap-2 not-italic text-center sm:text-left">
            <span className="flex items-center gap-1 font-semibold text-gray-800">
              <MapPin className="w-3.5 h-3.5 text-blue-600" aria-hidden="true" />
              Mel Gives Car Solution Workshop · Accessible via SLEX / NLEX Service Roads
            </span>
            <span className="hidden sm:inline text-gray-400">|</span>
            <span className="text-gray-600">Lunes–Sabado 8:00 AM – 5:00 PM</span>
          </address>
          <p className="font-medium text-gray-500">
            © {new Date().getFullYear()} Mel Gives Car Solution. Proudly serving Filipino drivers.
          </p>
        </div>
      </footer>
    </div>
  );
}
