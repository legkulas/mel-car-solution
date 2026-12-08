'use client';

import React, { useEffect, useRef, useState } from 'react';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  /** Stagger delay in milliseconds */
  delayMs?: number;
  /** Intersection threshold (0.0 to 1.0) */
  threshold?: number;
  /** Root margin offset, e.g. "0px 0px -60px 0px" */
  rootMargin?: string;
  /** Custom HTML tag to render */
  as?: React.ElementType;
}

/**
 * High-performance ScrollReveal component.
 * Uses IntersectionObserver to trigger smooth GPU entrance transitions
 * as elements scroll into the viewport.
 * Automatically respects `prefers-reduced-motion: reduce`.
 */
export default function ScrollReveal({
  children,
  className = '',
  delayMs = 0,
  threshold = 0.1,
  rootMargin = '0px 0px -40px 0px',
  as: Component = 'div',
}: ScrollRevealProps) {
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    // Accessibility check: immediately reveal if reduced motion is preferred or if IntersectionObserver is absent
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      const frameId = window.requestAnimationFrame(() => {
        setIsVisible(true);
      });
      return () => window.cancelAnimationFrame(frameId);
    }

    const currentTarget = containerRef.current;
    if (!currentTarget) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold,
        rootMargin,
      }
    );

    observer.observe(currentTarget);

    return () => {
      observer.disconnect();
    };
  }, [threshold, rootMargin]);

  return (
    <Component
      ref={containerRef}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`reveal-on-scroll ${isVisible ? 'reveal-visible' : ''} ${className}`}
    >
      {children}
    </Component>
  );
}
