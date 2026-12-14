'use client';

import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { smoothScrollTo } from '@/utils/smoothScroll';
import { useLanguage } from '@/context/LanguageContext';

interface ScrollToTopButtonProps {
  /** Scroll distance threshold in px before the button appears. Default: 320 */
  thresholdPx?: number;
  className?: string;
}

/**
 * Floating Scroll-to-Top button.
 * Appears dynamically when the user scrolls down and smoothly glides to the top when clicked.
 * Includes unified transition tokens, hover micro-interactions, and accessible labels.
 */
export default function ScrollToTopButton({
  thresholdPx = 320,
  className = '',
}: ScrollToTopButtonProps) {
  const { translations } = useLanguage();
  const c = translations.common;
  const [isScrolledDown, setIsScrolledDown] = useState(false);

  useEffect(() => {
    let animationFrameId: number | null = null;

    const handleScroll = () => {
      if (animationFrameId !== null) {
        return;
      }

      animationFrameId = window.requestAnimationFrame(() => {
        animationFrameId = null;
        setIsScrolledDown(window.scrollY > thresholdPx);
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, [thresholdPx]);

  const handleScrollToTop = () => {
    smoothScrollTo(0, {
      duration: 500,
      updateHash: false,
    });
  };

  return (
    <button
      type="button"
      onClick={handleScrollToTop}
      aria-label={c.scrollToTopAria}
      title={c.scrollToTopTitle}
      suppressHydrationWarning
      className={`mel-scroll-top-btn group ${
        isScrolledDown
          ? 'mel-scroll-top-btn-visible'
          : 'mel-scroll-top-btn-hidden'
      } ${className}`}
    >
      <ArrowUp className="mel-scroll-top-icon" aria-hidden="true" />
    </button>
  );
}
