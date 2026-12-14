'use client';

/**
 * Mechanic Dashboard Page
 * Provides the workshop mechanic with a real-time daily agenda,
 * status lifecycle transitions, customer contact triggers, and bay allocation metrics.
 * Built strictly according to W3C semantic markup and WCAG AA accessibility standards.
 */

import React, { useState } from 'react';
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
} from 'lucide-react';
import { AppointmentLifecycleStatus } from '@/types/booking';
import ThemeSelector from '@/components/customer/ThemeSelector';

type DayBucketOption = 'yesterday' | 'today' | 'tomorrow' | 'upcoming';
type GarageOperationalStatus = 'open' | 'lunch_pause' | 'day_closed';

interface DashboardAppointmentItem {
  appointmentId: string;
  dayBucket: DayBucketOption;
  formattedTimeWindow: string;
  customerFullName: string;
  customerPhoneNumber: string;
  vehicleDescription: string;
  vehicleLicensePlate: string;
  requestedServiceName: string;
  currentStatus: AppointmentLifecycleStatus;
  customerSymptomNotes?: string;
}

const INITIAL_SCHEDULED_APPOINTMENTS: DashboardAppointmentItem[] = [
  {
    appointmentId: 'appt-000',
    dayBucket: 'yesterday',
    formattedTimeWindow: '02:00 PM - 03:30 PM',
    customerFullName: 'Ramon Bautista',
    customerPhoneNumber: '+63 917 111 2233',
    vehicleDescription: '2018 Toyota Fortuner 2.4 G',
    vehicleLicensePlate: 'NBV 4321',
    requestedServiceName: 'Underchassis Bushing & Stabilizer Link Replacement',
    currentStatus: 'completed',
    customerSymptomNotes: 'Nawala na ang kalampag sa lubak. Released to customer.',
  },
  {
    appointmentId: 'appt-001',
    dayBucket: 'today',
    formattedTimeWindow: '08:00 AM - 09:00 AM',
    customerFullName: 'Mark Reyes',
    customerPhoneNumber: '+63 917 234 8901',
    vehicleDescription: '2021 Toyota Vios 1.3 XLE',
    vehicleLicensePlate: 'NDB 1234',
    requestedServiceName: 'Comprehensive PMS & Full Synthetic Oil Change',
    currentStatus: 'completed',
    customerSymptomNotes: 'Daily EDSA commuter. Requested top-off of coolant and wiper fluid.',
  },
  {
    appointmentId: 'appt-002',
    dayBucket: 'today',
    formattedTimeWindow: '09:00 AM - 10:30 AM',
    customerFullName: 'Grace Santos',
    customerPhoneNumber: '+63 918 890 1234',
    vehicleDescription: '2022 Mitsubishi Montero Sport',
    vehicleLicensePlate: 'NAA 5678',
    requestedServiceName: 'Heavy-Traffic Brake Service & Ceramic Pad Replacement',
    currentStatus: 'in_progress',
    customerSymptomNotes:
      'High-pitched squeak during stop-and-go downhill descent from Tagaytay. Please check front rotors.',
  },
  {
    appointmentId: 'appt-003',
    dayBucket: 'today',
    formattedTimeWindow: '11:00 AM - 12:00 PM',
    customerFullName: 'Carlo Mendoza',
    customerPhoneNumber: '+63 922 456 7890',
    vehicleDescription: '2019 Toyota Innova 2.8 Diesel',
    vehicleLicensePlate: 'NCT 9901',
    requestedServiceName: 'Tag-Ulan & Flood Water Underchassis Inspection',
    currentStatus: 'confirmed',
    customerSymptomNotes:
      'Naitawid sa gutter-deep baha sa España noong bagyo. Checking underchassis bushings and wheel bearings.',
  },
  {
    appointmentId: 'appt-004',
    dayBucket: 'today',
    formattedTimeWindow: '01:00 PM - 02:00 PM',
    customerFullName: 'Lorna Del Rosario',
    customerPhoneNumber: '+63 919 789 0123',
    vehicleDescription: '2020 Honda City RS',
    vehicleLicensePlate: 'NDX 8888',
    requestedServiceName: 'Computer Diagnostics & High-Heat Aircon Inspection',
    currentStatus: 'confirmed',
    customerSymptomNotes:
      'Mahina ang lamig ng aircon kapag naka-idle sa trapiko sa tanghali.',
  },
  {
    appointmentId: 'appt-005',
    dayBucket: 'tomorrow',
    formattedTimeWindow: '08:30 AM - 10:00 AM',
    customerFullName: 'Dennis Padilla',
    customerPhoneNumber: '+63 920 333 4455',
    vehicleDescription: '2020 Isuzu D-Max 3.0 4x4',
    vehicleLicensePlate: 'NFA 9876',
    requestedServiceName: 'Heavy PMS & Fuel Filter Replacement',
    currentStatus: 'confirmed',
    customerSymptomNotes: 'Pre-ordered genuine Isuzu fuel filter and differential gear oil.',
  },
  {
    appointmentId: 'appt-006',
    dayBucket: 'tomorrow',
    formattedTimeWindow: '10:30 AM - 11:30 AM',
    customerFullName: 'Patricia Tan',
    customerPhoneNumber: '+63 915 678 9988',
    vehicleDescription: '2023 Suzuki Jimny GLX',
    vehicleLicensePlate: 'NGG 5432',
    requestedServiceName: 'Change Oil & 30-Point Safety Audit',
    currentStatus: 'confirmed',
    customerSymptomNotes: '10,000 km PMS checkup.',
  },
];

