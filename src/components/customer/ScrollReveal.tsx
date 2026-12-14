'use client';

import React, { useEffect, useRef, useState } from 'react';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  /** Stagger delay in milliseconds */
  delayMs?: number;
  /** Animation variant: 'fade-up' (default) | 'slide-left' | 'slide-right' | 'scale-up' */
  animation?: 'fade-up' | 'slide-left' | 'slide-right' | 'scale-up';
  /** Intersection threshold (0.0 to 1.0) */
  threshold?: number;
  /** Root margin offset */
  rootMargin?: string;
  /** Custom HTML tag to render */
  as?: React.ElementType;
}

/**
 * High-performance ScrollReveal component.
 * Uses IntersectionObserver to trigger smooth GPU entrance transitions
 * as elements scroll into the viewport.
 */
export default function ScrollReveal({
  children,
  className = '',
  delayMs = 0,
  animation = 'fade-up',
  threshold = 0.12,
  rootMargin = '0px 0px -25px 0px',
  as: Component = 'div',
}: ScrollRevealProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isSettled, setIsSettled] = useState(false);
  const containerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (isVisible) {
      const timer = window.setTimeout(() => {
        setIsSettled(true);
      }, delayMs + 850);
      return () => window.clearTimeout(timer);
    }
  }, [isVisible, delayMs]);

  useEffect(() => {
    // If IntersectionObserver is unsupported in legacy environment, reveal gracefully
    if (typeof IntersectionObserver === 'undefined') {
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

  let animationClass = 'reveal-on-scroll';

  if (animation === 'slide-left') {
    animationClass = 'reveal-slide-left';
  } else if (animation === 'slide-right') {
    animationClass = 'reveal-slide-right';
  } else if (animation === 'scale-up') {
    animationClass = 'reveal-scale-up';
  }

  return (
    <Component
      ref={containerRef}
      style={!isSettled && delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`${animationClass} ${isVisible ? 'reveal-visible' : ''} ${className}`}
    >
      {children}
    </Component>
  );
}
