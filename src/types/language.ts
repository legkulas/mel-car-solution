/**
 * Language System Types & Declarative Configurations
 * Supports bilingual switching between English (EN) and Taglish (TL).
 */

export type SupportedLanguage = 'EN' | 'TL';

export interface LanguageOption {
  code: SupportedLanguage;
  label: string;
  name: string;
  description: string;
  badge?: string;
}

export const AVAILABLE_LANGUAGES: readonly LanguageOption[] = [
  {
    code: 'EN',
    label: 'EN',
    name: 'English',
    description: 'English',
    badge: 'EN',
  },
  {
    code: 'TL',
    label: 'TL',
    name: 'Taglish',
    description: 'Taglish (Filipino / English)',
    badge: 'TL',
  },
] as const;

export const DEFAULT_LANGUAGE: SupportedLanguage = 'EN';
