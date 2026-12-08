'use client';

import React, { useEffect, useState } from 'react';

/**
 * High-performance Scroll Progress Bar.
 * Renders a slim, brand-accented bar at the top of the viewport
 * that tracks the user's scroll depth across the entire page.
 */
export default function ScrollProgressBar() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let animationFrameId: number | null = null;

    const handleScroll = () => {
      if (animationFrameId !== null) return;

      animationFrameId = window.requestAnimationFrame(() => {
        animationFrameId = null;
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (totalHeight > 0) {
          const currentProgress = Math.min(1, Math.max(0, window.scrollY / totalHeight));
          setScrollProgress(currentProgress);
        }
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
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-50 h-[3px] pointer-events-none bg-black/5"
    >
      <div
        className="h-full bg-gradient-to-r from-[#f4581f] via-[#ff7c42] to-[#dc450e] origin-left will-change-transform shadow-xs shadow-[#f4581f]"
        style={{
          transform: `scaleX(${scrollProgress})`,
          transition: 'transform 80ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      />
    </div>
  );
}
