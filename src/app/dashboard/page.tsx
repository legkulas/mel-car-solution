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
      if (appointment.dayBucket !== activeDayBucket) return false;
      if (activeFilterTab === 'all') return true;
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
            <CheckCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Completed</span>
          </span>
        );
      case 'in_progress':
        return (
          <span className="mel-dashboard-badge mel-dashboard-badge-in-progress">
            <PlayCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Active In Bay</span>
          </span>
        );
      case 'cancelled':
        return (
          <span className="mel-dashboard-badge mel-dashboard-badge-cancelled">
            <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Cancelled</span>
          </span>
        );
      default:
        return (
          <span className="mel-dashboard-badge mel-dashboard-badge-confirmed">
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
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
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </Link>

            <div className="mel-dashboard-logo-box">
              <Image
                src="/logo.webp"
                alt="Mel Gives Car Solution emblem"
                fill
                sizes="40px"
                className="object-cover"
              />
            </div>

            <div>
              <h1 className="mel-dashboard-title">
                Mel&apos;s Workshop Dashboard
              </h1>
              <p className="mel-dashboard-subtitle">Bay Schedule & Queue Control</p>
            </div>
          </div>

          <div className="mel-dashboard-header-actions">
            <ThemeSelector />
            <div className="flex items-center gap-1.5">
              {garageStatus === 'open' && (
                <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                  Bukas ang Garahe
                </span>
              )}
              {garageStatus === 'lunch_pause' && (
                <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
                  <PauseCircle className="w-3.5 h-3.5 text-amber-700" />
                  Lunch Break (1-Hr Pause)
                </span>
              )}
              {garageStatus === 'day_closed' && (
                <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-red-100 text-red-800 border border-red-300">
                  <Power className="w-3.5 h-3.5 text-red-700" />
                  Sarado Ngayong Araw
                </span>
              )}
            </div>
            <span className="mel-dashboard-date-badge hidden sm:inline-flex" suppressHydrationWarning>
              {currentDateDisplayString}
            </span>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main id="main-content" role="main" className="mel-dashboard-main">
        {/* Garage Availability Controls (1-Tap Workshop Status) */}
        <section aria-label="1-Tap Garage Status Controls" className="p-3.5 rounded-2xl border bg-(--surface) flex flex-wrap items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-(--foreground) flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#CE7F20]" aria-hidden="true" />
              <span>Status ng Garahe ni Kuya Mel:</span>
            </span>
            <span className="text-xs text-(--muted-foreground) hidden sm:inline">
              (1-tap para i-pause ang online reservations)
            </span>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              type="button"
              onClick={() => setGarageStatus('open')}
              className={`px-3 py-1.5 text-xs font-bold rounded-xl border transition-interactive ${
                garageStatus === 'open'
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                  : 'bg-(--surface) text-(--foreground) border-(--border) hover:bg-(--surface-alt)'
              }`}
            >
              🟢 Bukas (Open)
            </button>
            <button
              type="button"
              onClick={() => setGarageStatus('lunch_pause')}
              className={`px-3 py-1.5 text-xs font-bold rounded-xl border transition-interactive ${
                garageStatus === 'lunch_pause'
                  ? 'bg-amber-600 text-white border-amber-600 shadow-xs'
                  : 'bg-(--surface) text-(--foreground) border-(--border) hover:bg-(--surface-alt)'
              }`}
            >
              🥪 Lunch Break
            </button>
            <button
              type="button"
              onClick={() => setGarageStatus('day_closed')}
              className={`px-3 py-1.5 text-xs font-bold rounded-xl border transition-interactive ${
                garageStatus === 'day_closed'
                  ? 'bg-red-600 text-white border-red-600 shadow-xs'
                  : 'bg-(--surface) text-(--foreground) border-(--border) hover:bg-(--surface-alt)'
              }`}
            >
              🛑 Sarado Muna
            </button>
          </div>
        </section>

        {/* Day Navigation Strip (Yesterday / Today / Tomorrow) */}
        <section aria-label="Bay schedule day navigator" className="flex items-center gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setActiveDayBucket('yesterday')}
            className={`px-4 py-2 min-h-11 rounded-xl text-xs font-bold inline-flex items-center gap-2 border transition-interactive shrink-0 ${
              activeDayBucket === 'yesterday'
                ? 'bg-[#533416] text-white border-[#533416] shadow-xs'
                : 'bg-(--surface) text-(--foreground) border-(--border) hover:bg-(--surface-alt)'
            }`}
          >
            <span>Kahapon</span>
            <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-white/20 font-extrabold">
              {appointmentsByDayCount.yesterday}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveDayBucket('today')}
            className={`px-4 py-2 min-h-11 rounded-xl text-xs font-bold inline-flex items-center gap-2 border transition-interactive shrink-0 ${
              activeDayBucket === 'today'
                ? 'bg-[#CE7F20] text-white border-[#CE7F20] shadow-xs'
                : 'bg-(--surface) text-(--foreground) border-(--border) hover:bg-(--surface-alt)'
            }`}
          >
            <span>🟢 NGAYON (Today)</span>
            <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-white/20 font-extrabold">
              {appointmentsByDayCount.today}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveDayBucket('tomorrow')}
            className={`px-4 py-2 min-h-11 rounded-xl text-xs font-bold inline-flex items-center gap-2 border transition-interactive shrink-0 ${
              activeDayBucket === 'tomorrow'
                ? 'bg-[#533416] text-white border-[#533416] shadow-xs'
                : 'bg-(--surface) text-(--foreground) border-(--border) hover:bg-(--surface-alt)'
            }`}
          >
            <span>Bukas (Tomorrow)</span>
            <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-white/20 font-extrabold">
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
              <span className="mel-dashboard-metric-label text-emerald-600">Completed</span>
              <p className="mel-dashboard-metric-value text-emerald-600">
                {
                  scheduledAppointments.filter(
                    (item) => item.currentStatus === 'completed'
                  ).length
                }
              </p>
            </div>

            <div className="mel-dashboard-metric-card">
              <span className="mel-dashboard-metric-label text-[#CE7F20]">Active in Bay</span>
              <p className="mel-dashboard-metric-value text-[#CE7F20]">
                {
                  scheduledAppointments.filter(
                    (item) => item.currentStatus === 'in_progress'
                  ).length
                }
              </p>
            </div>

            <div className="mel-dashboard-metric-card">
              <span className="mel-dashboard-metric-label text-amber-600">Upcoming Queue</span>
              <p className="mel-dashboard-metric-value text-amber-600">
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

          <div className="text-xs text-(--muted-foreground) font-semibold">
            {filteredAppointmentsList.length} sasakyan sa listahan
          </div>
        </section>

        {/* Chronological Daily Agenda */}
        <section aria-labelledby="daily-agenda-heading" className="space-y-3">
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
                      <Clock className="w-4 h-4 text-[#CE7F20] shrink-0" aria-hidden="true" />
                      <h3
                        id={appointmentHeadingId}
                        className="mel-dashboard-time-text"
                      >
                        {appointmentItem.formattedTimeWindow}
                      </h3>
                    </div>
                    <div>{renderStatusBadge(appointmentItem.currentStatus)}</div>
                  </div>

                  <div className="mel-dashboard-detail-grid">
                    <div>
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

                    <div>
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

                    <div>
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
                          <PlayCircle className="w-4 h-4 mr-1.5 shrink-0" aria-hidden="true" />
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
                        <CheckCircle className="w-4 h-4 mr-1.5 shrink-0" aria-hidden="true" />
                        <span>Tapos Na (Release Car)</span>
                      </button>
                    )}

                    {/* Direct Quick Customer Communication */}
                    <a
                      href={`tel:${appointmentItem.customerPhoneNumber}`}
                      className="px-3.5 py-1.5 min-h-11 rounded-xl border text-xs font-bold inline-flex items-center justify-center bg-emerald-50 text-emerald-800 border-emerald-300 hover:bg-emerald-100 transition-interactive"
                      aria-label={`Tawagan si ${appointmentItem.customerFullName}`}
                    >
                      <Phone className="w-3.5 h-3.5 mr-1.5 shrink-0 text-emerald-700" aria-hidden="true" />
                      <span>Tawagan</span>
                    </a>

                    <a
                      href={`sms:${appointmentItem.customerPhoneNumber}?body=Magandang%20araw%20po%20mula%20sa%20Mel%20Gives%20Car%20Solution.%20Tungkol%20po%20sa%20inyong%20appointment%3A`}
                      className="px-3.5 py-1.5 min-h-11 rounded-xl border text-xs font-bold inline-flex items-center justify-center bg-(--surface) text-(--foreground) border-(--border) hover:bg-(--surface-alt) transition-interactive"
                      aria-label={`Mag-SMS kay ${appointmentItem.customerFullName}`}
                    >
                      <MessageSquare className="w-3.5 h-3.5 mr-1.5 shrink-0 text-[#CE7F20]" aria-hidden="true" />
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
                        className="mel-dashboard-action-btn-cancel ml-auto"
                      >
                        <XCircle className="w-3.5 h-3.5 mr-1 shrink-0 text-red-600" aria-hidden="true" />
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
