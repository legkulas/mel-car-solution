import React from 'react';
import { MapPin, Clock, Phone, Navigation, ShieldCheck } from 'lucide-react';
import CopyPhoneNumberButton from './CopyPhoneNumberButton';
import ScrollReveal from './ScrollReveal';

export default function WorkshopLocationSection() {
  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="py-14 bg-gradient-to-b from-white via-orange-50/20 to-[#f5f5f5] border-t border-gray-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-3xl border-2 border-slate-200 p-6 sm:p-8 lg:p-10 shadow-lg flex flex-col lg:flex-row items-stretch justify-between gap-8">
          {/* Workshop Details & Hours */}
          <ScrollReveal animation="slide-left" className="flex-1 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#fff3ed] text-[#f4581f] text-xs font-bold mb-3 border border-[#fed5c2]">
                <Navigation className="w-3.5 h-3.5 text-[#f4581f]" aria-hidden="true" />
                <span>Madaling Puntahan · Waze & Google Maps Ready</span>
              </div>

              <h2
                id="location-heading"
                className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight"
              >
                Bisitahin ang Aming Talyer
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 font-medium leading-relaxed">
                May maluwag na customer lounge na may aircon, high-speed Wi-Fi, at transparent glass view kung saan puwede mong panoorin ang paggawa sa iyong sasakyan.
              </p>

              {/* Info Items */}
              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-3 text-xs sm:text-sm">
                  <div className="p-2 rounded-xl bg-[#fff3ed] text-[#f4581f] shrink-0 border border-[#fed5c2]">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <strong className="block text-slate-900 font-extrabold">Address & Lokasyon</strong>
                    <span className="text-slate-600 block mt-0.5">
                      Mel Gives Car Solution Workshop, Service Road, Metro Manila
                    </span>
                    <span className="text-[11px] font-bold text-[#f4581f]">
                      (5 minuto mula sa highway exit, accessible para sa lahat ng sedans at SUVs)
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-xs sm:text-sm">
                  <div className="p-2 rounded-xl bg-[#fff3ed] text-[#f4581f] shrink-0 border border-[#fed5c2]">
                    <Clock className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <strong className="block text-slate-900 font-extrabold">Oras ng Operasyon</strong>
                    <span className="text-slate-600 block mt-0.5">
                      Lunes hanggang Sabado: 8:00 AM – 5:00 PM
                    </span>
                    <span className="text-[11px] text-slate-500 font-medium">
                      Linggo: Reserved for emergency fleet diagnostics
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-xs sm:text-sm">
                  <div className="p-2 rounded-xl bg-emerald-50 text-emerald-700 shrink-0 border border-emerald-200">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <strong className="block text-slate-900 font-extrabold">Hotline & Customer Support</strong>
                    <div className="flex flex-wrap items-center gap-3 mt-1">
                      <div className="inline-flex items-center gap-1.5">
                        <a
                          href="tel:09063598012"
                          className="font-black text-emerald-800 hover:text-emerald-950 underline text-sm"
                        >
                          0906 359 8012
                        </a>
                        <CopyPhoneNumberButton phoneNumber="0906-359-8012" variant="badge" />
                      </div>
                      <span className="text-slate-400">·</span>
                      <div className="inline-flex items-center gap-1.5">
                        <a
                          href="tel:09332610344"
                          className="font-black text-emerald-800 hover:text-emerald-950 underline text-sm"
                        >
                          0933 261 0344
                        </a>
                        <CopyPhoneNumberButton phoneNumber="0933-261-0344" variant="badge" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Reassurance Banner */}
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-900 font-bold">
              <ShieldCheck className="w-4 h-4 text-[#f4581f] shrink-0" aria-hidden="true" />
              <span>Garantisadong walang singitan kapag may confirmed online appointment.</span>
            </div>
          </ScrollReveal>

          {/* Quick Contact & Action Card */}
          <ScrollReveal animation="slide-right" delayMs={120} className="w-full lg:w-80 bg-[#fff3ed] border-2 border-[#fed5c2] rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#f4581f]">
                Pang-Araw-Araw o Bago Mag-Byahe
              </span>
              <h3 className="text-lg font-black text-slate-950 mt-1">
                Kailangan ng agarang payo bago bumyahe?
              </h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Tumawag o mag-text sa aming chief mechanic bago umalis para sa Tagaytay, Baguio, o Bicol. Libreng konsultasyon sa telepono.
              </p>
            </div>

            <div className="mt-6 space-y-2.5">
              <a
                href="tel:09063598012"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-extrabold text-xs shadow-md transition-interactive hover:scale-[1.01] active:scale-[0.99]"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Tumawag sa Mekaniko</span>
              </a>
              <a
                href="#booking-wizard"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#f4581f] hover:bg-[#dc450e] active:bg-[#c43c0c] text-white font-extrabold text-xs shadow-md transition-interactive hover:scale-[1.01] active:scale-[0.99]"
              >
                <span>Mag-book ng Bay Slot</span>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
