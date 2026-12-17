/**
 * REST API Route Handler: /api/garage-status
 * Exposes Kuya Mel's real-time garage operational status for public consumption.
 */

import { NextResponse } from 'next/server';
import { fetchGarageOperationalStatus, updateGarageOperationalStatus } from '@/app/actions/dashboard';
import { GarageOperationalStatus } from '@/types/dashboard';

export async function GET() {
  try {
    const statusData = await fetchGarageOperationalStatus();
    return NextResponse.json(statusData, {
      headers: {
        'Cache-Control': 'no-store, max-age=0',
      },
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to fetch garage status';
    return NextResponse.json(
      { status: 'open', updatedAt: new Date().toISOString(), isLiveDatabase: false, errorMessage },
      { status: 500 }
    );
  }
}

export async function POST(incomingRequest: Request) {
  try {
    const body = await incomingRequest.json();
    const targetStatus = body.status as GarageOperationalStatus;

    if (!targetStatus || !['open', 'lunch_pause', 'day_closed'].includes(targetStatus)) {
      return NextResponse.json(
        { error: 'Invalid or missing status parameter. Must be "open", "lunch_pause", or "day_closed".' },
        { status: 400 }
      );
    }

    const result = await updateGarageOperationalStatus(targetStatus, body.reason);
    return NextResponse.json(result);
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to update garage status';
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
