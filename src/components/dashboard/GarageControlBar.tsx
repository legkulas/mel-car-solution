'use client';

/**
 * GarageControlBar Component
 * 1-Tap Workshop Status Controls allowing Kuya Mel to toggle between
 * 'open', 'lunch_pause', and 'day_closed' with immediate persistence.
 */

import React from 'react';
import { Calendar } from 'lucide-react';
import { useGarageStatus } from '@/context/GarageStatusContext';
import { useLanguage } from '@/context/LanguageContext';

export default function GarageControlBar() {
  const { garageStatus, setGarageStatus } = useGarageStatus();
  const { translations } = useLanguage();
  const d = translations.dashboard;

  return (
    <section aria-label="1-Tap Garage Status Controls" className="mel-dashboard-garage-control">
      <div className="mel-dashboard-garage-control-label-group">
        <span className="mel-dashboard-garage-control-title">
          <Calendar className="mel-dashboard-garage-control-icon" aria-hidden="true" />
          <span>{d.statusSectionTitle}:</span>
        </span>
      </div>

      <div className="mel-dashboard-garage-control-btns">
        <button
          type="button"
          onClick={() => setGarageStatus('open')}
          className={`mel-dashboard-status-toggle-btn ${
            garageStatus === 'open'
              ? 'mel-dashboard-status-toggle-btn-open'
              : 'mel-dashboard-status-toggle-btn-inactive'
          }`}
        >
          {d.statusOpen}
        </button>
        <button
          type="button"
          onClick={() => setGarageStatus('lunch_pause')}
          className={`mel-dashboard-status-toggle-btn ${
            garageStatus === 'lunch_pause'
              ? 'mel-dashboard-status-toggle-btn-pause'
              : 'mel-dashboard-status-toggle-btn-inactive'
          }`}
        >
          {d.statusLunch}
        </button>
        <button
          type="button"
          onClick={() => setGarageStatus('day_closed')}
          className={`mel-dashboard-status-toggle-btn ${
            garageStatus === 'day_closed'
              ? 'mel-dashboard-status-toggle-btn-closed'
              : 'mel-dashboard-status-toggle-btn-inactive'
          }`}
        >
          {d.statusClosed}
        </button>
      </div>
    </section>
  );
}
