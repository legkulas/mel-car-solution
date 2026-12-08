'use client';

import { useEffect, useRef } from 'react';

interface UseParallaxOptions {
  /**
   * Motion multiplier relative to scroll speed.
   * Restrained values (0.15 - 0.35) create smooth, cinematic depth without disorientation.
   * Default: 0.25
   */
  speed?: number;

  /**
   * Maximum translation in pixels (positive or negative) to prevent excessive displacement.
   * Default: 120
   */
  maxOffset?: number;

  /**
   * Direction of parallax motion.
   * 'up': Translates upward on scroll down (foreground-like or receding background)
   * 'down': Translates downward on scroll down (standard deep background)
   * Default: 'down'
   */
  direction?: 'up' | 'down';

  /**
   * Explicitly disable the parallax effect.
   * Default: false
   */
  disabled?: boolean;

  /**
   * Whether translation is calculated relative to the viewport center.
   * - `false`: Uses window.scrollY from the top of the page (ideal for top Hero sections).
   * - `true`: Uses the element's current position relative to the middle of the viewport (ideal for mid-page cards & sections).
   * Default: false
   */
  relativeToViewport?: boolean;
}

/**
 * Reusable, GPU-composited parallax hook.
 * Uses requestAnimationFrame, translate3d, and immediately disables motion
 * if `prefers-reduced-motion: reduce` is active in the user's OS or browser.
 */
export function useParallax<T extends HTMLElement = HTMLDivElement>(
  options: UseParallaxOptions = {}
) {
  const {
    speed = 0.25,
    maxOffset = 120,
    direction = 'down',
    disabled = false,
    relativeToViewport = false,
  } = options;

  const elementRef = useRef<T>(null);
  const animationFrameIdRef = useRef<number | null>(null);

  useEffect(() => {
    if (disabled || typeof window === 'undefined') {
      return;
    }

    // Accessibility Gate: Check prefers-reduced-motion
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotionQuery.matches) {
      if (elementRef.current) {
        elementRef.current.style.transform = '';
      }
      return;
    }

    const targetElement = elementRef.current;
    if (!targetElement) {
      return;
    }

    // Hardware GPU acceleration hint
    targetElement.style.willChange = 'transform';

    const handleScroll = () => {
      if (animationFrameIdRef.current !== null) {
        return;
      }

      animationFrameIdRef.current = window.requestAnimationFrame(() => {
        animationFrameIdRef.current = null;

        if (!targetElement) {
          return;
        }

        const rect = targetElement.getBoundingClientRect();
        const viewportHeight = window.innerHeight;

        // Only compute when element is visible or about to enter viewport
        if (rect.bottom >= -100 && rect.top <= viewportHeight + 100) {
          const directionMultiplier = direction === 'down' ? 1 : -1;
          let rawOffset: number;

          if (relativeToViewport) {
            const elementCenterY = rect.top + rect.height / 2;
            const viewportCenterY = viewportHeight / 2;
            const distanceFromCenter = elementCenterY - viewportCenterY;
            rawOffset = -distanceFromCenter * speed * directionMultiplier;
          } else {
            const scrollDistance = window.scrollY;
            rawOffset = scrollDistance * speed * directionMultiplier;
          }

          // Restrain within boundaries
          const clampedOffset = Math.max(-maxOffset, Math.min(maxOffset, rawOffset));

          targetElement.style.transform = `translate3d(0, ${clampedOffset.toFixed(2)}px, 0)`;
        }
      });
    };

    // Listen to scroll with passive listener for maximum performance
    window.addEventListener('scroll', handleScroll, { passive: true });
    // Initial call to set correct positioning
    handleScroll();

    // Listen to reduced-motion preference changes dynamically
    const handleMotionPreferenceChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        window.removeEventListener('scroll', handleScroll);
        if (targetElement) {
          targetElement.style.transform = '';
          targetElement.style.willChange = '';
        }
      } else {
        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
      }
    };

    reducedMotionQuery.addEventListener('change', handleMotionPreferenceChange);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      reducedMotionQuery.removeEventListener('change', handleMotionPreferenceChange);
      if (animationFrameIdRef.current !== null) {
        window.cancelAnimationFrame(animationFrameIdRef.current);
      }
      if (targetElement) {
        targetElement.style.willChange = '';
      }
    };
  }, [speed, maxOffset, direction, disabled, relativeToViewport]);

  return elementRef;
}
