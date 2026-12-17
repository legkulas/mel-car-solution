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
  Phone,
  MessageSquare,
  PauseCircle,
  Power,
  Calendar,
  RefreshCw,
  Database,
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
import ThemeSelector from '@/components/customer/ThemeSelector';
import LanguageSelector from '@/components/customer/LanguageSelector';
import { useLanguage } from '@/context/LanguageContext';
import { useGarageStatus } from '@/context/GarageStatusContext';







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

  return (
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

        {/* Day Navigation Strip (Yesterday / Today / Tomorrow) */}
        <section aria-label="Bay schedule day navigator" className="mel-dashboard-day-nav">
          <button
            type="button"
            onClick={() => setActiveDayBucket('yesterday')}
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
            onClick={() => setActiveDayBucket('today')}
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
            onClick={() => setActiveDayBucket('tomorrow')}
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
            onClick={() => setActiveDayBucket('upcoming')}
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
        <section aria-labelledby="daily-metrics-heading">
          <h2 id="daily-metrics-heading" className="sr-only">
            Daily Service Bay Metrics
          </h2>

          <div className="mel-dashboard-metrics-grid">
            <div className="mel-dashboard-metric-card">
              <span className="mel-dashboard-metric-label">Total Booked</span>
              <p className="mel-dashboard-metric-value">
                {scheduledAppointments.length}
              </p>
            </div>

            <div className="mel-dashboard-metric-card">
              <span className="mel-dashboard-metric-label mel-dashboard-metric-emerald">Completed</span>
              <p className="mel-dashboard-metric-value mel-dashboard-metric-emerald">
                {
                  scheduledAppointments.filter(
                    (item) => item.currentStatus === 'completed'
                  ).length
                }
              </p>
            </div>

            <div className="mel-dashboard-metric-card">
              <span className="mel-dashboard-metric-label mel-dashboard-metric-brand">Active in Bay</span>
              <p className="mel-dashboard-metric-value mel-dashboard-metric-brand">
                {
                  scheduledAppointments.filter(
                    (item) => item.currentStatus === 'in_progress'
                  ).length
                }
              </p>
            </div>

            <div className="mel-dashboard-metric-card">
              <span className="mel-dashboard-metric-label mel-dashboard-metric-amber">Upcoming Queue</span>
              <p className="mel-dashboard-metric-value mel-dashboard-metric-amber">
                {
                  scheduledAppointments.filter(
                    (item) => item.currentStatus === 'confirmed'
                  ).length
                }
              </p>
            </div>
          </div>
        </section>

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
            filteredAppointmentsList.map((appointmentItem) => {
              const appointmentHeadingId = `appointment-heading-${appointmentItem.appointmentId}`;

              return (
                <article
                  key={appointmentItem.appointmentId}
                  aria-labelledby={appointmentHeadingId}
                  className="mel-dashboard-appointment-card"
                >
                  <div className="mel-dashboard-card-top">
                    <div className="mel-dashboard-time-badge">
                      <Clock className="mel-dashboard-time-icon" aria-hidden="true" />
                      <h3
                        id={appointmentHeadingId}
                        className="mel-dashboard-time-text"
                      >
                        {appointmentItem.appointmentDateString && activeDayBucket === 'upcoming'
                          ? `${appointmentItem.appointmentDateString} • `
                          : ''}
                        {appointmentItem.formattedTimeWindow}
                      </h3>
                    </div>
                    <div className="mel-dashboard-badge-wrap">{renderStatusBadge(appointmentItem.currentStatus)}</div>
                  </div>

                  <div className="mel-dashboard-detail-grid">
                    <div className="mel-dashboard-detail-col">
                      <span className="mel-dashboard-detail-label">
                        {d.customerLabel}
                      </span>
                      <p className="mel-dashboard-detail-value">
                        {appointmentItem.customerFullName}
                      </p>
                      <a
                        href={`tel:${appointmentItem.customerPhoneNumber}`}
                        aria-label={`Call customer ${appointmentItem.customerFullName} at ${appointmentItem.customerPhoneNumber}`}
                        className="mel-dashboard-phone-link"
                      >
                        <Image
                          src="/smartphone.svg"
                          alt=""
                          width={14}
                          height={14}
                          className="mel-dashboard-phone-icon"
                          aria-hidden="true"
                        />
                        <span>{appointmentItem.customerPhoneNumber}</span>
                      </a>
                    </div>

                    <div className="mel-dashboard-detail-col">
                      <span className="mel-dashboard-detail-label">
                        {d.vehicleLabel}
                      </span>
                      <p className="mel-dashboard-detail-subtext">
                        {appointmentItem.vehicleDescription}
                      </p>
                      <span className="mel-dashboard-plate-badge">
                        {appointmentItem.vehicleLicensePlate}
                      </span>
                    </div>

                    <div className="mel-dashboard-detail-col">
                      <span className="mel-dashboard-detail-label">
                        {d.serviceLabel}
                      </span>
                      <p className="mel-dashboard-detail-subtext">
                        {appointmentItem.requestedServiceName}
                      </p>
                    </div>
                  </div>

                  {appointmentItem.customerSymptomNotes && (
                    <div className="mel-dashboard-notes-box">
                      <strong>{d.notesLabel}:</strong>{' '}
                      {appointmentItem.customerSymptomNotes}
                    </div>
                  )}

                  {/* Workflow Action Buttons with Grease-Friendly Touch Targets & Direct Phone Triggers */}
                  <div className="mel-dashboard-actions-row">
                    {appointmentItem.currentStatus !== 'in_progress' &&
                      appointmentItem.currentStatus !== 'completed' && (
                        <button
                          type="button"
                          onClick={() =>
                            handleUpdateAppointmentStatus(
                              appointmentItem.appointmentId,
                              'in_progress'
                            )
                          }
                          className="mel-dashboard-action-btn-start"
                        >
                          <PlayCircle className="mel-dashboard-action-btn-icon" aria-hidden="true" />
                          <span>{d.acceptToBayAction}</span>
                        </button>
                      )}

                    {appointmentItem.currentStatus !== 'completed' && (
                      <button
                        type="button"
                        onClick={() =>
                          handleUpdateAppointmentStatus(
                            appointmentItem.appointmentId,
                            'completed'
                          )
                        }
                        className="mel-dashboard-action-btn-complete"
                      >
                        <CheckCircle className="mel-dashboard-action-btn-icon" aria-hidden="true" />
                        <span>{d.markCompletedAction}</span>
                      </button>
                    )}

                    {/* Direct Quick Customer Communication */}
                    <a
                      href={`tel:${appointmentItem.customerPhoneNumber}`}
                      className="mel-dashboard-quick-call-btn"
                      aria-label={`${d.callAction} ${appointmentItem.customerFullName}`}
                    >
                      <Phone className="mel-dashboard-quick-call-icon" aria-hidden="true" />
                      <span>{d.callAction}</span>
                    </a>

                    <a
                      href={`sms:${appointmentItem.customerPhoneNumber}?body=Magandang%20araw%20po%20mula%20sa%20Mel%20Gives%20Car%20Solution.%20Tungkol%20po%20sa%20inyong%20appointment%3A`}
                      className="mel-dashboard-quick-sms-btn"
                      aria-label={`${d.smsAction} ${appointmentItem.customerFullName}`}
                    >
                      <MessageSquare className="mel-dashboard-quick-sms-icon" aria-hidden="true" />
                      <span>{d.smsAction}</span>
                    </a>

                    {appointmentItem.currentStatus !== 'cancelled' && (
                      <button
                        type="button"
                        onClick={() =>
                          handleUpdateAppointmentStatus(
                            appointmentItem.appointmentId,
                            'cancelled'
                          )
                        }
                        className="mel-dashboard-action-btn-cancel"
                      >
                        <XCircle className="mel-dashboard-action-btn-cancel-icon" aria-hidden="true" />
                        <span>{d.cancelAction}</span>
                      </button>
                    )}
                  </div>
                </article>
              );
            })
          )}
        </section>
      </main>
    </div>
  );
}
