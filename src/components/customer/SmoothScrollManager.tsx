'use client';

import { useEffect } from 'react';
import { smoothScrollTo } from '@/utils/smoothScroll';

/**
 * Global Smooth Scroll Manager.
 *
 * Automatically intercepts clicks on any internal anchor (`a[href^="#"]`),
 * cancels the default abrupt browser jump, and smoothly glides to the target
 * section with accurate sticky header offset.
 *
 * Also checks window.location.hash on initial mount and smoothly scrolls if present.
 */
export default function SmoothScrollManager() {
  useEffect(() => {
    const handleDocumentClick = (e: MouseEvent) => {
      // Find closest anchor tag
      const anchor = (e.target as HTMLElement)?.closest('a');

      if (!anchor) {
        return;
      }

      const href = anchor.getAttribute('href');

      if (!href || !href.startsWith('#')) {
        return;
      }

      const targetId = href.replace(/^#/, '');

      if (!targetId) {
        return;
      }

      // Handle top of page or main content
      if (targetId === 'main-content' || targetId === 'top') {
        e.preventDefault();
        smoothScrollTo(0, { updateHash: true });
        return;
      }

      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        e.preventDefault();
        smoothScrollTo(targetElement, {
          headerOffset: 88,
          updateHash: true,
        });
      }
    };

    // Capture phase ensures we intercept before Next.js Link or native default handlers
    document.addEventListener('click', handleDocumentClick, { capture: true });

    // Handle initial page load with a hash (e.g. /#services)
    if (window.location.hash) {
      const initialTargetId = window.location.hash.replace(/^#/, '');
      const initialElement = document.getElementById(initialTargetId);

      if (initialElement) {
        const timer = setTimeout(() => {
          smoothScrollTo(initialElement, {
            headerOffset: 88,
            updateHash: false,
          });
        }, 120);

        return () => {
          clearTimeout(timer);
          document.removeEventListener('click', handleDocumentClick, { capture: true });
        };
      }
    }

    return () => {
      document.removeEventListener('click', handleDocumentClick, { capture: true });
    };
  }, []);

  return null;
}
