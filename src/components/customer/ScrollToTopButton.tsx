'use client';

import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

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
  const [isScrolledDown, setIsScrolledDown] = useState(false);

  useEffect(() => {
    let animationFrameId: number | null = null;

    const handleScroll = () => {
      if (animationFrameId !== null) return;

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
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <button
      type="button"
      onClick={handleScrollToTop}
      aria-label="Bumalik sa itaas / Scroll to top of page"
      title="Bumalik sa itaas (Scroll to top)"
      className={`fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-[#f4581f] hover:bg-[#dc450e] active:bg-[#c43c0c] text-white shadow-xl shadow-[#f4581f]/35 flex items-center justify-center cursor-pointer transition-interactive focus:outline-none focus-visible:ring-3 focus-visible:ring-[#f4581f] focus-visible:ring-offset-2 group ${
        isScrolledDown
          ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto hover:scale-110 active:scale-95'
          : 'opacity-0 translate-y-4 scale-75 pointer-events-none'
      } ${className}`}
    >
      <ArrowUp className="w-5 h-5 group-hover:-translate-y-0.5 transition-interactive" aria-hidden="true" />
    </button>
  );
}
