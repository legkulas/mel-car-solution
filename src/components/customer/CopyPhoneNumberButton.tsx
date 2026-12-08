'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Copy, Check } from 'lucide-react';

interface CopyPhoneNumberButtonProps {
  /** The formatted phone number to copy (e.g. "0906-359-8012") */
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

  const defaultAriaLabel = accessibleLabel || `Kopyahin ang numerong ${phoneNumber}`;

  if (variant === 'badge') {
    return (
      <button
        type="button"
        onClick={handleCopy}
        aria-label={defaultAriaLabel}
        title={hasCopied ? 'Na-kopya na!' : `Kopyahin: ${phoneNumber}`}
        className={`motix-copy-badge-btn ${
          hasCopied
            ? 'motix-copy-badge-btn-active'
            : 'motix-copy-badge-btn-inactive'
        } ${className}`}
      >
        {hasCopied ? (
          <>
            <Check className="w-3 h-3 text-white" aria-hidden="true" />
            <span>Copied!</span>
          </>
        ) : (
          <>
            <Copy className="w-3 h-3" aria-hidden="true" />
            <span>Copy</span>
          </>
        )}
        <span className="sr-only" role="status" aria-live="polite">
          {hasCopied ? `Na-kopya ang numerong ${phoneNumber}` : ''}
        </span>
      </button>
    );
  }

  // Variant: 'icon' / 'ghost'
  const sizeClass = size === 'xs' ? 'motix-copy-icon-xs' : 'motix-copy-icon-sm';
  const variantClass = hasCopied
    ? 'motix-copy-icon-btn-active'
    : variant === 'ghost'
    ? 'motix-copy-icon-btn-ghost'
    : 'motix-copy-icon-btn-default';

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={defaultAriaLabel}
      title={hasCopied ? 'Na-kopya na!' : `Kopyahin: ${phoneNumber}`}
      className={`motix-copy-icon-btn ${sizeClass} ${variantClass} ${className}`}
    >
      {hasCopied ? (
        <Check className="w-3.5 h-3.5" aria-hidden="true" />
      ) : (
        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
      )}

      {/* Floating confirmation badge */}
      {hasCopied && (
        <span
          role="status"
          aria-live="polite"
          className="motix-copy-toast-badge"
        >
          Copied!
        </span>
      )}
    </button>
  );
}
