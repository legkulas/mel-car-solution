/**
 * Root Layout Component
 * Provides global HTML skeleton, W3C accessibility skip navigation links, and document metadata.
 */

import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Mel Gives Car Solution | Iwas-Tirik Car Maintenance & Bay Booking',
  description:
    'Book certified automotive mechanic appointments online with upfront Philippine Peso (₱) pricing, guaranteed 1-car 1-bay slots, and heavy-traffic/flood-ready PMS packages.',
  keywords: [
    'car repair philippines',
    'mechanic scheduling',
    'change oil manila',
    'pms promo',
    'brake service',
    'flood underchassis check',
    'auto repair shop',
  ],
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#f4581f',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="min-h-full antialiased scroll-smooth" suppressHydrationWarning>
      <body
        className="min-h-full flex flex-col font-sans bg-slate-50 text-gray-900"
        suppressHydrationWarning
      >
        {/* W3C Accessibility: Skip Navigation Link for screen readers & keyboard users */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#f4581f] focus:text-white focus:font-semibold focus:rounded-xl focus:shadow-lg focus:outline-none"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
