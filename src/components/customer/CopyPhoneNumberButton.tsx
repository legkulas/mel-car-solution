'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Copy, Check } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface CopyPhoneNumberButtonProps {
  /** The formatted phone number to copy (e.g. "+63 906 359 8012") */
  phoneNumber: string;
  /** Visual variant: 'icon' (compact copy icon) | 'badge' (small text pill) | 'ghost' */
  variant?: 'icon' | 'badge' | 'ghost';
  /** Size modifier */
  size?: 'xs' | 'sm';
  /** Extra CSS classes */
  className?: string;
  /** Accessible label description */
  accessibleLabel?: string;
}

/**
 * Copy-to-clipboard button for contact numbers with clear visual feedback ("Copied!").
 * Gracefully handles clipboard permissions and fallbacks across mobile and desktop.
 */
export default function CopyPhoneNumberButton({
  phoneNumber,
  variant = 'icon',
  size = 'xs',
  className = '',
  accessibleLabel,
}: CopyPhoneNumberButtonProps) {
  const { translations } = useLanguage();
  const c = translations.common;
  const [hasCopied, setHasCopied] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopy = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const textToCopy = phoneNumber.trim();

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(textToCopy);
      } else {
        // Fallback for non-https/insecure environments
        const temporaryTextArea = document.createElement('textarea');
        temporaryTextArea.value = textToCopy;
        temporaryTextArea.style.position = 'fixed';
        temporaryTextArea.style.left = '-999999px';
        temporaryTextArea.style.top = '-999999px';
        document.body.appendChild(temporaryTextArea);
        temporaryTextArea.focus();
        temporaryTextArea.select();
        document.execCommand('copy');
        document.body.removeChild(temporaryTextArea);
      }

      setHasCopied(true);

      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        setHasCopied(false);
      }, 2000);
    } catch (err) {
      console.warn('Failed to copy to clipboard:', err);
    }
  };

  const defaultAriaLabel = accessibleLabel || c.copyAria(phoneNumber);

  if (variant === 'badge') {
    return (
      <button
        type="button"
        onClick={handleCopy}
        aria-label={defaultAriaLabel}
        title={hasCopied ? c.copied : `${c.copyAria(phoneNumber)}: ${phoneNumber}`}
        suppressHydrationWarning
        className={`mel-copy-badge-btn ${
          hasCopied
            ? 'mel-copy-badge-btn-active'
            : 'mel-copy-badge-btn-inactive'
        } ${className}`}
      >
        {hasCopied ? (
          <>
            <Check className="mel-copy-badge-icon w-3.5 h-3.5 text-white" aria-hidden="true" />
            <span className="mel-copy-badge-text">{c.copied}</span>
          </>
        ) : (
          <Copy className="mel-copy-badge-icon w-3.5 h-3.5" aria-hidden="true" />
        )}
        <span className="sr-only" role="status" aria-live="polite">
          {hasCopied ? c.copiedAria(phoneNumber) : ''}
        </span>
      </button>
    );
  }

  // Variant: 'icon' / 'ghost'
  const sizeClass = size === 'xs' ? 'mel-copy-icon-xs' : 'mel-copy-icon-sm';
  const variantClass = hasCopied
    ? 'mel-copy-icon-btn-active'
    : variant === 'ghost'
    ? 'mel-copy-icon-btn-ghost'
    : 'mel-copy-icon-btn-default';

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={defaultAriaLabel}
      title={hasCopied ? c.copied : `${c.copyAria(phoneNumber)}: ${phoneNumber}`}
      suppressHydrationWarning
      className={`mel-copy-icon-btn ${sizeClass} ${variantClass} ${className}`}
    >
      {hasCopied ? (
        <Check className="mel-copy-icon w-3.5 h-3.5" aria-hidden="true" />
      ) : (
        <Copy className="mel-copy-icon w-3.5 h-3.5" aria-hidden="true" />
      )}

      {/* Floating confirmation badge */}
      {hasCopied && (
        <span
          role="status"
          aria-live="polite"
          className="mel-copy-toast-badge"
        >
          {c.copied}
        </span>
      )}
    </button>
  );
}
