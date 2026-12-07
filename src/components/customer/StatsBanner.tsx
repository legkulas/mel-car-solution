import React from 'react';
import { Award, Wrench, ShieldCheck, Star } from 'lucide-react';

interface StatItem {
  icon: React.ReactNode;
  value: string;
  label: string;
  sublabel: string;
}

const STATS: StatItem[] = [
  {
    icon: <Award className="w-5 h-5 text-blue-600" aria-hidden="true" />,
    value: '15+',
    label: 'Taon ng Serbisyo',
    sublabel: 'Dedicated mechanic expertise in Metro Manila',
  },
  {
    icon: <Wrench className="w-5 h-5 text-blue-600" aria-hidden="true" />,
    value: '12,500+',
    label: 'Sasakyang Naayos',
    sublabel: 'Sedans, MPVs, SUVs & Commercial Vans',
  },
  {
    icon: <ShieldCheck className="w-5 h-5 text-blue-600" aria-hidden="true" />,
    value: '100%',
    label: 'Guaranteed Slot',
    sublabel: '1 Car : 1 Bay system (Walang singitan o pila)',
  },
  {
    icon: <Star className="w-5 h-5 text-amber-500 fill-amber-400" aria-hidden="true" />,
    value: '4.9 / 5',
    label: 'Driver Trust Score',
    sublabel: 'Mula sa 1,800+ local motorist reviews',
  },
];

export default function StatsBanner() {
  return (
    <section
      aria-label="Workshop achievements and performance numbers"
      className="bg-gradient-to-b from-blue-50/70 to-white py-10 border-b border-blue-100"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {STATS.map((stat, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-4 sm:p-5 border-2 border-blue-100 shadow-xs hover:border-blue-300 hover:shadow-md transition-all duration-200 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="p-2 rounded-xl bg-blue-50 border border-blue-100">
                  {stat.icon}
                </span>
                <span className="text-[11px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md">
                  Verified
                </span>
              </div>
              <div>
                <span className="block text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  {stat.value}
                </span>
                <span className="block text-xs sm:text-sm font-extrabold text-blue-900 mt-0.5">
                  {stat.label}
                </span>
                <p className="text-[11px] sm:text-xs text-slate-600 mt-1 leading-snug">
                  {stat.sublabel}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
