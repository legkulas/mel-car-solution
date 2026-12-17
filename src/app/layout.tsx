/**
 * Root Layout Component
 * Provides global HTML skeleton, W3C accessibility skip navigation links, and document metadata.
 */

import type { Metadata, Viewport } from 'next';
import './globals.css';
import { LanguageProvider } from '@/context/LanguageContext';
import { GarageStatusProvider } from '@/context/GarageStatusContext';

export const metadata: Metadata = {
  title: 'Mel Gives Car Solution | Iwas-Tirik Car Maintenance & Online Scheduling',
  description:
    'Book certified automotive mechanic appointments online with upfront Philippine Peso (₱) pricing, private 1-car garage reservation, and heavy-traffic/flood-ready PMS packages.',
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
  themeColor: '#CE7F20',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="mel-html-root" suppressHydrationWarning>
      <head>
        {/* Anti-FOUC immediate theme & language hydration script with legacy migration */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('mel-theme');if(t==='theme-2'||t==='mel-coal-prussian'||t==='mel-warm'||t==='theme-3'||t==='mel-classic'){t='theme-light';localStorage.setItem('mel-theme','theme-light');}else if(t==='theme-4'||t==='mel-vintage'){t='theme-dark';localStorage.setItem('mel-theme','theme-dark');}if(!t||(t!=='theme-light'&&t!=='theme-dark')){t='theme-light';}document.documentElement.setAttribute('data-theme',t);var l=localStorage.getItem('mel-language');if(l==='TL'){document.documentElement.setAttribute('lang','fil-PH');}else if(l==='EN'){document.documentElement.setAttribute('lang','en-PH');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="mel-body-root" suppressHydrationWarning>
        {/* W3C Accessibility: Skip Navigation Link for screen readers & keyboard users */}
        <a href="#main-content" className="mel-skip-link">
          Skip to main content
        </a>
        <LanguageProvider>
          <GarageStatusProvider>
            {children}
          </GarageStatusProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
