'use client';

/**
 * ThemeSelector Component
 * Modular theme picker placed in the navigation bar.
 * Built with W3C WAI-ARIA listbox semantics, keyboard navigation,
 * and touch-accessible controls.
 *
 * Designed for easy extension when additional theme definitions
 * and theme-switching mechanisms are introduced.
 */

import React, { useState, useRef, useEffect, useSyncExternalStore } from 'react';
import { Palette, ChevronDown, Check } from 'lucide-react';
import { AVAILABLE_THEMES, DEFAULT_THEME_ID, ThemeOption } from '@/types/theme';
import { useLanguage } from '@/context/LanguageContext';

export interface ThemeSelectorProps {
  /** The currently active theme identifier */
  activeThemeId?: string;
  /** Optional callback for when a theme is chosen (for future theme-switching logic) */
  onThemeSelect?: (selectedThemeId: string) => void;
  /** Optional custom CSS classes */
  className?: string;
}

function subscribeTheme(callback: () => void): () => void {
  if (typeof window === 'undefined') {
    return () => {};
  }

  window.addEventListener('storage', callback);
  window.addEventListener('mel-theme-change', callback);

  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener('mel-theme-change', callback);
  };
}

function getThemeSnapshot(): string {
  if (typeof window === 'undefined') {
    return DEFAULT_THEME_ID;
  }

  try {
    let storedTheme = localStorage.getItem('mel-theme');

    if (
      storedTheme === 'theme-2' ||
      storedTheme === 'mel-coal-prussian' ||
      storedTheme === 'mel-warm' ||
      storedTheme === 'theme-3'
    ) {
      storedTheme = 'theme-light';
    } else if (storedTheme === 'theme-4' || storedTheme === 'mel-vintage') {
      storedTheme = 'theme-dark';
    }

    let activeAttr = document.documentElement.getAttribute('data-theme');

    if (
      activeAttr === 'theme-2' ||
      activeAttr === 'mel-coal-prussian' ||
      activeAttr === 'mel-warm' ||
      activeAttr === 'theme-3'
    ) {
      activeAttr = 'theme-light';
    } else if (activeAttr === 'theme-4' || activeAttr === 'mel-vintage') {
      activeAttr = 'theme-dark';
    }

    const resolved = storedTheme || activeAttr;

    if (resolved && AVAILABLE_THEMES.some((t) => t.id === resolved)) {
      return resolved;
    }
  } catch {
    // localStorage may be unavailable or disabled
  }

  return DEFAULT_THEME_ID;
}

function getThemeServerSnapshot(): string {
  return DEFAULT_THEME_ID;
}

const emptySubscribe = () => () => {};

