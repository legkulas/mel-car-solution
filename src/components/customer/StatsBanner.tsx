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
    icon: <Award className="w-5 h-5 text-(--primary) transition-interactive" aria-hidden="true" />,
    value: '15+',
    label: 'Taon ng Serbisyo',
    sublabel: 'Dedicated mechanic expertise in Metro Manila',
  },
  {
    icon: <Wrench className="w-5 h-5 text-(--primary) transition-interactive" aria-hidden="true" />,
    value: '12,500+',
    label: 'Sasakyang Naayos',
    sublabel: 'Sedans, MPVs, SUVs & Commercial Vans',
  },
  {
    icon: <ShieldCheck className="w-5 h-5 text-(--accent) transition-interactive" aria-hidden="true" />,
    value: '100%',
    label: 'Guaranteed Slot',
    sublabel: '1 Car sa Garahe (Walang singitan o pila)',
  },
  {
    icon: <Star className="w-5 h-5 text-amber-500 fill-amber-400 transition-interactive" aria-hidden="true" />,
    value: '4.9 / 5',
    label: 'Driver Trust Score',
    sublabel: 'Mula sa 1,800+ local motorist reviews',
  },
];

export default function StatsBanner() {
  return (
    <section
      aria-label="Workshop achievements and performance numbers"
      className="mel-stats-section"
    >
      <div className="mel-stats-container">
        <div className="mel-stats-grid">
          {STATS.map((stat, idx) => (
            <div
              key={idx}
              className="mel-stats-card"
            >
              <div className="mel-stats-card-header">
                <span className="mel-stats-icon-box">
                  {stat.icon}
                </span>
                <span className="mel-stats-badge">
                  Verified
                </span>
              </div>
              <div className="mel-stats-content">
                <span className="mel-stats-value">
                  {stat.value}
                </span>
                <span className="mel-stats-label">
                  {stat.label}
                </span>
                <p className="mel-stats-sublabel">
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
