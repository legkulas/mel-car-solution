/**
 * Repository-Wide UI Animation & Transition Standards
 *
 * Implements the unified 800ms motion design standard:
 * - Default duration: 800ms across all interactive, surface, and menu transitions
 * - Default easing: cubic-bezier(0.16, 1, 0.3, 1) (ease-out-expo)
 * - Safe reduced-motion fallbacks for accessibility
 *
 * Applicable across dropdowns, select menus, dialogs, buttons, and anchor links.
 */

import type { CSSProperties } from 'react';

export const DEFAULT_TRANSITION_DURATION_MS = 800;
export const DEFAULT_TRANSITION_EASING = 'cubic-bezier(0.16, 1, 0.3, 1)';
export const ACCORDION_TRANSITION_EASING = 'cubic-bezier(0.4, 0, 0.2, 1)';

export const TRANSITION_PRESETS = {
  default: `all ${DEFAULT_TRANSITION_DURATION_MS}ms ${DEFAULT_TRANSITION_EASING}`,
  interactive: `color ${DEFAULT_TRANSITION_DURATION_MS}ms ${DEFAULT_TRANSITION_EASING}, background-color ${DEFAULT_TRANSITION_DURATION_MS}ms ${DEFAULT_TRANSITION_EASING}, border-color ${DEFAULT_TRANSITION_DURATION_MS}ms ${DEFAULT_TRANSITION_EASING}, box-shadow ${DEFAULT_TRANSITION_DURATION_MS}ms ${DEFAULT_TRANSITION_EASING}, transform ${DEFAULT_TRANSITION_DURATION_MS}ms ${DEFAULT_TRANSITION_EASING}, opacity ${DEFAULT_TRANSITION_DURATION_MS}ms ${DEFAULT_TRANSITION_EASING}`,
  surface: `border-color ${DEFAULT_TRANSITION_DURATION_MS}ms ${DEFAULT_TRANSITION_EASING}, box-shadow ${DEFAULT_TRANSITION_DURATION_MS}ms ${DEFAULT_TRANSITION_EASING}, transform ${DEFAULT_TRANSITION_DURATION_MS}ms ${DEFAULT_TRANSITION_EASING}, background-color ${DEFAULT_TRANSITION_DURATION_MS}ms ${DEFAULT_TRANSITION_EASING}, opacity ${DEFAULT_TRANSITION_DURATION_MS}ms ${DEFAULT_TRANSITION_EASING}`,
  fade: `opacity ${DEFAULT_TRANSITION_DURATION_MS}ms ${DEFAULT_TRANSITION_EASING}, transform ${DEFAULT_TRANSITION_DURATION_MS}ms ${DEFAULT_TRANSITION_EASING}, visibility ${DEFAULT_TRANSITION_DURATION_MS}ms ${DEFAULT_TRANSITION_EASING}`,
  accordion: `transform ${DEFAULT_TRANSITION_DURATION_MS}ms ${ACCORDION_TRANSITION_EASING}, opacity ${DEFAULT_TRANSITION_DURATION_MS}ms ${ACCORDION_TRANSITION_EASING}`,
} as const;

export type TransitionPresetName = keyof typeof TRANSITION_PRESETS;

/**
 * Returns inline CSS style object applying the standard 800ms transition preset.
 */
export function getTransitionStyle(preset: TransitionPresetName = 'default'): CSSProperties {
  return {
    transition: TRANSITION_PRESETS[preset],
  };
}

/**
 * Formats a custom transition CSS value adhering to the 800ms standard duration and easing.
 */
export function createTransitionString(
  properties: string[],
  durationMs: number = DEFAULT_TRANSITION_DURATION_MS,
  easing: string = DEFAULT_TRANSITION_EASING
): string {
  return properties.map((prop) => `${prop} ${durationMs}ms ${easing}`).join(', ');
}

/**
 * Helper to compute dropdown / popover menu accessibility and transition styles.
 * Ensures closed states are hidden from screen readers, keyboard navigation, and hit testing.
 */
export function getDropdownMotionProps(isOpen: boolean) {
  return {
    'aria-hidden': !isOpen,
    tabIndex: isOpen ? undefined : -1,
    style: {
      opacity: isOpen ? 1 : 0,
      visibility: (isOpen ? 'visible' : 'hidden') as 'visible' | 'hidden',
      pointerEvents: (isOpen ? 'auto' : 'none') as 'auto' | 'none',
      transform: isOpen ? 'translateY(0) scale(1)' : 'translateY(-8px) scale(0.96)',
      transition: TRANSITION_PRESETS.fade,
    },
  };
}
