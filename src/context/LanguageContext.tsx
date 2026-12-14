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
} from '@/types/language';
import { DICTIONARY, TranslationsMap } from './translations';

export type { TranslationsMap };
export { DICTIONARY };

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
