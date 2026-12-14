'use client';

/**
 * LanguageContext
 * Provides global reactive language state (EN / TL) with localStorage persistence,
 * HTML lang attribute synchronization, and bilingual dictionary translation.
 */

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  ReactNode,
} from 'react';
import {
  SupportedLanguage,
  DEFAULT_LANGUAGE,
  AVAILABLE_LANGUAGES,
} from '@/types/language';

export interface TranslationsMap {
  topbar: {
    helpText: string;
    roadsideText: string;
  };
  header: {
    brandSubtitle: string;
    navHome: string;
    navServices: string;
    navAbout: string;
    navContact: string;
    langButtonAria: string;
  };
  hero: {
    title: string;
    subtitle: string;
    ctaBook: string;
    scrollPrompt: string;
  };
  services: {
    title: string;
    subtitle: string;
    viewRates: string;
    bookNow: string;
  };
  footer: {
    rights: string;
    hotline: string;
  };
}

export const DICTIONARY: Record<SupportedLanguage, TranslationsMap> = {
  EN: {
    topbar: {
      helpText: 'Need quick automotive help or roadside advice?',
      roadsideText: 'Roadside Assistance & Direct Inquiries',
    },
    header: {
      brandSubtitle: 'Talyer & Maintenance Hub · Metro Manila',
      navHome: 'Home',
      navServices: 'Services',
      navAbout: 'About Us',
      navContact: 'Contact',
      langButtonAria: 'Select language (Current: English)',
    },
    hero: {
      title: 'Your Local Auto Repair Workshop',
      subtitle:
        'Our certified mechanics quickly diagnose and fix engine, brake, and flood issues using proper tools. First come first serve basis — dedicated 1-car garage.',
      ctaBook: 'Book an Appointment with Kuya Mel!',
      scrollPrompt: 'Scroll to Explore',
    },
    services: {
      title: 'Our Automotive Services',
      subtitle:
        'Transparent pricing with no surprise add-ons. Select a package to reserve your slot.',
      viewRates: 'View Rates',
      bookNow: 'Book Now',
    },
    footer: {
      rights: 'All rights reserved.',
      hotline: 'Hotline Support',
    },
  },
  TL: {
    topbar: {
      helpText: 'Kailangan ng mabilisang tulong sa kotse o roadside advice?',
      roadsideText: 'Roadside Assistance at Direktang Tanong',
    },
    header: {
      brandSubtitle: 'Talyer & Maintenance Hub · Metro Manila',
      navHome: 'Tahanan',
      navServices: 'Mga Serbisyo',
      navAbout: 'Tungkol sa Amin',
      navContact: 'Kontak',
      langButtonAria: 'Pumili ng wika (Kasalukuyan: Taglish)',
    },
    hero: {
      title: 'Maaasahang Gawa at PMS sa Metro Manila',
      subtitle:
        'Mabilisang pagsusuri at de-kalidad na gawa sa makina, preno, at pang-ilalim. First come first serve basis — walang singitan, walang kasabay sa garahe.',
      ctaBook: 'Magpa-schedule kay Kuya Mel!',
      scrollPrompt: 'Mag-scroll Pababa',
    },
    services: {
      title: 'Mga Serbisyo sa Talyer',
      subtitle:
        'Malinaw na presyo at walang hidden charges. Pumili ng serbisyo para makapag-book ng slot.',
      viewRates: 'Tingnan ang Presyo',
      bookNow: 'Mag-book Na',
    },
    footer: {
      rights: 'Reserbado ang lahat ng karapatan.',
      hotline: 'Hotline Support',
    },
  },
};

interface LanguageContextValue {
  language: SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => void;
  translations: TranslationsMap;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<SupportedLanguage>(DEFAULT_LANGUAGE);

  // Synchronize from client storage after mount for hydration safety
  useEffect(() => {
    try {
      const stored = localStorage.getItem('mel-language') as SupportedLanguage | null;
      if (stored && (stored === 'EN' || stored === 'TL')) {
        setLanguageState(stored);
        document.documentElement.lang = stored === 'TL' ? 'fil-PH' : 'en-PH';
      } else {
        document.documentElement.lang = DEFAULT_LANGUAGE === 'TL' ? 'fil-PH' : 'en-PH';
      }
    } catch {
      // localStorage may be disabled or inaccessible
    }

    const handleExternalChange = (e: Event) => {
      const customEvent = e as CustomEvent<{ language: SupportedLanguage }>;
      if (customEvent.detail?.language && (customEvent.detail.language === 'EN' || customEvent.detail.language === 'TL')) {
        setLanguageState(customEvent.detail.language);
      }
    };

    window.addEventListener('mel-language-change', handleExternalChange);
    return () => {
      window.removeEventListener('mel-language-change', handleExternalChange);
    };
  }, []);

  const setLanguage = useCallback((newLang: SupportedLanguage) => {
    if (newLang !== 'EN' && newLang !== 'TL') return;
    setLanguageState(newLang);
    try {
      localStorage.setItem('mel-language', newLang);
      document.documentElement.lang = newLang === 'TL' ? 'fil-PH' : 'en-PH';
    } catch {
      // ignore storage errors
    }
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('mel-language-change', {
          detail: { language: newLang },
        })
      );
    }
  }, []);

  const translations = DICTIONARY[language] || DICTIONARY[DEFAULT_LANGUAGE];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, translations }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    return {
      language: DEFAULT_LANGUAGE,
      setLanguage: () => {},
      translations: DICTIONARY[DEFAULT_LANGUAGE],
    };
  }
  return context;
}
