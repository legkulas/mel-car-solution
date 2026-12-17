'use client';

/**
 * Mechanic Dashboard Page
 * Provides the workshop mechanic with a real-time daily agenda,
 * status lifecycle transitions, customer contact triggers, and bay allocation metrics.
 * Built strictly according to W3C semantic markup and WCAG AA accessibility standards.
 */

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Clock,
  CheckCircle,
  PlayCircle,
  XCircle,
  ChevronLeft,
  PauseCircle,
  Power,
  RefreshCw,
  Database,
  Lock,
} from 'lucide-react';
import { AppointmentLifecycleStatus } from '@/types/booking';
import {
  DashboardAppointmentItem,
  DayBucketOption,
  GarageOperationalStatus,
  StatusFilterOption,
} from '@/types/dashboard';
import {
  fetchLiveDashboardAppointments,
  updateAppointmentLifecycleStatus,
} from '@/app/actions/dashboard';
import { logoutAdmin } from '@/app/actions/auth';
import ThemeSelector from '@/components/customer/ThemeSelector';
import LanguageSelector from '@/components/customer/LanguageSelector';
import { useLanguage } from '@/context/LanguageContext';
import { useGarageStatus } from '@/context/GarageStatusContext';
import GarageControlBar from '@/components/dashboard/GarageControlBar';
import DayBucketNavigator from '@/components/dashboard/DayBucketNavigator';
import DailyMetricsOverview from '@/components/dashboard/DailyMetricsOverview';
import AppointmentQueueCard from '@/components/dashboard/AppointmentQueueCard';
import AdminAuthGate from '@/components/dashboard/AdminAuthGate';







