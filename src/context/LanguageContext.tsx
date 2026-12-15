'use client';

/**
 * LanguageContext
 * Provides global reactive language state (EN / TL) with localStorage persistence,
 * HTML lang attribute synchronization, and bilingual dictionary translation.
 */

import React, {
  createContext,
  useContext,
  useEffect,
  useCallback,
  useMemo,
  useSyncExternalStore,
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

const emptySubscribe = () => () => {};

function subscribeLanguage(callback: () => void): () => void {
  if (typeof window === 'undefined') {
    return () => {};
  }

  window.addEventListener('storage', callback);
  window.addEventListener('mel-language-change', callback);

  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener('mel-language-change', callback);
  };
}

function getLanguageSnapshot(): SupportedLanguage {
  if (typeof window === 'undefined') {
    return DEFAULT_LANGUAGE;
  }

  try {
    const stored = localStorage.getItem('mel-language');

    if (stored === 'EN' || stored === 'TL') {
      return stored;
    }
  } catch {
    // localStorage may be disabled or inaccessible
  }

  return DEFAULT_LANGUAGE;
}

function getLanguageServerSnapshot(): SupportedLanguage {
  return DEFAULT_LANGUAGE;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const syncedLanguage = useSyncExternalStore(
    subscribeLanguage,
    getLanguageSnapshot,
    getLanguageServerSnapshot
  );

  const language = isMounted ? syncedLanguage : DEFAULT_LANGUAGE;

  // Synchronize HTML lang attribute whenever language changes
  useEffect(() => {
    if (isMounted) {
      document.documentElement.lang = language === 'TL' ? 'fil-PH' : 'en-PH';
    }
  }, [language, isMounted]);

  const setLanguage = useCallback((newLang: SupportedLanguage) => {
    if (newLang !== 'EN' && newLang !== 'TL') {
      return;
    }

    try {
      localStorage.setItem('mel-language', newLang);
    } catch {
      // ignore storage errors
    }

    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('mel-language-change'));
    }
  }, []);

  const translations = DICTIONARY[language] || DICTIONARY[DEFAULT_LANGUAGE];

  const contextValue = useMemo(
    () => ({ language, setLanguage, translations }),
    [language, setLanguage, translations]
  );

  return (
    <LanguageContext.Provider value={contextValue}>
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
