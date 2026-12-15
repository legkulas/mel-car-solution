'use client';

/**
 * ScheduleDatePicker Component
 * Full-width Google Calendar-style date picker and sleek dropdown time picker
 * matched to reference design:
 * - 100% width date picker with 1-year horizon monthly grid
 * - Quick date shortcut chips (Today, Tomorrow, Saturday, Next Week, Next Month)
 * - Directly integrated time picker below selected date summary
 * - "Use 24-hour format" toggle switch
 * - [ Hour ˇ ] : [ Minute ˇ ] [ AM/PM ˇ ] dropdowns
 * - Live service window calculation & strict Next Step button state validation
 */

import React, { useState, useMemo } from 'react';
import { AppointmentTimeSlot } from '@/types/booking';
import { useLanguage } from '@/context/LanguageContext';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  CalendarDays,
  CheckCircle2,
  Info,
} from 'lucide-react';

export interface ScheduleDatePickerProps {
  selectedDateIso: string;
  selectedSlot: AppointmentTimeSlot | null;
  serviceDurationMinutes?: number;
  serviceName?: string;
  onScheduleChange: (slot: AppointmentTimeSlot | null, dateIso: string) => void;
}

const MONTH_NAMES = [
  { en: 'January', fil: 'Enero' },
  { en: 'February', fil: 'Pebrero' },
  { en: 'March', fil: 'Marso' },
  { en: 'April', fil: 'Abril' },
  { en: 'May', fil: 'Mayo' },
  { en: 'June', fil: 'Hunyo' },
  { en: 'July', fil: 'Hulyo' },
  { en: 'August', fil: 'Agosto' },
  { en: 'September', fil: 'Setyembre' },
  { en: 'October', fil: 'Oktubre' },
  { en: 'November', fil: 'Nobyembre' },
  { en: 'December', fil: 'Disyembre' },
];

const HOUR_OPTIONS_12 = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'];
const HOUR_OPTIONS_24 = [
  '00', '01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11',
  '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23',
];
const MINUTE_OPTIONS = ['00', '05', '10', '15', '20', '25', '30', '35', '40', '45', '50', '55'];

/**
 * Safely formats a Date object into a YYYY-MM-DD local timezone string.
 */