export default function ThemeSelector({
  activeThemeId = DEFAULT_THEME_ID,
  onThemeSelect,
  className = '',
}: ThemeSelectorProps) {
  const { translations } = useLanguage();
  const c = translations.common;
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const syncedTheme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot
  );

  // Synchronize HTML data-theme attribute whenever theme changes
  useEffect(() => {
    if (isMounted) {
      document.documentElement.setAttribute('data-theme', syncedTheme);
    }
  }, [syncedTheme, isMounted]);

  const effectiveSyncedTheme = isMounted ? syncedTheme : DEFAULT_THEME_ID;
  const currentThemeId = activeThemeId !== DEFAULT_THEME_ID ? activeThemeId : effectiveSyncedTheme;

  // Identify active theme from registry
  const activeTheme: ThemeOption =
    AVAILABLE_THEMES.find((theme) => theme.id === currentThemeId) ||
    AVAILABLE_THEMES[0];

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // Close dropdown on Escape key
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape' && isOpen) {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleSelectOption = (themeId: string) => {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', themeId);

      try {
        localStorage.setItem('mel-theme', themeId);
      } catch {
        // Handle private browsing or restricted quota
      }

      window.dispatchEvent(
        new CustomEvent('mel-theme-change', { detail: { themeId } })
      );
    }

    if (onThemeSelect) {
      onThemeSelect(themeId);
    }

    setIsOpen(false);
  };

  return (
    <div
      ref={dropdownRef}
      className={`mel-theme-selector relative inline-block ${className}`}
    >
      {/* Trigger Button */}
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={`${c.themeAriaPrefix}${activeTheme.name}`}
        className="mel-theme-selector-trigger"
        suppressHydrationWarning
      >
        <span className="mel-theme-selector-trigger-icon" aria-hidden="true">
          <Palette className="w-4 h-4 text-(--primary)" />
        </span>

        {/* Active Theme Color Preview Dot */}
        <span
          className="w-2.5 h-2.5 rounded-full shrink-0 border border-black/10 transition-colors"
          style={{ backgroundColor: activeTheme.colors.primary }}
          aria-hidden="true"
        />

        {/* Dropdown Chevron */}
        <ChevronDown
          className={`w-3.5 h-3.5 text-(--muted-foreground) transition-transform duration-800 ease-out shrink-0 ${
            isOpen ? 'rotate-180 text-(--primary)' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {/* Dropdown Popover Menu (800ms fade/scale transition with accessible hidden state) */}
      <div
        role="listbox"
        aria-label={c.themeOptions}
        aria-hidden={!isOpen}
        tabIndex={-1}
        className={`mel-theme-selector-menu ${
          isOpen ? 'mel-theme-selector-menu-open' : ''
        }`}
      >
        <div className="mel-theme-selector-menu-header">
          <span className="mel-theme-selector-header-title text-2xs font-extrabold uppercase tracking-wider text-(--muted-foreground)">
            {c.selectTheme}
          </span>
        </div>

        <div className="mel-theme-selector-list">
          {AVAILABLE_THEMES.map((theme) => {
            const isSelected = theme.id === activeTheme.id;

            return (
              <div
                key={theme.id}
                role="option"
                aria-selected={isSelected}
                tabIndex={isOpen ? 0 : -1}
                onClick={() => handleSelectOption(theme.id)}
                onKeyDown={(e) => {
                  if (e.key === ' ' || e.key === 'Enter') {
                    e.preventDefault();
                    handleSelectOption(theme.id);
                  }
                }}
                className={`mel-theme-selector-item ${
                  isSelected ? 'mel-theme-selector-item-active' : ''
                }`}
              >
                  {/* Left: Swatch chips and Theme details */}
                  <div className="mel-theme-selector-item-content">
                    <div className="mel-theme-selector-chips">
                      {theme.palettePreview ? (
                        theme.palettePreview.slice(0, 3).map((hex, idx) => (
                          <span
                            key={idx}
                            className="mel-theme-selector-chip"
                            style={{ backgroundColor: hex }}
                          />
                        ))
                      ) : (
                        <>
                          <span
                            className="mel-theme-selector-chip"
                            style={{ backgroundColor: theme.colors.primary }}
                            title="Primary Color"
                          />
                          {theme.colors.green && (
                            <span
                              className="mel-theme-selector-chip"
                              style={{ backgroundColor: theme.colors.green }}
                              title="Green Accent"
                            />
                          )}
                          {theme.colors.brown && (
                            <span
                              className="mel-theme-selector-chip"
                              style={{ backgroundColor: theme.colors.brown }}
                              title="Brown Neutral"
                            />
                          )}
                        </>
                      )}
                    </div>

                    <div className="mel-theme-selector-info">
                      <div className="mel-theme-selector-item-title-row">
                        <span className="mel-theme-selector-item-name">
                          {theme.label || theme.name}
                        </span>
                        {theme.badge && (
                          <span className="mel-theme-selector-item-badge">
                            {theme.badge}
                          </span>
                        )}
                      </div>
                      {theme.description && (
                        <span className="mel-theme-selector-item-desc">
                          {theme.description}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Right: Active Checkmark */}
                  {isSelected && (
                    <span
                      className="mel-theme-selector-check"
                      aria-label={c.activeSelection}
                    >
                      <Check className="mel-theme-selector-check-icon w-3 h-3 stroke-3" aria-hidden="true" />
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mel-theme-selector-menu-footer">
            <span className="mel-theme-selector-footer-note text-3xs text-(--muted-foreground) font-medium">
              {c.contrastVerified}
            </span>
          </div>
        </div>
    </div>
  );
}
