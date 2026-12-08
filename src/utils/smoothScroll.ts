/**
 * Smoothly scrolls to a target element, element ID, or vertical Y position with an easing curve.
 * Works consistently across all modern browsers (Chrome, Edge, Safari, Firefox, iOS, Android).
 *
 * Automatically accounts for sticky/fixed header height plus breathing room so headings
 * are never covered or clipped. Handles browser history updates after the scroll completes
 * to avoid abrupt jump cancellations.
 */

export interface SmoothScrollOptions {
  /** Offset in px from the top of the viewport (accounts for sticky headers). Default: 88 */
  headerOffset?: number;
  /** Animation duration in milliseconds. Default: 500 */
  duration?: number;
  /** Whether to update window.history with the hash after animation ends. Default: true */
  updateHash?: boolean;
  /** Optional callback fired when the scroll animation completes */
  onComplete?: () => void;
}

export function smoothScrollTo(
  target: HTMLElement | string | number,
  options: SmoothScrollOptions = {}
): void {
  if (typeof window === 'undefined') return;

  const {
    headerOffset = 88,
    duration = 500,
    updateHash = true,
    onComplete,
  } = options;

  let targetY = 0;
  let hash = '';

  if (typeof target === 'number') {
    targetY = target;
  } else if (typeof target === 'string') {
    const cleanId = target.replace(/^#/, '');
    hash = cleanId;

    if (cleanId === 'top' || cleanId === 'main-content' || cleanId === '') {
      targetY = 0;
    } else {
      const el = document.getElementById(cleanId);
      if (!el) return;
      const rect = el.getBoundingClientRect();
      targetY = rect.top + window.scrollY - headerOffset;
    }
  } else if (target instanceof HTMLElement) {
    hash = target.id;
    const rect = target.getBoundingClientRect();
    targetY = rect.top + window.scrollY - headerOffset;
  }

  // Clamp targetY between 0 and maximum possible scroll height
  const maxScrollY = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight
  );
  const destinationY = Math.max(0, Math.min(targetY, maxScrollY));
  const startY = window.scrollY;
  const distance = destinationY - startY;

  // If already at or very close to destination, update hash and exit
  if (Math.abs(distance) < 2) {
    if (updateHash && hash && window.history.pushState) {
      window.history.pushState(null, '', `#${hash}`);
    }
    onComplete?.();
    return;
  }

  const startTime = performance.now();
  let isCancelled = false;

  // Cancel animation if user intervenes with mousewheel or touch
  const cancelEvents = ['wheel', 'touchstart', 'keydown', 'mousedown'];
  const handleUserIntervention = () => {
    isCancelled = true;
    cleanup();
  };

  const cleanup = () => {
    cancelEvents.forEach((evt) => {
      window.removeEventListener(evt, handleUserIntervention, { capture: true });
    });
  };

  cancelEvents.forEach((evt) => {
    window.addEventListener(evt, handleUserIntervention, { capture: true, passive: true });
  });

  // Standard smooth easing curve: easeOutCubic
  const easeOutCubic = (t: number) => --t * t * t + 1;

  const step = (currentTime: number) => {
    if (isCancelled) return;

    const elapsed = currentTime - startTime;
    const progress = Math.min(1, elapsed / duration);
    const easedProgress = easeOutCubic(progress);
    const currentY = startY + distance * easedProgress;

    window.scrollTo(0, currentY);

    if (progress < 1) {
      window.requestAnimationFrame(step);
    } else {
      cleanup();
      window.scrollTo(0, destinationY);

      // Crucial: Update URL hash only AFTER the scroll completes
      // so Next.js router / browser hash jump does not cancel the smooth scroll
      if (updateHash && hash && window.history.pushState) {
        window.history.pushState(null, '', `#${hash}`);
      }
      onComplete?.();
    }
  };

  window.requestAnimationFrame(step);
}
