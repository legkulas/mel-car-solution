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

import React, {
  useEffect,
  useState,
  useRef,
  useCallback,
  useSyncExternalStore,
} from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import BookingWizard from './BookingWizard';
import { useLanguage } from '@/context/LanguageContext';

const MODAL_ANIMATION_DURATION_MS = 800;

export type ModalSize = 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';

export interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialServiceId?: string;
  initialStep?: number;
  size?: ModalSize;
}

const MODAL_SIZE_CLASSES: Record<ModalSize, string> = {
  sm: 'mel-modal-size-sm',
  md: 'mel-modal-size-md',
  lg: 'mel-modal-size-lg',
  xl: 'mel-modal-size-xl',
  '2xl': 'mel-modal-size-2xl',
  full: 'mel-modal-size-full',
};

const emptySubscribe = () => () => {};

export default function BookingModal({
  isOpen,
  onClose,
  initialServiceId,
  initialStep = 1,
  size = '2xl',
}: BookingModalProps) {
  const { translations } = useLanguage();
  const t = translations.modal;
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const [shouldRender, setShouldRender] = useState(isOpen);
  const [isClosing, setIsClosing] = useState(false);
  const [footerContainer, setFooterContainer] = useState<HTMLElement | null>(null);
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const prevIsOpenRef = useRef(isOpen);

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  // Smooth dismiss handler with fade-out
  const handleRequestClose = useCallback(() => {
    if (isClosing) {
      return;
    }

    setIsClosing(true);

    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
    }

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

      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current);
      }

      closeTimeoutRef.current = setTimeout(() => {
        setShouldRender(false);
        setIsClosing(false);
      }, MODAL_ANIMATION_DURATION_MS);
    }
  }, [isOpen, shouldRender, isClosing]);

  // Escape key dismiss handler
  useEffect(() => {
    if (!shouldRender || isClosing) {
      return;
    }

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
    if (!shouldRender) {
      return;
    }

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

  if (!mounted || !shouldRender) {
    return null;
  }

  const isFullscreen = size === 'full';

  return createPortal(
    <div
      className={`mel-modal-backdrop ${
        isFullscreen ? 'mel-modal-backdrop-fullscreen' : 'mel-modal-backdrop-floating'
      } ${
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
        className={`mel-modal-container ${MODAL_SIZE_CLASSES[size] || 'mel-modal-size-xl'} ${
          isClosing ? 'mel-modal-container-closing' : 'mel-modal-container-open'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Scroll Area enabling the header and body to scroll naturally together */}
        <div className="mel-modal-scroll-area">
          {/* Header Section of the Modal: scrolls naturally with the modal */}
          <header className="mel-modal-header">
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

            {/* Icon-Only Close Button in the Header Section */}
            <button
              type="button"
              onClick={handleRequestClose}
              aria-label={t.closeAria}
              title={t.closeTitle}
              className="mel-modal-close-btn"
              suppressHydrationWarning
            >
              <X className="mel-modal-close-icon" aria-hidden="true" />
            </button>
          </header>

          {/* Modal Body Container: Nested below the header in the scroll area */}
          <div className="mel-modal-body mel-modal-body-container">
            <div className="mel-modal-content-wrapper">
              {/* Interactive Booking Wizard Workflow */}
              <BookingWizard
                initialServiceId={initialServiceId}
                initialStep={initialStep}
                onClose={handleRequestClose}
                isModal
                footerContainer={footerContainer}
              />
            </div>
          </div>

          {/* Modal Wizard Footer: Direct sibling of header and body at the same DOM nesting level */}
          <footer
            ref={setFooterContainer}
            className="mel-wizard-footer"
          />
        </div>
      </div>
    </div>,
    document.body
  );
}
