'use client';

/**
 * AdminAuthGate Component
 * Lightweight, grease-friendly route protection for Kuya Mel's workshop console.
 * Requires a workshop PIN before granting access to appointments and customer data.
 */

import React, { useState, useEffect, useCallback, ReactNode } from 'react';
import Link from 'next/link';
import { Lock, ArrowLeft, KeyRound, RefreshCw, AlertCircle } from 'lucide-react';
import { checkAdminSession, verifyAdminPasscode } from '@/app/actions/auth';

interface AdminAuthGateProps {
  children: ReactNode;
}

export default function AdminAuthGate({ children }: AdminAuthGateProps) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [pinValue, setPinValue] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let isCancelled = false;

    async function checkAuth() {
      try {
        const isAuthed = await checkAdminSession();
        if (!isCancelled) {
          setIsAuthenticated(isAuthed);
        }
      } catch (err) {
        if (!isCancelled) {
          console.warn('[AdminAuthGate] Auth check exception, prompting PIN:', err);
          setIsAuthenticated(false);
        }
      }
    }

    checkAuth();

    return () => {
      isCancelled = true;
    };
  }, []);

  const handlePinSubmit = useCallback(
    async (e?: React.FormEvent) => {
      if (e) {
        e.preventDefault();
      }

      if (!pinValue.trim()) {
        setErrorMessage('Please enter the workshop PIN.');
        return;
      }

      setIsSubmitting(true);
      setErrorMessage(null);

      try {
        const result = await verifyAdminPasscode(pinValue.trim());

        if (result.isSuccess) {
          setIsAuthenticated(true);
        } else {
          setErrorMessage(result.errorMessage || 'Invalid PIN code.');
          setPinValue('');
        }
      } catch (error) {
        const msg = error instanceof Error ? error.message : 'Authentication failed.';
        setErrorMessage(msg);
      } finally {
        setIsSubmitting(false);
      }
    },
    [pinValue]
  );

  const handleKeypadPress = useCallback((key: string) => {
    if (key === 'CLEAR') {
      setPinValue('');
      setErrorMessage(null);
      return;
    }

    if (key === 'BACKSPACE') {
      setPinValue((prev) => prev.slice(0, -1));
      return;
    }

    setPinValue((prev) => (prev.length < 12 ? prev + key : prev));
  }, []);

  if (isAuthenticated === null) {
    return (
      <div className="mel-admin-gate-overlay" role="status" aria-label="Checking authorization">
        <div className="flex flex-col items-center gap-3">
          <RefreshCw className="w-8 h-8 animate-spin text-amber-500" aria-hidden="true" />
          <span className="text-sm font-semibold text-slate-300">
            Verifying workshop credentials...
          </span>
        </div>
      </div>
    );
  }

  if (isAuthenticated) {
    return <>{children}</>;
  }

  return (
    <div className="mel-admin-gate-overlay">
      <div className="mel-admin-gate-card">
        <div className="mel-admin-gate-icon-box" aria-hidden="true">
          <Lock className="w-7 h-7" />
        </div>

        <h1 className="mel-admin-gate-title">Kuya Mel&apos;s Workshop Console</h1>
        <p className="mel-admin-gate-subtitle">
          Enter workshop PIN to access daily appointments, customer records, and bay schedule controls.
        </p>

        {errorMessage && (
          <div
            role="alert"
            className="w-full flex items-center gap-2 p-3 mb-4 rounded-xl text-xs font-semibold bg-rose-950/60 border border-rose-500/50 text-rose-200"
          >
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" aria-hidden="true" />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handlePinSubmit} className="mel-admin-gate-form">
          <label htmlFor="workshop-pin-input" className="sr-only">
            Workshop PIN
          </label>
          <input
            id="workshop-pin-input"
            type="password"
            autoComplete="current-password"
            autoFocus
            value={pinValue}
            onChange={(e) => setPinValue(e.target.value)}
            placeholder="••••••"
            maxLength={12}
            className="mel-admin-gate-input"
          />

          {/* Grease-Friendly Quick Keypad for Dirty Shop Hands on Mobile / Tablet */}
          <div className="mel-admin-gate-keypad" aria-label="PIN Numpad">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '⌫'].map((key) => {
              const isClear = key === 'C';
              const isBackspace = key === '⌫';

              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    if (isClear) {
                      handleKeypadPress('CLEAR');
                    } else if (isBackspace) {
                      handleKeypadPress('BACKSPACE');
                    } else {
                      handleKeypadPress(key);
                    }
                  }}
                  className="mel-admin-gate-key-btn"
                  aria-label={isClear ? 'Clear PIN' : isBackspace ? 'Backspace' : `Number ${key}`}
                >
                  {key}
                </button>
              );
            })}
          </div>

          <button
            type="submit"
            disabled={isSubmitting || !pinValue.trim()}
            className="mel-admin-gate-submit-btn cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <span className="inline-flex items-center gap-2">
                <RefreshCw className="w-4 h-4 animate-spin" aria-hidden="true" />
                Unlocking Console...
              </span>
            ) : (
              <span className="inline-flex items-center gap-2">
                <KeyRound className="w-4 h-4" aria-hidden="true" />
                Unlock Workshop Console
              </span>
            )}
          </button>
        </form>

        <Link href="/" className="mel-admin-gate-back-link">
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Return to Customer Booking Site</span>
        </Link>
      </div>
    </div>
  );
}
