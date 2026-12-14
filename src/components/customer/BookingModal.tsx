'use client';

/**
 * BookingModal Component
 * Hosts the 4-step booking wizard workflow inside a modal dialog.
 * Features:
 * - W3C WAI-ARIA compliant dialog semantics (role="dialog", aria-modal="true")
 * - Backdrop click to close with event isolation
 * - Accessible Escape key listener
 * - Document body scroll-lock with automatic restoration
 * - Predictable state initialization across trigger switches
 */

import React, { useEffect, useState, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import BookingWizard from './BookingWizard';
import { useLanguage } from '@/context/LanguageContext';

const MODAL_ANIMATION_DURATION_MS = 800;

export interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialServiceId?: string;
  initialStep?: number;
}

export default function BookingModal({
  isOpen,
  onClose,
  initialServiceId,
  initialStep = 1,
}: BookingModalProps) {
  const { translations } = useLanguage();
  const t = translations.modal;
  const [mounted, setMounted] = useState(false);
  const [shouldRender, setShouldRender] = useState(isOpen);
  const [isClosing, setIsClosing] = useState(false);
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const prevIsOpenRef = useRef(isOpen);

  useEffect(() => {
    setMounted(true);
    return () => {
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  // Smooth dismiss handler with fade-out
  const handleRequestClose = useCallback(() => {
    if (isClosing) return;

    setIsClosing(true);
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = setTimeout(() => {
      setIsClosing(false);
      setShouldRender(false);
      onClose();
    }, MODAL_ANIMATION_DURATION_MS);
  }, [isClosing, onClose]);

  // Synchronize when external isOpen prop transitions
  useEffect(() => {
    const prevIsOpen = prevIsOpenRef.current;
    prevIsOpenRef.current = isOpen;

    if (isOpen && !prevIsOpen) {
      // Transition from closed to open: cancel any pending close timer and render immediately
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current);
        closeTimeoutRef.current = null;
      }
      setShouldRender(true);
      setIsClosing(false);
    } else if (!isOpen && prevIsOpen && shouldRender && !isClosing) {
      // External transition from open to closed (e.g. browser back button)
      setIsClosing(true);
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = setTimeout(() => {
        setShouldRender(false);
        setIsClosing(false);
      }, MODAL_ANIMATION_DURATION_MS);
    }
  }, [isOpen, shouldRender, isClosing]);

  // Escape key dismiss handler
  useEffect(() => {
    if (!shouldRender || isClosing) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleRequestClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [shouldRender, isClosing, handleRequestClose]);

  // Lock body & root document scroll and hide scrollbar when modal is active
  useEffect(() => {
    if (!shouldRender) return;

    const rootElement = document.documentElement;
    const bodyElement = document.body;

    const originalRootOverflow = rootElement.style.overflow;
    const originalBodyOverflow = bodyElement.style.overflow;

    rootElement.classList.add('mel-modal-open');
    bodyElement.classList.add('mel-modal-open');
    rootElement.style.overflow = 'hidden';
    bodyElement.style.overflow = 'hidden';

    return () => {
      rootElement.classList.remove('mel-modal-open');
      bodyElement.classList.remove('mel-modal-open');
      rootElement.style.overflow = originalRootOverflow;
      bodyElement.style.overflow = originalBodyOverflow;
    };
  }, [shouldRender]);

  if (!mounted || !shouldRender) return null;

  return createPortal(
    <div
      className={`mel-modal-backdrop ${
        isClosing ? 'mel-modal-backdrop-closing' : 'mel-modal-backdrop-open'
      }`}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          handleRequestClose();
        }
      }}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-modal-title"
        className={`mel-modal-container ${
          isClosing ? 'mel-modal-container-closing' : 'mel-modal-container-open'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Floating Fullscreen Modal Close Button */}
        <button
          type="button"
          onClick={handleRequestClose}
          aria-label={t.closeAria}
          title={t.closeTitle}
          className="mel-modal-close-btn"
          suppressHydrationWarning
        >
          <X className="w-5 h-5" aria-hidden="true" />
          <span className="hidden sm:inline-block ml-1.5 text-xs font-bold uppercase tracking-wider">
            {t.closeBtn}
          </span>
        </button>

        {/* Modal Scroll Area for Full Screen Responsiveness */}
        <div className="mel-modal-scroll-area">
          <div className="mel-modal-content-wrapper">
            {/* Header moved from .mel-wizard-section */}
            <div className="mel-wizard-section-header mel-modal-section-header">
              <span className="mel-wizard-section-badge">
                {t.badge}
              </span>
              <h2 id="booking-modal-title" className="mel-wizard-section-title">
                {t.title}
              </h2>
              <p className="mel-wizard-section-subtitle">
                {t.subtitle}
              </p>
            </div>

            {/* Interactive Booking Wizard Workflow */}
            <BookingWizard
              initialServiceId={initialServiceId}
              initialStep={initialStep}
              onClose={handleRequestClose}
              isModal
            />
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
