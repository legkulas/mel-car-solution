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
        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold transition-interactive cursor-pointer select-none border focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f4581f] ${
          hasCopied
            ? 'bg-emerald-600 text-white border-emerald-700 shadow-2xs'
            : 'bg-[#fff3ed] text-[#f4581f] border-[#fed5c2] hover:bg-[#f4581f] hover:text-white'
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
  const sizeClasses = size === 'xs' ? 'p-1 w-6 h-6' : 'p-1.5 w-7 h-7';

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={defaultAriaLabel}
      title={hasCopied ? 'Na-kopya na!' : `Kopyahin: ${phoneNumber}`}
      className={`relative inline-flex items-center justify-center rounded-md transition-interactive cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f4581f] ${sizeClasses} ${
        hasCopied
          ? 'bg-emerald-600 text-white shadow-2xs scale-105'
          : variant === 'ghost'
          ? 'text-white/80 hover:text-white hover:bg-white/20'
          : 'text-slate-500 hover:text-[#f4581f] hover:bg-[#fff3ed]'
      } ${className}`}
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
          className="absolute -top-7 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded bg-emerald-700 text-white text-[9px] font-black uppercase tracking-wider shadow-md pointer-events-none whitespace-nowrap animate-in fade-in zoom-in-95 duration-150"
        >
          Copied!
        </span>
      )}
    </button>
  );
}
