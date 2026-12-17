'use client';

/**
 * DayBucketNavigator Component
 * Quick day switching strip (Yesterday / Today / Tomorrow / Upcoming)
 * with badge counts reflecting the schedule distribution across dates.
 */

import React from 'react';
import { DayBucketOption } from '@/types/dashboard';
import { useLanguage } from '@/context/LanguageContext';

interface DayBucketNavigatorProps {
  activeDayBucket: DayBucketOption;
  onSelectDayBucket: (bucket: DayBucketOption) => void;
  appointmentsByDayCount: Record<DayBucketOption, number>;
}

export default function DayBucketNavigator({
  activeDayBucket,
  onSelectDayBucket,
  appointmentsByDayCount,
}: DayBucketNavigatorProps) {
  const { translations } = useLanguage();
  const d = translations.dashboard;

  return (
    <section aria-label="Bay schedule day navigator" className="mel-dashboard-day-nav">
      <button
        type="button"
        onClick={() => onSelectDayBucket('yesterday')}
        className={`mel-dashboard-day-nav-btn ${
          activeDayBucket === 'yesterday'
            ? 'mel-dashboard-day-nav-btn-active-yesterday'
            : 'mel-dashboard-day-nav-btn-inactive'
        }`}
      >
        <span>{d.dayYesterday}</span>
        <span className="mel-dashboard-day-nav-count-badge">
          {appointmentsByDayCount.yesterday}
        </span>
      </button>

      <button
        type="button"
        onClick={() => onSelectDayBucket('today')}
        className={`mel-dashboard-day-nav-btn ${
          activeDayBucket === 'today'
            ? 'mel-dashboard-day-nav-btn-active-today'
            : 'mel-dashboard-day-nav-btn-inactive'
        }`}
      >
        <span>{d.dayToday}</span>
        <span className="mel-dashboard-day-nav-count-badge">
          {appointmentsByDayCount.today}
        </span>
      </button>

      <button
        type="button"
        onClick={() => onSelectDayBucket('tomorrow')}
        className={`mel-dashboard-day-nav-btn ${
          activeDayBucket === 'tomorrow'
            ? 'mel-dashboard-day-nav-btn-active-tomorrow'
            : 'mel-dashboard-day-nav-btn-inactive'
        }`}
      >
        <span>{d.dayTomorrow}</span>
        <span className="mel-dashboard-day-nav-count-badge">
          {appointmentsByDayCount.tomorrow}
        </span>
      </button>

      <button
        type="button"
        onClick={() => onSelectDayBucket('upcoming')}
        className={`mel-dashboard-day-nav-btn ${
          activeDayBucket === 'upcoming'
            ? 'mel-dashboard-day-nav-btn-active-today'
            : 'mel-dashboard-day-nav-btn-inactive'
        }`}
      >
        <span>{d.dayUpcoming}</span>
        <span className="mel-dashboard-day-nav-count-badge">
          {appointmentsByDayCount.upcoming}
        </span>
      </button>
    </section>
  );
}
