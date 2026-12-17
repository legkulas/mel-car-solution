'use client';

/**
 * GarageStatusContext
 * Manages Kuya Mel's live workshop operational status ('open' | 'lunch_pause' | 'day_closed').
 * Synchronizes across the admin dashboard, main landing page, and customer booking wizard.
 */

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
  ReactNode,
} from 'react';
import { GarageOperationalStatus } from '@/types/dashboard';
import {
  fetchGarageOperationalStatus,
  updateGarageOperationalStatus,
} from '@/app/actions/dashboard';

interface GarageStatusContextValue {
  garageStatus: GarageOperationalStatus;
  updatedAt: string | null;
  isLoading: boolean;
  setGarageStatus: (newStatus: GarageOperationalStatus, reason?: string) => Promise<boolean>;
  refreshGarageStatus: () => Promise<void>;
}

const GarageStatusContext = createContext<GarageStatusContextValue | undefined>(undefined);

export function GarageStatusProvider({ children }: { children: ReactNode }) {
  const [garageStatus, setGarageStatusState] = useState<GarageOperationalStatus>('open');
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const refreshGarageStatus = useCallback(async () => {
    try {
      const result = await fetchGarageOperationalStatus();
      setGarageStatusState(result.status);
      setUpdatedAt(result.updatedAt);
    } catch (error) {
      console.warn('[GarageStatusContext] Failed to refresh status:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let isCancelled = false;

    async function initializeStatus() {
      try {
        const result = await fetchGarageOperationalStatus();
        if (!isCancelled) {
          setGarageStatusState(result.status);
          setUpdatedAt(result.updatedAt);
          setIsLoading(false);
        }
      } catch (error) {
        if (!isCancelled) {
          console.warn('[GarageStatusContext] Initial fetch failed:', error);
          setIsLoading(false);
        }
      }
    }

    initializeStatus();

    return () => {
      isCancelled = true;
    };
  }, []);

  const setGarageStatus = useCallback(
    async (newStatus: GarageOperationalStatus, reason?: string): Promise<boolean> => {
      // Optimistic update
      const previousStatus = garageStatus;
      setGarageStatusState(newStatus);
      setUpdatedAt(new Date().toISOString());

      try {
        const result = await updateGarageOperationalStatus(newStatus, reason);
        if (!result.isSuccess) {
          // Revert on failure
          setGarageStatusState(previousStatus);
          return false;
        }
        return true;
      } catch (error) {
        console.error('[GarageStatusContext] Error updating status:', error);
        setGarageStatusState(previousStatus);
        return false;
      }
    },
    [garageStatus]
  );

  const contextValue = useMemo<GarageStatusContextValue>(
    () => ({
      garageStatus,
      updatedAt,
      isLoading,
      setGarageStatus,
      refreshGarageStatus,
    }),
    [garageStatus, updatedAt, isLoading, setGarageStatus, refreshGarageStatus]
  );

  return (
    <GarageStatusContext.Provider value={contextValue}>
      {children}
    </GarageStatusContext.Provider>
  );
}

export function useGarageStatus(): GarageStatusContextValue {
  const context = useContext(GarageStatusContext);

  if (!context) {
    throw new Error('useGarageStatus must be used within a GarageStatusProvider');
  }

  return context;
}