export default function MechanicDashboard() {
  const { language, translations } = useLanguage();
  const d = translations.dashboard;

  const [scheduledAppointments, setScheduledAppointments] = useState<
    DashboardAppointmentItem[]
  >([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isLiveDatabase, setIsLiveDatabase] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [activeFilterTab, setActiveFilterTab] =
    useState<StatusFilterOption>('all');
  const [activeDayBucket, setActiveDayBucket] =
    useState<DayBucketOption>('today');
  const { garageStatus, setGarageStatus } = useGarageStatus();

  useEffect(() => {
    let isCancelled = false;

    async function initializeAppointments() {
      try {
        const response = await fetchLiveDashboardAppointments();

        if (!isCancelled) {
          setScheduledAppointments(response.appointments);
          setIsLiveDatabase(response.isLiveDatabase);

          if (response.errorMessage) {
            setErrorMessage(response.errorMessage);
          }
        }
      } catch (unexpectedError) {
        if (!isCancelled) {
          const errorString =
            unexpectedError instanceof Error
              ? unexpectedError.message
              : 'Error retrieving appointments.';
          setErrorMessage(errorString);
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }

    initializeAppointments();

    return () => {
      isCancelled = true;
    };
  }, []);

  const handleUpdateAppointmentStatus = async (
    targetAppointmentId: string,
    newStatus: AppointmentLifecycleStatus
  ) => {
    const previousAppointments = scheduledAppointments;

    setScheduledAppointments((currentAppointments) =>
      currentAppointments.map((appointment) =>
        appointment.appointmentId === targetAppointmentId
          ? { ...appointment, currentStatus: newStatus }
          : appointment
      )
    );

    try {
      const updateResult = await updateAppointmentLifecycleStatus(
        targetAppointmentId,
        newStatus
      );

      if (!updateResult.isSuccess) {
        setScheduledAppointments(previousAppointments);
        alert(
          `Hindi na-update ang appointment: ${updateResult.errorMessage || 'Pakisubukang muli.'}`
        );
      }
    } catch (mutationException) {
      setScheduledAppointments(previousAppointments);
      const exceptionMessage =
        mutationException instanceof Error
          ? mutationException.message
          : 'Network/mutation failure.';
      alert(`Hindi na-update ang appointment: ${exceptionMessage}`);
    }
  };

  const filteredAppointmentsList = scheduledAppointments.filter(
    (appointment) => {
      if (appointment.dayBucket !== activeDayBucket) {
        return false;
      }

      if (activeFilterTab === 'all') {
        return true;
      }

      return appointment.currentStatus === activeFilterTab;
    }
  );

  const appointmentsByDayCount = {
    yesterday: scheduledAppointments.filter((a) => a.dayBucket === 'yesterday').length,
    today: scheduledAppointments.filter((a) => a.dayBucket === 'today').length,
    tomorrow: scheduledAppointments.filter((a) => a.dayBucket === 'tomorrow').length,
    upcoming: scheduledAppointments.filter((a) => a.dayBucket === 'upcoming').length,
  };

  function renderStatusBadge(status: AppointmentLifecycleStatus) {
    switch (status) {
      case 'completed':
        return (
          <span className="mel-dashboard-badge mel-dashboard-badge-completed">
            <CheckCircle className="mel-dashboard-badge-icon" aria-hidden="true" />
            <span>{d.statusCompletedBadge}</span>
          </span>
        );
      case 'in_progress':
        return (
          <span className="mel-dashboard-badge mel-dashboard-badge-in-progress">
            <PlayCircle className="mel-dashboard-badge-icon" aria-hidden="true" />
            <span>{d.statusInProgressBadge}</span>
          </span>
        );
      case 'cancelled':
        return (
          <span className="mel-dashboard-badge mel-dashboard-badge-cancelled">
            <XCircle className="mel-dashboard-badge-icon" aria-hidden="true" />
            <span>{d.statusCancelledBadge}</span>
          </span>
        );
      default:
        return (
          <span className="mel-dashboard-badge mel-dashboard-badge-confirmed">
            <Clock className="mel-dashboard-badge-icon" aria-hidden="true" />
            <span>{d.statusConfirmedBadge}</span>
          </span>
        );
    }
  }

  const currentDateDisplayString = new Date().toLocaleDateString(
    language === 'TL' ? 'fil-PH' : 'en-US',
    {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }
  );

  const handleLockConsole = async () => {
    await logoutAdmin();
    window.location.reload();
  };

  return (
    <AdminAuthGate>
      <div className="mel-dashboard-root">
      {/* Dashboard Header Banner */}
      <header role="banner" className="mel-dashboard-header">
        <div className="mel-dashboard-header-inner">
          <div className="mel-dashboard-brand-wrap">
            <Link
              href="/"
              className="mel-dashboard-back-btn"
              aria-label="Navigate back to Customer Booking View"
            >
              <ChevronLeft className="mel-dashboard-back-btn-icon" aria-hidden="true" />
            </Link>

            <div className="mel-dashboard-logo-box">
              <Image
                src="/logo.webp"
                alt="Mel Gives Car Solution emblem"
                fill
                sizes="40px"
                className="mel-dashboard-logo-img"
              />
            </div>

            <div className="mel-dashboard-brand-text">
              <h1 className="mel-dashboard-title">
                {d.dashboardTitle}
              </h1>
              <p className="mel-dashboard-subtitle">{d.dashboardSubtitle}</p>
            </div>
          </div>

          <div className="mel-dashboard-header-actions">
            <LanguageSelector />
            <ThemeSelector />

            <button
              type="button"
              onClick={handleLockConsole}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors focus:outline-none focus:ring-2 focus:ring-(--brand)"
              title={language === 'TL' ? 'I-lock ang dashboard' : 'Lock workshop console'}
              aria-label={language === 'TL' ? 'I-lock ang dashboard' : 'Lock workshop console'}
            >
              <Lock className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
              <span>{language === 'TL' ? 'I-lock' : 'Lock'}</span>
            </button>

            {isLiveDatabase ? (
              <span
                className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full border bg-emerald-50 text-emerald-800 border-emerald-300 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800"
                title={d.liveDbTitle}
              >
                <Database className="w-3 h-3 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <span>{d.liveDbBadge}</span>
              </span>
            ) : (
              <span
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border bg-amber-50 text-amber-800 border-amber-300 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800"
                title={d.demoDataTitle}
              >
                <span>{d.demoDataBadge}</span>
              </span>
            )}

            <div className="mel-dashboard-status-indicator-group">
              {garageStatus === 'open' && (
                <span className="mel-dashboard-indicator-pill mel-dashboard-indicator-pill-open">
                  <span className="mel-dashboard-indicator-dot" />
                  {d.statusOpen}
                </span>
              )}
              {garageStatus === 'lunch_pause' && (
                <span className="mel-dashboard-indicator-pill mel-dashboard-indicator-pill-pause">
                  <PauseCircle className="mel-dashboard-indicator-icon-pause" />
                  {d.statusLunch}
                </span>
              )}
              {garageStatus === 'day_closed' && (
                <span className="mel-dashboard-indicator-pill mel-dashboard-indicator-pill-closed">
                  <Power className="mel-dashboard-indicator-icon-closed" />
                  {d.statusClosed}
                </span>
              )}
            </div>
            <span className="mel-dashboard-date-badge" suppressHydrationWarning>
              {currentDateDisplayString}
            </span>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main id="main-content" role="main" className="mel-dashboard-main">
        {errorMessage && (
          <div
            role="alert"
            className="mb-4 p-3 rounded-xl border border-amber-300 bg-amber-50 dark:bg-amber-950/30 text-amber-900 dark:text-amber-200 text-xs flex items-center justify-between"
          >
            <span>Database Notice: {errorMessage} (Serving fallback demo data)</span>
            <button
              type="button"
              onClick={() => setErrorMessage(null)}
              className="font-bold underline ml-2 cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}
        {/* Garage Availability Controls (1-Tap Workshop Status) */}
        <GarageControlBar />

        {/* Day Navigation Strip (Yesterday / Today / Tomorrow / Upcoming) */}
        <DayBucketNavigator
          activeDayBucket={activeDayBucket}
          onSelectDayBucket={setActiveDayBucket}
          appointmentsByDayCount={appointmentsByDayCount}
        />

        {/* Daily Service Bay Metrics */}
        <DailyMetricsOverview scheduledAppointments={scheduledAppointments} />

        {/* Toolbar & Filter Tabs */}
        <section aria-label="Appointment queue filters" className="mel-dashboard-toolbar">
          <div
            role="tablist"
            aria-label="Filter appointments by workflow status"
            className="mel-dashboard-tablist"
          >
            {(['all', 'confirmed', 'in_progress', 'completed'] as const).map(
              (filterTabIdentifier) => {
                const isTabActive = activeFilterTab === filterTabIdentifier;
                const tabDisplayLabel =
                  filterTabIdentifier === 'all'
                    ? d.filterAll
                    : filterTabIdentifier === 'confirmed'
                    ? d.filterQueue
                    : filterTabIdentifier === 'in_progress'
                    ? d.filterInBay
                    : d.filterCompleted;

                return (
                  <button
                    key={filterTabIdentifier}
                    role="tab"
                    type="button"
                    aria-selected={isTabActive}
                    onClick={() => setActiveFilterTab(filterTabIdentifier)}
                    className={`mel-dashboard-tab ${
                      isTabActive
                        ? 'mel-dashboard-tab-active'
                        : 'mel-dashboard-tab-inactive'
                    }`}
                  >
                    {tabDisplayLabel}
                  </button>
                );
              }
            )}
          </div>

          <div className="mel-dashboard-counter">
            {d.appointmentsCount(filteredAppointmentsList.length, activeDayBucket)}
          </div>
        </section>

        {/* Chronological Daily Agenda */}
        <section aria-labelledby="daily-agenda-heading" className="mel-dashboard-agenda-section">
          <h2 id="daily-agenda-heading" className="mel-dashboard-section-heading">
            Today&apos;s Bay Schedule
          </h2>

          {isLoading && scheduledAppointments.length === 0 ? (
            <div
              role="status"
              className="mel-dashboard-empty-state flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-4 h-4 animate-spin text-(--brand)" aria-hidden="true" />
              <span>{d.loadingAppointments}</span>
            </div>
          ) : filteredAppointmentsList.length === 0 ? (
            <div
              role="status"
              className="mel-dashboard-empty-state"
            >
              {d.noAppointmentsTitle} - {d.noAppointmentsDesc}
            </div>
          ) : (
            filteredAppointmentsList.map((appointmentItem) => (
              <AppointmentQueueCard
                key={appointmentItem.appointmentId}
                appointmentItem={appointmentItem}
                activeDayBucket={activeDayBucket}
                onUpdateStatus={handleUpdateAppointmentStatus}
                renderStatusBadge={renderStatusBadge}
              />
            ))
          )}
        </section>
      </main>
    </div>
  </AdminAuthGate>
  );
}
