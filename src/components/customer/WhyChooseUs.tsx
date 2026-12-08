import React from 'react';
import { Banknote, Wrench, ShieldCheck, Gauge, Check } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

interface Pillar {
  icon: React.ReactNode;
  badge: string;
  title: string;
  description: string;
  checklist: string[];
}

const PILLARS: Pillar[] = [
  {
    icon: <Banknote className="w-6 h-6 text-[#f4581f]" aria-hidden="true" />,
    badge: 'Presyong Tapat',
    title: 'Walang Surprise Charges & Pay After Work',
    description:
      'Malinaw ang breakdown ng piyesa at labor bago simulan. Walang hidden fees o sapilitang upgrade. Bayaran lamang sa talyer pagkatapos ng test drive.',
    checklist: ['Upfront quote bago galawin ang sasakyan', 'GCash, Maya, at Cash accepted', 'Walang required advance deposit'],
  },
  {
    icon: <Wrench className="w-6 h-6 text-[#f4581f]" aria-hidden="true" />,
    badge: 'Master Technicians',
    title: 'Dalubhasang Mekaniko & OBD-II Diagnostics',
    description:
      'Certified technicians na kabisado ang Japanese at Asian car models (Toyota, Mitsubishi, Honda, Nissan, Isuzu, Hyundai, Suzuki). Walang hula-hula.',
    checklist: ['Digital OBD-II scanner health report', '15+ taon ng aktwal na repair experience', 'Pina-paliwanag sa may-ari bawat papalitan'],
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-[#f4581f]" aria-hidden="true" />,
    badge: 'Zero Singitan Bay',
    title: '1-Car, 1-Bay Concurrency Guarantee',
    description:
      'Kapag nag-book ka ng oras, nakareserba ang bay para sa iyong kotse. Pinangangalagaan ng aming slot reservation database—walang unahan at walang mahabang pila.',
    checklist: ['Naka-lock ang schedule para sa iyo', 'Mabilis na turnover at on-time release', 'Maluwag na customer waiting lounge'],
  },
  {
    icon: <Gauge className="w-6 h-6 text-[#f4581f]" aria-hidden="true" />,
    badge: 'Tropicalized Quality',
    title: 'Genuine OEM Parts & Extreme-Heat Fluids',
    description:
      'Gumagamit lamang ng de-kalidad at 100% genuine fluids at filters na matibay sa tropical 35°C+ summer heat at bumper-to-bumper city traffic.',
    checklist: ['Extreme-heat rated synthetic motor oils', 'OEM fit oil, air, and cabin filters', 'Underchassis rust and water seal protection'],
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why-us"
      aria-labelledby="why-choose-us-heading"
      className="py-14 bg-white border-t border-gray-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#f4581f] bg-[#fff3ed] px-3 py-1 rounded-full border border-[#fed5c2]">
            Bakit Kami Pinagkakatiwalaan
          </span>
          <h2
            id="why-choose-us-heading"
            className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-950 tracking-tight mt-3"
          >
            Alagang Maaasahan sa Bawat Byahe
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-2 font-medium">
            Apat na haligi ng tapat, mabilis, at de-kalidad na serbisyo para sa iyong pamilya at sasakyan.
          </p>
        </div>

        {/* 4 Pillars Grid Inspired by Reference Sheets 3 & 4 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PILLARS.map((pillar, idx) => (
            <ScrollReveal
              key={idx}
              delayMs={idx * 90}
              animation="fade-up"
              className="bg-white rounded-2xl border-2 border-slate-200 hover:border-[#f4581f] hover:shadow-lg transition-surface hover:-translate-y-0.5 p-6 flex flex-col justify-between group"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#fff3ed] border border-[#fed5c2] flex items-center justify-center mb-4 group-hover:scale-105 transition-interactive">
                  {pillar.icon}
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#f4581f] bg-[#fff3ed] px-2 py-0.5 rounded-md inline-block mb-1 border border-[#fed5c2]">
                  {pillar.badge}
                </span>
                <h3 className="font-extrabold text-slate-900 text-base leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100 space-y-1.5">
                {pillar.checklist.map((item, i) => (
                  <div key={i} className="flex items-center gap-1.5 text-[11px] text-slate-700 font-medium">
                    <Check className="w-3.5 h-3.5 text-[#f4581f] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
