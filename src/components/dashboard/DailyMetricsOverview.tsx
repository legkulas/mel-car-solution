'use client';

/**
 * DailyMetricsOverview Component
 * High-level summary metrics for Kuya Mel's workshop bay allocation:
 * Total Booked, Completed, Active in Bay, and Upcoming Queue.
 */

import React from 'react';
import { DashboardAppointmentItem } from '@/types/dashboard';

interface DailyMetricsOverviewProps {
  scheduledAppointments: DashboardAppointmentItem[];
}

export default function DailyMetricsOverview({
  scheduledAppointments,
}: DailyMetricsOverviewProps) {
  const totalCount = scheduledAppointments.length;
  const completedCount = scheduledAppointments.filter(
    (item) => item.currentStatus === 'completed'
  ).length;
  const inProgressCount = scheduledAppointments.filter(
    (item) => item.currentStatus === 'in_progress'
  ).length;
  const confirmedCount = scheduledAppointments.filter(
    (item) => item.currentStatus === 'confirmed'
  ).length;

  return (
    <section aria-labelledby="daily-metrics-heading">
      <h2 id="daily-metrics-heading" className="sr-only">
        Daily Service Bay Metrics
      </h2>

      <div className="mel-dashboard-metrics-grid">
        <div className="mel-dashboard-metric-card">
          <span className="mel-dashboard-metric-label">Total Booked</span>
          <p className="mel-dashboard-metric-value">{totalCount}</p>
        </div>

        <div className="mel-dashboard-metric-card">
          <span className="mel-dashboard-metric-label mel-dashboard-metric-emerald">
            Completed
          </span>
          <p className="mel-dashboard-metric-value mel-dashboard-metric-emerald">
            {completedCount}
          </p>
        </div>

        <div className="mel-dashboard-metric-card">
          <span className="mel-dashboard-metric-label mel-dashboard-metric-brand">
            Active in Bay
          </span>
          <p className="mel-dashboard-metric-value mel-dashboard-metric-brand">
            {inProgressCount}
          </p>
        </div>

        <div className="mel-dashboard-metric-card">
          <span className="mel-dashboard-metric-label mel-dashboard-metric-amber">
            Upcoming Queue
          </span>
          <p className="mel-dashboard-metric-value mel-dashboard-metric-amber">
            {confirmedCount}
          </p>
        </div>
      </div>
    </section>
  );
}
