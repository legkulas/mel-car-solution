'use client';

/**
 * LanguageSelector Component
 * Accessible, W3C WAI-ARIA compliant language dropdown selector.
 * Provides instant switching between:
 * - EN (English)
 * - TL (Taglish)
 *
 * Implements keyboard navigation, outside-click detection,
 * and canonical Tailwind v4 styling with high-contrast active indicators.
 */

import React, { useState, useRef, useEffect, KeyboardEvent } from 'react';
import { Globe, ChevronDown, Check } from 'lucide-react';
import { AVAILABLE_LANGUAGES, SupportedLanguage } from '@/types/language';
import { useLanguage } from '@/context/LanguageContext';

export interface LanguageSelectorProps {
  /** Optional custom CSS classes for custom positioning */
  className?: string;
  /** Optional compact mode flag (e.g. For tight mobile viewports) */
  compact?: boolean;
}

export default function LanguageSelector({
  className = '',
  compact = false,
}: LanguageSelectorProps) {
  const { language, setLanguage, translations } = useLanguage();
  const c = translations.common;
  const [isOpen, setIsOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState<number>(-1);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeOption =
    AVAILABLE_LANGUAGES.find((opt) => opt.code === language) ||
    AVAILABLE_LANGUAGES[0];

  // Close dropdown on outside click or scroll
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    function handleScroll() {
      setIsOpen(false);
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      window.addEventListener('scroll', handleScroll, { passive: true });
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isOpen]);

  // Handle focus when navigating options via keyboard
  useEffect(() => {
    if (isOpen && focusedIndex >= 0 && optionRefs.current[focusedIndex]) {
      optionRefs.current[focusedIndex]?.focus();
    }
  }, [isOpen, focusedIndex]);

  const handleSelectLanguage = (code: SupportedLanguage) => {
    setLanguage(code);
    const newIndex = AVAILABLE_LANGUAGES.findIndex((opt) => opt.code === code);
    if (newIndex >= 0) {
      setFocusedIndex(newIndex);
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    if (
      e.relatedTarget &&
      !dropdownRef.current?.contains(e.relatedTarget as Node)
    ) {
      setIsOpen(false);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      setIsOpen(false);
      triggerRef.current?.focus();
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
        setFocusedIndex(0);
      } else {
        setFocusedIndex((prev) =>
          prev < AVAILABLE_LANGUAGES.length - 1 ? prev + 1 : 0
        );
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
        setFocusedIndex(AVAILABLE_LANGUAGES.length - 1);
      } else {
        setFocusedIndex((prev) =>
          prev > 0 ? prev - 1 : AVAILABLE_LANGUAGES.length - 1
        );
      }
    }
  };

  return (
    <div
      ref={dropdownRef}
      onKeyDown={handleKeyDown}
      onBlur={handleBlur}
      className={`mel-lang-selector-root relative z-60 inline-block text-left ${className}`}
    >
      {/* Trigger Button */}
      <button
        ref={triggerRef}
        type="button"
        id="mel-language-selector-trigger"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls="mel-language-selector-menu"
        aria-label={`${c.language}: ${activeOption.name} (${activeOption.code})`}
        suppressHydrationWarning
        onClick={() => {
          setIsOpen((prev) => !prev);
          if (!isOpen) {
            const currentIndex = AVAILABLE_LANGUAGES.findIndex(
              (o) => o.code === language
            );
            setFocusedIndex(currentIndex >= 0 ? currentIndex : 0);
          }
        }}
        className="mel-lang-selector-trigger group inline-flex items-center gap-1.5 h-7 px-2.5 rounded-md text-xs font-semibold tracking-wide transition-all duration-200 border border-black/10 dark:border-white/15 bg-white/75 dark:bg-zinc-800/80 hover:bg-white dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-100 shadow-xs hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 cursor-pointer"
      >
        <Globe
          className="mel-lang-selector-icon w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0 transition-transform group-hover:rotate-12"
          aria-hidden="true"
        />
        <span className="mel-lang-selector-code font-bold tracking-wider">{activeOption.code}</span>
        {!compact && (
          <span className="mel-lang-selector-name hidden sm:inline opacity-75 font-normal text-2xs">
            · {activeOption.name}
          </span>
        )}
        <ChevronDown
          className={`mel-lang-selector-chevron w-3.5 h-3.5 opacity-60 transition-transform duration-200 ${
            isOpen ? 'rotate-180 opacity-100' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          id="mel-language-selector-menu"
          role="listbox"
          aria-labelledby="mel-language-selector-trigger"
          tabIndex={-1}
          className="mel-lang-selector-menu absolute left-0 mt-1.5 w-48 rounded-lg py-1 shadow-2xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 z-70 text-xs focus:outline-none animate-in fade-in zoom-in-95 duration-150"
        >
          <div className="mel-lang-selector-header px-2.5 py-1 text-3xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-400 border-b border-zinc-100 dark:border-zinc-800">
            {c.language}
          </div>
          {AVAILABLE_LANGUAGES.map((option, index) => {
            const isSelected = option.code === language;
            return (
              <button
                key={option.code}
                ref={(el) => {
                  optionRefs.current[index] = el;
                }}
                type="button"
                role="option"
                aria-selected={isSelected}
                tabIndex={0}
                onClick={() => handleSelectLanguage(option.code)}
                className={`mel-lang-selector-option w-full flex items-center justify-between px-2.5 py-2 text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-amber-500/10 text-amber-900 dark:text-amber-200 font-semibold'
                    : 'text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                } focus-visible:outline-none focus-visible:bg-amber-500/15`}
              >
                <div className="mel-lang-selector-item-content flex items-center gap-2">
                  <span
                    className={`mel-lang-selector-badge inline-flex items-center justify-center w-6 h-5 rounded text-3xs font-extrabold tracking-wide uppercase ${
                      isSelected
                        ? 'bg-amber-600 text-white shadow-xs'
                        : 'bg-zinc-200 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-200'
                    }`}
                  >
                    {option.code}
                  </span>
                  <div className="mel-lang-selector-text-group">
                    <span className="block font-medium">{option.name}</span>
                    <span className="block text-3xs opacity-70">
                      {option.description}
                    </span>
                  </div>
                </div>

                {isSelected && (
                  <Check
                    className="mel-lang-selector-check-icon w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 ml-1"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