type StatusFilterOption = 'all' | AppointmentLifecycleStatus;

export default function MechanicDashboard() {
  const [scheduledAppointments, setScheduledAppointments] = useState<
    DashboardAppointmentItem[]
  >(INITIAL_SCHEDULED_APPOINTMENTS);

  const [activeFilterTab, setActiveFilterTab] =
    useState<StatusFilterOption>('all');
  const [activeDayBucket, setActiveDayBucket] =
    useState<DayBucketOption>('today');
  const [garageStatus, setGarageStatus] =
    useState<GarageOperationalStatus>('open');

  const handleUpdateAppointmentStatus = (
    targetAppointmentId: string,
    newStatus: AppointmentLifecycleStatus
  ) => {
    setScheduledAppointments((previousAppointments) =>
      previousAppointments.map((appointment) =>
        appointment.appointmentId === targetAppointmentId
          ? { ...appointment, currentStatus: newStatus }
          : appointment
      )
    );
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
  };

  function renderStatusBadge(status: AppointmentLifecycleStatus) {
    switch (status) {
      case 'completed':
        return (
          <span className="mel-dashboard-badge mel-dashboard-badge-completed">
            <CheckCircle className="mel-dashboard-badge-icon" aria-hidden="true" />
            <span>Completed</span>
          </span>
        );
      case 'in_progress':
        return (
          <span className="mel-dashboard-badge mel-dashboard-badge-in-progress">
            <PlayCircle className="mel-dashboard-badge-icon" aria-hidden="true" />
            <span>Active In Bay</span>
          </span>
        );
      case 'cancelled':
        return (
          <span className="mel-dashboard-badge mel-dashboard-badge-cancelled">
            <XCircle className="mel-dashboard-badge-icon" aria-hidden="true" />
            <span>Cancelled</span>
          </span>
        );
      default:
        return (
          <span className="mel-dashboard-badge mel-dashboard-badge-confirmed">
            <Clock className="mel-dashboard-badge-icon" aria-hidden="true" />
            <span>Confirmed Slot</span>
          </span>
        );
    }
  }

  const currentDateDisplayString = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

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
                Mel&apos;s Workshop Dashboard
              </h1>
              <p className="mel-dashboard-subtitle">Bay Schedule & Queue Control</p>
            </div>
          </div>

          <div className="mel-dashboard-header-actions">
            <ThemeSelector />
            <div className="mel-dashboard-status-indicator-group">
              {garageStatus === 'open' && (
                <span className="mel-dashboard-indicator-pill mel-dashboard-indicator-pill-open">
                  <span className="mel-dashboard-indicator-dot" />
                  Bukas ang Garahe
                </span>
              )}
              {garageStatus === 'lunch_pause' && (
                <span className="mel-dashboard-indicator-pill mel-dashboard-indicator-pill-pause">
                  <PauseCircle className="mel-dashboard-indicator-icon-pause" />
                  Lunch Break (1-Hr Pause)
                </span>
              )}
              {garageStatus === 'day_closed' && (
                <span className="mel-dashboard-indicator-pill mel-dashboard-indicator-pill-closed">
                  <Power className="mel-dashboard-indicator-icon-closed" />
                  Sarado Ngayong Araw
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
        {/* Garage Availability Controls (1-Tap Workshop Status) */}
        <section aria-label="1-Tap Garage Status Controls" className="mel-dashboard-garage-control">
          <div className="mel-dashboard-garage-control-label-group">
            <span className="mel-dashboard-garage-control-title">
              <Calendar className="mel-dashboard-garage-control-icon" aria-hidden="true" />
              <span>Status ng Garahe ni Kuya Mel:</span>
            </span>
            <span className="mel-dashboard-garage-control-desc">
              (1-tap para i-pause ang online reservations)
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
              🟢 Bukas (Open)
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
              🥪 Lunch Break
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
              🛑 Sarado Muna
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
            <span>Kahapon</span>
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
            <span>🟢 NGAYON (Today)</span>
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
            <span>Bukas (Tomorrow)</span>
            <span className="mel-dashboard-day-nav-count-badge">
              {appointmentsByDayCount.tomorrow}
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
                    ? 'Lahat (All)'
                    : filterTabIdentifier === 'confirmed'
                    ? 'Papasok (Queue)'
                    : filterTabIdentifier === 'in_progress'
                    ? 'Nasa Garahe'
                    : 'Tapos Na';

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
            {filteredAppointmentsList.length} sasakyan sa listahan
          </div>
        </section>

        {/* Chronological Daily Agenda */}
        <section aria-labelledby="daily-agenda-heading" className="mel-dashboard-agenda-section">
          <h2 id="daily-agenda-heading" className="mel-dashboard-section-heading">
            Today&apos;s Bay Schedule
          </h2>

          {filteredAppointmentsList.length === 0 ? (
            <div
              role="status"
              className="mel-dashboard-empty-state"
            >
              No appointments found matching this status filter.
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
                        {appointmentItem.formattedTimeWindow}
                      </h3>
                    </div>
                    <div className="mel-dashboard-badge-wrap">{renderStatusBadge(appointmentItem.currentStatus)}</div>
                  </div>

                  <div className="mel-dashboard-detail-grid">
                    <div className="mel-dashboard-detail-col">
                      <span className="mel-dashboard-detail-label">
                        Customer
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
                        Vehicle Specification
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
                        Service Scope
                      </span>
                      <p className="mel-dashboard-detail-subtext">
                        {appointmentItem.requestedServiceName}
                      </p>
                    </div>
                  </div>

                  {appointmentItem.customerSymptomNotes && (
                    <div className="mel-dashboard-notes-box">
                      <strong>Customer Notes & Symptoms:</strong>{' '}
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
                          <span>I-pasok sa Garahe (Start)</span>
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
                        <span>Tapos Na (Release Car)</span>
                      </button>
                    )}

                    {/* Direct Quick Customer Communication */}
                    <a
                      href={`tel:${appointmentItem.customerPhoneNumber}`}
                      className="mel-dashboard-quick-call-btn"
                      aria-label={`Tawagan si ${appointmentItem.customerFullName}`}
                    >
                      <Phone className="mel-dashboard-quick-call-icon" aria-hidden="true" />
                      <span>Tawagan</span>
                    </a>

                    <a
                      href={`sms:${appointmentItem.customerPhoneNumber}?body=Magandang%20araw%20po%20mula%20sa%20Mel%20Gives%20Car%20Solution.%20Tungkol%20po%20sa%20inyong%20appointment%3A`}
                      className="mel-dashboard-quick-sms-btn"
                      aria-label={`Mag-SMS kay ${appointmentItem.customerFullName}`}
                    >
                      <MessageSquare className="mel-dashboard-quick-sms-icon" aria-hidden="true" />
                      <span>Mag-SMS</span>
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
                        <span>Kanselahin</span>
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
