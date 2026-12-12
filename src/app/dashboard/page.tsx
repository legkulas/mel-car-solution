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
} from 'lucide-react';
import { AppointmentLifecycleStatus } from '@/types/booking';
import ThemeSelector from '@/components/customer/ThemeSelector';

interface DashboardAppointmentItem {
  appointmentId: string;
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
    appointmentId: 'appt-001',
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
];

type StatusFilterOption = 'all' | AppointmentLifecycleStatus;

export default function MechanicDashboard() {
  const [scheduledAppointments, setScheduledAppointments] = useState<
    DashboardAppointmentItem[]
  >(INITIAL_SCHEDULED_APPOINTMENTS);

  const [activeFilterTab, setActiveFilterTab] =
    useState<StatusFilterOption>('all');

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
      if (activeFilterTab === 'all') return true;
      return appointment.currentStatus === activeFilterTab;
    }
  );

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
                src="/logo.jpg"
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
            <span className="mel-dashboard-date-badge hidden sm:inline-flex" suppressHydrationWarning>
              Today: {currentDateDisplayString}
            </span>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main id="main-content" role="main" className="mel-dashboard-main">
        {/* Daily Bay Metrics Section */}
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
                const tabDisplayLabel = filterTabIdentifier.replace('_', ' ');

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

          <button
            type="button"
            onClick={() =>
              alert(
                'To reserve a bay blackout interval, insert a row in the blocked_slots database table or use the blackout dialogue.'
              )
            }
            className="mel-dashboard-blockout-btn"
          >
            + Block Out Bay Time
          </button>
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

                  {/* Workflow Action Buttons */}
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
                          Pull Into Bay / Start Service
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
                        Mark Service Complete
                      </button>
                    )}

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
                        Cancel Appointment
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