function toLocalIsoDateString(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function ScheduleDatePicker({
  selectedDateIso,
  selectedSlot,
  serviceDurationMinutes = 60,
  serviceName,
  onScheduleChange,
}: ScheduleDatePickerProps) {
  const { language, translations } = useLanguage();
  const t = translations.wizard;

  // Today reference at 00:00:00 local time
  const todayDateObj = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const todayIsoString = useMemo(
    () => toLocalIsoDateString(todayDateObj),
    [todayDateObj]
  );

  // 1-Year maximum reservation boundary
  const maxSelectableDateObj = useMemo(() => {
    const d = new Date(todayDateObj);
    d.setDate(d.getDate() + 365);
    return d;
  }, [todayDateObj]);

  // Calendar View month & year (Google Calendar navigation)
  const [calendarViewYear, setCalendarViewYear] = useState<number>(() => {
    try {
      const [y] = selectedDateIso.split('-').map(Number);
      return y || new Date().getFullYear();
    } catch {
      return new Date().getFullYear();
    }
  });

  const [calendarViewMonth, setCalendarViewMonth] = useState<number>(() => {
    try {
      const [, m] = selectedDateIso.split('-').map(Number);
      return m ? m - 1 : new Date().getMonth();
    } catch {
      return new Date().getMonth();
    }
  });

  // 24-hour format toggle switch
  const [is24HourFormat, setIs24HourFormat] = useState<boolean>(false);

  // Initial time resolution from existing selectedSlot or default reference values (09:15 AM)
  const initialTimeValues = useMemo(() => {
    if (selectedSlot?.startDateTimeIso) {
      try {
        const slotDate = new Date(selectedSlot.startDateTimeIso);
        const rawH = slotDate.getHours();
        const rawM = slotDate.getMinutes();
        const period: 'AM' | 'PM' = rawH >= 12 ? 'PM' : 'AM';
        const h12 = rawH % 12 === 0 ? 12 : rawH % 12;

        return {
          hour: String(h12).padStart(2, '0'),
          minute: String(rawM).padStart(2, '0'),
          period,
          hasInitialSelection: true,
        };
      } catch {
        // Fallback to default
      }
    }

    return {
      hour: '09',
      minute: '15',
      period: 'AM' as const,
      hasInitialSelection: false,
    };
  }, [selectedSlot]);

  const [selectedHour, setSelectedHour] = useState<string>(initialTimeValues.hour);
  const [selectedMinute, setSelectedMinute] = useState<string>(initialTimeValues.minute);
  const [selectedPeriod, setSelectedPeriod] = useState<'AM' | 'PM'>(initialTimeValues.period);
  const [hasUserSelectedTime, setHasUserSelectedTime] = useState<boolean>(
    initialTimeValues.hasInitialSelection
  );

  // Helper to construct and emit AppointmentTimeSlot whenever date or time updates
  const emitScheduleUpdate = (
    dateIso: string,
    hourStr: string,
    minStr: string,
    period: 'AM' | 'PM',
    is24h: boolean
  ) => {
    if (!dateIso || !hourStr || !minStr) {
      onScheduleChange(null, dateIso);
      return;
    }

    try {
      const [year, month, day] = dateIso.split('-').map(Number);
      let hour = parseInt(hourStr, 10);
      const minutes = parseInt(minStr, 10);

      if (!is24h) {
        if (period === 'PM' && hour < 12) {
          hour += 12;
        } else if (period === 'AM' && hour === 12) {
          hour = 0;
        }
      }

      const startDate = new Date(year, month - 1, day, hour, minutes, 0, 0);
      const durationMs = serviceDurationMinutes * 60 * 1000;
      const endDate = new Date(startDate.getTime() + durationMs);

      const formatOptions: Intl.DateTimeFormatOptions = {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      };

      const startDisplay = startDate.toLocaleTimeString([], formatOptions);
      const endDisplay = endDate.toLocaleTimeString([], formatOptions);
      const formattedDisplayLabel = `${startDisplay} – ${endDisplay}`;

      const createdSlot: AppointmentTimeSlot = {
        startDateTimeIso: startDate.toISOString(),
        endDateTimeIso: endDate.toISOString(),
        formattedDisplayLabel,
        isAvailableForBooking: true,
      };

      onScheduleChange(createdSlot, dateIso);
    } catch {
      onScheduleChange(null, dateIso);
    }
  };

  const handleHourChange = (newHour: string) => {
    setSelectedHour(newHour);
    setHasUserSelectedTime(true);
    emitScheduleUpdate(selectedDateIso, newHour, selectedMinute, selectedPeriod, is24HourFormat);
  };

  const handleMinuteChange = (newMinute: string) => {
    setSelectedMinute(newMinute);
    setHasUserSelectedTime(true);
    emitScheduleUpdate(selectedDateIso, selectedHour, newMinute, selectedPeriod, is24HourFormat);
  };

  const handlePeriodChange = (newPeriod: 'AM' | 'PM') => {
    setSelectedPeriod(newPeriod);
    setHasUserSelectedTime(true);
    emitScheduleUpdate(selectedDateIso, selectedHour, selectedMinute, newPeriod, is24HourFormat);
  };

  const handleToggle24Hour = () => {
    const next24 = !is24HourFormat;
    setIs24HourFormat(next24);

    if (next24) {
      let h = parseInt(selectedHour, 10);
      if (selectedPeriod === 'PM' && h < 12) {
        h += 12;
      } else if (selectedPeriod === 'AM' && h === 12) {
        h = 0;
      }
      const newHour = String(h).padStart(2, '0');
      setSelectedHour(newHour);

      if (hasUserSelectedTime) {
        emitScheduleUpdate(selectedDateIso, newHour, selectedMinute, selectedPeriod, true);
      }
    } else {
      const h24 = parseInt(selectedHour, 10);
      const newPeriod: 'AM' | 'PM' = h24 >= 12 ? 'PM' : 'AM';
      const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
      const newHour = String(h12).padStart(2, '0');
      setSelectedHour(newHour);
      setSelectedPeriod(newPeriod);

      if (hasUserSelectedTime) {
        emitScheduleUpdate(selectedDateIso, newHour, selectedMinute, newPeriod, false);
      }
    }
  };

  const handleConfirmDefaultTime = () => {
    setHasUserSelectedTime(true);
    emitScheduleUpdate(selectedDateIso, selectedHour, selectedMinute, selectedPeriod, is24HourFormat);
  };

  // Google Calendar navigation
  const canNavigateToPrevMonth = useMemo(() => {
    const candidate = new Date(calendarViewYear, calendarViewMonth - 1, 1);
    const currentMonthStart = new Date(
      todayDateObj.getFullYear(),
      todayDateObj.getMonth(),
      1
    );
    return candidate.getTime() >= currentMonthStart.getTime();
  }, [calendarViewYear, calendarViewMonth, todayDateObj]);

  const canNavigateToNextMonth = useMemo(() => {
    const candidate = new Date(calendarViewYear, calendarViewMonth + 1, 1);
    const maxSelectableMonth = new Date(
      maxSelectableDateObj.getFullYear(),
      maxSelectableDateObj.getMonth(),
      1
    );
    return candidate.getTime() <= maxSelectableMonth.getTime();
  }, [calendarViewYear, calendarViewMonth, maxSelectableDateObj]);

  const handlePrevMonth = () => {
    if (canNavigateToPrevMonth) {
      if (calendarViewMonth === 0) {
        setCalendarViewYear((prev) => prev - 1);
        setCalendarViewMonth(11);
      } else {
        setCalendarViewMonth((prev) => prev - 1);
      }
    }
  };

  const handleNextMonth = () => {
    if (canNavigateToNextMonth) {
      if (calendarViewMonth === 11) {
        setCalendarViewYear((prev) => prev + 1);
        setCalendarViewMonth(0);
      } else {
        setCalendarViewMonth((prev) => prev + 1);
      }
    }
  };

  const handleJumpToToday = () => {
    const now = new Date();
    setCalendarViewYear(now.getFullYear());
    setCalendarViewMonth(now.getMonth());
    const todayIso = toLocalIsoDateString(now);
    handleSelectDate(todayIso);
  };

  const handleSelectDate = (dateIso: string) => {
    if (hasUserSelectedTime) {
      emitScheduleUpdate(dateIso, selectedHour, selectedMinute, selectedPeriod, is24HourFormat);
    } else {
      onScheduleChange(null, dateIso);
    }
  };

  const handleQuickChipSelect = (offsetDays: number) => {
    const target = new Date(todayDateObj);
    target.setDate(target.getDate() + offsetDays);
    setCalendarViewYear(target.getFullYear());
    setCalendarViewMonth(target.getMonth());
    const targetIso = toLocalIsoDateString(target);
    handleSelectDate(targetIso);
  };

  // Quick 1-tap booking shortcuts
  const quickDateChips = useMemo(() => {
    const dayOfWeek = todayDateObj.getDay();
    const daysUntilSaturday = dayOfWeek === 6 ? 7 : 6 - dayOfWeek;

    const candidateChips = [
      { label: t.quickChips.today, offsetDays: 0 },
      { label: t.quickChips.tomorrow, offsetDays: 1 },
      { label: t.quickChips.saturday, offsetDays: daysUntilSaturday },
      { label: t.quickChips.nextWeek, offsetDays: 7 },
      { label: t.quickChips.nextMonth, offsetDays: 30 },
    ];

    return candidateChips.filter(
      (chip, idx, self) =>
        idx === self.findIndex((c) => c.offsetDays === chip.offsetDays)
    );
  }, [todayDateObj, t]);

  // Google Calendar 7xN Day Grid generator for the active month view
  const calendarDaysInGrid = useMemo(() => {
    const firstDayOfWeek = new Date(
      calendarViewYear,
      calendarViewMonth,
      1
    ).getDay();

    const totalDaysInMonth = new Date(
      calendarViewYear,
      calendarViewMonth + 1,
      0
    ).getDate();

    const blankLeadingCells = Array.from({ length: firstDayOfWeek }, (_, idx) => ({
      key: `blank-${idx}`,
      dayNumber: null,
      isoString: '',
      isPast: false,
      isBeyondMax: false,
      isToday: false,
      isSelected: false,
      isDisabled: true,
    }));

    const dateCells = Array.from({ length: totalDaysInMonth }, (_, idx) => {
      const dayNumber = idx + 1;
      const dateInstance = new Date(
        calendarViewYear,
        calendarViewMonth,
        dayNumber
      );
      dateInstance.setHours(0, 0, 0, 0);

      const isoString = toLocalIsoDateString(dateInstance);
      const isPast = dateInstance.getTime() < todayDateObj.getTime();
      const isBeyondMax = dateInstance.getTime() > maxSelectableDateObj.getTime();
      const isToday = isoString === todayIsoString;
      const isSelected = isoString === selectedDateIso;
      const isDisabled = isPast || isBeyondMax;

      return {
        key: isoString,
        dayNumber,
        isoString,
        isPast,
        isBeyondMax,
        isToday,
        isSelected,
        isDisabled,
      };
    });

    return [...blankLeadingCells, ...dateCells];
  }, [
    calendarViewYear,
    calendarViewMonth,
    selectedDateIso,
    todayDateObj,
    maxSelectableDateObj,
    todayIsoString,
  ]);

  const formattedSelectedDateDisplay = useMemo(() => {
    try {
      const [y, m, d] = selectedDateIso.split('-').map(Number);
      const selected = new Date(y, m - 1, d);
      return selected.toLocaleDateString(language === 'TL' ? 'fil-PH' : 'en-PH', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      });
    } catch {
      return selectedDateIso;
    }
  }, [selectedDateIso, language]);

  return (
    <div className="mel-schedule-workflow-container w-full flex flex-col gap-4">
      {/* Date Picker Container (Full Width 100%) */}
      <div className="mel-calendar-container w-full">
        {/* Quick Date Shortcut Chips */}
        <div
          role="group"
          aria-label="Quick date options"
          className="mel-calendar-quick-chips"
        >
          <span className="mel-calendar-quick-label">
            <CalendarDays className="w-3.5 h-3.5 text-[#CE7F20]" aria-hidden="true" />
            <span>{t.quickShortcutLabel}</span>
          </span>
          {quickDateChips.map((chip) => {
            const chipTarget = new Date(todayDateObj);
            chipTarget.setDate(chipTarget.getDate() + chip.offsetDays);
            const chipIso = toLocalIsoDateString(chipTarget);
            const isChipActive = selectedDateIso === chipIso;

            return (
              <button
                key={chip.label}
                type="button"
                aria-pressed={isChipActive}
                onClick={() => handleQuickChipSelect(chip.offsetDays)}
                className={`mel-calendar-chip-btn ${
                  isChipActive
                    ? 'mel-calendar-chip-btn-active'
                    : 'mel-calendar-chip-btn-inactive'
                }`}
              >
                <span>{chip.label}</span>
              </button>
            );
          })}
        </div>

        {/* Calendar Month & Navigation Header */}
        <div className="mel-calendar-header">
          <div className="mel-calendar-month-group">
            <h4 className="mel-calendar-month-title">
              {language === 'TL' ? MONTH_NAMES[calendarViewMonth].fil : MONTH_NAMES[calendarViewMonth].en} {calendarViewYear}
            </h4>
          </div>

          <div className="mel-calendar-nav-group">
            <button
              type="button"
              onClick={handleJumpToToday}
              className="mel-calendar-today-btn"
              title={t.calendarTodayTitle}
            >
              {t.calendarTodayBtn}
            </button>
            <button
              type="button"
              onClick={handlePrevMonth}
              disabled={!canNavigateToPrevMonth}
              aria-label={t.prevMonthAria}
              className="mel-calendar-nav-btn"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNextMonth}
              disabled={!canNavigateToNextMonth}
              aria-label={t.nextMonthAria}
              className="mel-calendar-nav-btn"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Weekday Labels Header */}
        <div className="mel-calendar-weekdays" role="row">
          {t.weekdays.map((weekday, wIdx) => (
            <div
              key={wIdx}
              role="columnheader"
              aria-label={weekday.full}
              className="mel-calendar-weekday"
            >
              <span>{weekday.short}</span>
            </div>
          ))}
        </div>

        {/* Days Grid */}
        <div
          role="grid"
          aria-label={`${MONTH_NAMES[calendarViewMonth].en} ${calendarViewYear} calendar`}
          className="mel-calendar-grid"
        >
          {calendarDaysInGrid.map((cell) => {
            if (cell.dayNumber === null) {
              return (
                <div
                  key={cell.key}
                  className="mel-calendar-day-blank"
                  aria-hidden="true"
                />
              );
            }

            return (
              <button
                key={cell.key}
                type="button"
                disabled={cell.isDisabled}
                aria-label={`${cell.dayNumber} ${MONTH_NAMES[calendarViewMonth].en} ${calendarViewYear}`}
                aria-pressed={cell.isSelected}
                aria-disabled={cell.isDisabled}
                onClick={() => handleSelectDate(cell.isoString)}
                className={`mel-calendar-day-btn ${
                  cell.isSelected
                    ? 'mel-calendar-day-selected'
                    : cell.isDisabled
                    ? 'mel-calendar-day-disabled'
                    : 'mel-calendar-day-default'
                } ${cell.isToday ? 'mel-calendar-day-today' : ''}`}
              >
                <span className="mel-calendar-day-number">{cell.dayNumber}</span>
                {cell.isToday && (
                  <span className="mel-calendar-day-today-badge">
                    {t.todayBadge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Date Summary */}
        <div className="mel-calendar-selected-summary">
          <div className="mel-calendar-selected-date-box flex items-center gap-2">
            <Calendar className="w-4 h-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
            <span className="text-xs font-medium">
              {t.selectedDatePrefix}{' '}
              <strong className="text-zinc-900 dark:text-zinc-100 font-bold">
                {formattedSelectedDateDisplay}
              </strong>
            </span>
          </div>
        </div>

        {/* Time Picker From Reference Image - placed directly below .mel-calendar-selected-summary */}
        <div className="mel-reference-time-picker-section mt-4 pt-4 border-t border-zinc-200 dark:border-zinc-800 flex flex-col gap-3">
          {/* Top Row: "Use 24-hour format" toggle */}
          <div className="mel-time-picker-toggle-row flex items-center justify-between sm:justify-start sm:gap-4">
            <span className="mel-time-picker-toggle-label text-sm font-medium text-zinc-700 dark:text-zinc-300 select-none">
              {language === 'TL' ? 'Gamitin ang 24-hour format' : 'Use 24-hour format'}
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={is24HourFormat}
              onClick={handleToggle24Hour}
              className={`mel-time-picker-switch-button relative inline-flex h-5.5 w-10 shrink-0 cursor-pointer rounded-full p-0.5 border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                is24HourFormat ? 'bg-amber-600' : 'bg-zinc-200 dark:bg-zinc-700'
              }`}
            >
              <span
                aria-hidden="true"
                className={`mel-time-picker-switch-knob pointer-events-none inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow-xs ring-0 transition duration-200 ease-in-out ${
                  is24HourFormat ? 'translate-x-4.5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Bottom Row: [ Hour ˇ ] : [ Minute ˇ ] [ AM/PM ˇ ] */}
          <div className="mel-time-picker-controls-row flex items-center gap-2">
            {/* Hour select */}
            <div className="mel-time-picker-select-wrapper relative inline-flex items-center">
              <select
                value={selectedHour}
                onChange={(e) => handleHourChange(e.target.value)}
                aria-label={language === 'TL' ? 'Oras' : 'Hour'}
                className="mel-time-picker-select h-10 min-w-16 sm:min-w-18 px-3 pr-7 appearance-none rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-sm font-semibold text-zinc-900 dark:text-zinc-100 hover:border-zinc-300 dark:hover:border-zinc-600 focus:outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer transition-interactive text-center"
              >
                {(is24HourFormat ? HOUR_OPTIONS_24 : HOUR_OPTIONS_12).map((h) => (
                  <option key={h} value={h} className="bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100">
                    {h}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="mel-time-picker-select-chevron w-3.5 h-3.5 text-zinc-400 absolute right-2.5 pointer-events-none"
                aria-hidden="true"
              />
            </div>

            {/* Separator colon */}
            <span className="mel-time-picker-separator text-base font-bold text-zinc-500 dark:text-zinc-400 px-0.5 select-none" aria-hidden="true">
              :
            </span>

            {/* Minute select */}
            <div className="mel-time-picker-select-wrapper relative inline-flex items-center">
              <select
                value={selectedMinute}
                onChange={(e) => handleMinuteChange(e.target.value)}
                aria-label={language === 'TL' ? 'Minuto' : 'Minute'}
                className="mel-time-picker-select h-10 min-w-16 sm:min-w-18 px-3 pr-7 appearance-none rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-sm font-semibold text-zinc-900 dark:text-zinc-100 hover:border-zinc-300 dark:hover:border-zinc-600 focus:outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer transition-interactive text-center"
              >
                {MINUTE_OPTIONS.map((m) => (
                  <option key={m} value={m} className="bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100">
                    {m}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="mel-time-picker-select-chevron w-3.5 h-3.5 text-zinc-400 absolute right-2.5 pointer-events-none"
                aria-hidden="true"
              />
            </div>

            {/* AM/PM select (Only when 12-hour format is active) */}
            {!is24HourFormat && (
              <div className="mel-time-picker-select-wrapper relative inline-flex items-center">
                <select
                  value={selectedPeriod}
                  onChange={(e) => handlePeriodChange(e.target.value as 'AM' | 'PM')}
                  aria-label="AM or PM"
                  className="mel-time-picker-select h-10 min-w-16 sm:min-w-18 px-3 pr-7 appearance-none rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-sm font-semibold text-zinc-900 dark:text-zinc-100 hover:border-zinc-300 dark:hover:border-zinc-600 focus:outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer transition-interactive text-center"
                >
                  <option value="AM" className="bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100">
                    AM
                  </option>
                  <option value="PM" className="bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100">
                    PM
                  </option>
                </select>
                <ChevronDown
                  className="mel-time-picker-select-chevron w-3.5 h-3.5 text-zinc-400 absolute right-2.5 pointer-events-none"
                  aria-hidden="true"
                />
              </div>
            )}
          </div>

          {/* Time Picker Status & Feedback */}
          <div className="mel-time-picker-status-panel pt-1">
            {selectedSlot ? (
              <div className="flex items-center gap-2 p-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-xs text-emerald-900 dark:text-emerald-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                <span className="font-semibold">
                  {language === 'TL' ? 'Kumpirmadong Iskedyul:' : 'Confirmed Schedule:'}{' '}
                  <strong className="font-bold text-emerald-800 dark:text-emerald-300">{selectedSlot.formattedDisplayLabel}</strong>
                  {serviceDurationMinutes ? ` (~${serviceDurationMinutes} mins)` : ''}
                </span>
              </div>
            ) : (
              <div className="flex items-center justify-between flex-wrap gap-2 p-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 text-xs text-amber-900 dark:text-amber-200">
                <div className="flex items-center gap-2">
                  <Info className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" aria-hidden="true" />
                  <span>
                    {language === 'TL'
                      ? 'Pumili o kumpirmahin ang oras upang maging aktibo ang Magpatuloy na button.'
                      : 'Confirm your arrival time to enable the Next Step button.'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleConfirmDefaultTime}
                  className="px-2.5 py-1 rounded-lg text-xs font-bold bg-amber-600 text-white hover:bg-amber-700 transition-interactive cursor-pointer shrink-0"
                >
                  {language === 'TL' ? `Gamitin ang ${selectedHour}:${selectedMinute} ${is24HourFormat ? '' : selectedPeriod}` : `Use ${selectedHour}:${selectedMinute} ${is24HourFormat ? '' : selectedPeriod}`}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
