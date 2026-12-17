'use client';

/**
 * AppointmentQueueCard Component
 * Displays individual appointment card details including customer contact,
 * vehicle metadata, service information, symptom notes, and bay lifecycle action triggers.
 */

import React from 'react';
import Image from 'next/image';
import {
  Clock,
  CheckCircle,
  PlayCircle,
  XCircle,
  Phone,
  MessageSquare,
} from 'lucide-react';
import { AppointmentLifecycleStatus } from '@/types/booking';
import { DashboardAppointmentItem, DayBucketOption } from '@/types/dashboard';
import { useLanguage } from '@/context/LanguageContext';

interface AppointmentQueueCardProps {
  appointmentItem: DashboardAppointmentItem;
  activeDayBucket: DayBucketOption;
  onUpdateStatus: (appointmentId: string, newStatus: AppointmentLifecycleStatus) => void;
  renderStatusBadge: (status: AppointmentLifecycleStatus) => React.ReactNode;
}

export default function AppointmentQueueCard({
  appointmentItem,
  activeDayBucket,
  onUpdateStatus,
  renderStatusBadge,
}: AppointmentQueueCardProps) {
  const { translations } = useLanguage();
  const d = translations.dashboard;
  const appointmentHeadingId = `appointment-heading-${appointmentItem.appointmentId}`;

  return (
    <article
      aria-labelledby={appointmentHeadingId}
      className="mel-dashboard-appointment-card"
    >
      <div className="mel-dashboard-card-top">
        <div className="mel-dashboard-time-badge">
          <Clock className="mel-dashboard-time-icon" aria-hidden="true" />
          <h3 id={appointmentHeadingId} className="mel-dashboard-time-text">
            {appointmentItem.appointmentDateString && activeDayBucket === 'upcoming'
              ? `${appointmentItem.appointmentDateString} • `
              : ''}
            {appointmentItem.formattedTimeWindow}
          </h3>
        </div>
        <div className="mel-dashboard-badge-wrap">
          {renderStatusBadge(appointmentItem.currentStatus)}
        </div>
      </div>

      <div className="mel-dashboard-detail-grid">
        <div className="mel-dashboard-detail-col">
          <span className="mel-dashboard-detail-label">{d.customerLabel}</span>
          <p className="mel-dashboard-detail-value">{appointmentItem.customerFullName}</p>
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
          <span className="mel-dashboard-detail-label">{d.vehicleLabel}</span>
          <p className="mel-dashboard-detail-subtext">{appointmentItem.vehicleDescription}</p>
          <span className="mel-dashboard-plate-badge">
            {appointmentItem.vehicleLicensePlate}
          </span>
        </div>

        <div className="mel-dashboard-detail-col">
          <span className="mel-dashboard-detail-label">{d.serviceLabel}</span>
          <p className="mel-dashboard-detail-subtext">
            {appointmentItem.requestedServiceName}
          </p>
        </div>
      </div>

      {appointmentItem.customerSymptomNotes && (
        <div className="mel-dashboard-notes-box">
          <strong>{d.notesLabel}:</strong> {appointmentItem.customerSymptomNotes}
        </div>
      )}

      {/* Workflow Action Buttons with Grease-Friendly Touch Targets & Direct Phone Triggers */}
      <div className="mel-dashboard-actions-row">
        {appointmentItem.currentStatus !== 'in_progress' &&
          appointmentItem.currentStatus !== 'completed' && (
            <button
              type="button"
              onClick={() => onUpdateStatus(appointmentItem.appointmentId, 'in_progress')}
              className="mel-dashboard-action-btn-start"
            >
              <PlayCircle className="mel-dashboard-action-btn-icon" aria-hidden="true" />
              <span>{d.acceptToBayAction}</span>
            </button>
          )}

        {appointmentItem.currentStatus !== 'completed' && (
          <button
            type="button"
            onClick={() => onUpdateStatus(appointmentItem.appointmentId, 'completed')}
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
            onClick={() => onUpdateStatus(appointmentItem.appointmentId, 'cancelled')}
            className="mel-dashboard-action-btn-cancel"
          >
            <XCircle className="mel-dashboard-action-btn-cancel-icon" aria-hidden="true" />
            <span>{d.cancelAction}</span>
          </button>
        )}
      </div>
    </article>
  );
}
