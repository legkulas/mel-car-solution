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

let activeCancel: (() => void) | null = null;
let activeAnimationId: number | null = null;

export function smoothScrollTo(
  target: HTMLElement | string | number,
  options: SmoothScrollOptions = {}
): void {
  if (typeof window === 'undefined') {
    return;
  }

  // Immediately cancel any active in-flight smooth scroll animation
  if (activeCancel) {
    activeCancel();
    activeCancel = null;
  }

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

      if (!el) {
        return;
      }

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

  // Dynamically compute duration for comfortable glide when default is passed
  const computedDuration =
    duration === 500
      ? Math.min(650, Math.max(350, Math.abs(distance) * 0.18))
      : duration;

  const htmlEl = document.documentElement;
  const prevScrollBehavior = htmlEl.style.scrollBehavior;
  const prevScrollSnapType = htmlEl.style.scrollSnapType;

  // Temporarily disable native CSS smooth scroll and scroll-snap during JS animation
  // so the browser layout engine does not fight the 60fps frame-by-frame interpolation
  htmlEl.style.scrollBehavior = 'auto';
  htmlEl.style.scrollSnapType = 'none';

  const startTime = performance.now();
  let isCancelled = false;

  // Cancel animation if user intervenes with mousewheel or touch AFTER initial grace period
  const cancelEvents = ['wheel', 'touchstart', 'keydown', 'mousedown'];
  const GRACE_PERIOD_MS = 120; // Ignore residual trackpad/finger momentum from clicking the trigger

  const handleUserIntervention = () => {
    if (performance.now() - startTime < GRACE_PERIOD_MS) {
      return;
    }

    isCancelled = true;
    cleanup();
  };

  const cleanup = () => {
    if (activeAnimationId !== null) {
      window.cancelAnimationFrame(activeAnimationId);
      activeAnimationId = null;
    }
    cancelEvents.forEach((evt) => {
      window.removeEventListener(evt, handleUserIntervention, { capture: true });
    });
    htmlEl.style.scrollBehavior = prevScrollBehavior;
    htmlEl.style.scrollSnapType = prevScrollSnapType;
    if (activeCancel === cancelSelf) {
      activeCancel = null;
    }
  };

  const cancelSelf = () => {
    isCancelled = true;
    cleanup();
  };

  activeCancel = cancelSelf;

  cancelEvents.forEach((evt) => {
    window.addEventListener(evt, handleUserIntervention, { capture: true, passive: true });
  });

  // Standard smooth easing curve: easeOutQuart for buttery-smooth deceleration
  const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

  const step = (currentTime: number) => {
    if (isCancelled) {
      return;
    }

    const elapsed = currentTime - startTime;
    const progress = Math.min(1, elapsed / computedDuration);
    const easedProgress = easeOutQuart(progress);
    const currentY = startY + distance * easedProgress;

    window.scrollTo({
      left: 0,
      top: currentY,
      behavior: 'auto',
    });

    if (progress < 1) {
      activeAnimationId = window.requestAnimationFrame(step);
    } else {
      cleanup();
      window.scrollTo({
        left: 0,
        top: destinationY,
        behavior: 'auto',
      });

      // Crucial: Update URL hash only AFTER the scroll completes
      // so Next.js router / browser hash jump does not cancel the smooth scroll
      if (updateHash && hash && window.history.pushState) {
        window.history.pushState(null, '', `#${hash}`);
      }
      onComplete?.();
    }
  };

  activeAnimationId = window.requestAnimationFrame(step);
}
