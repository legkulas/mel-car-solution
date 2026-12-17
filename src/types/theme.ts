/**
 * Theme System Types & Declarative Configurations
 * Modular foundation for application themes (Light & Dark).
 */

export interface ThemeColorPalette {
  primary: string;
  accent?: string;
  surface?: string;
  background?: string;
  // Light & Dark tokens
  white?: string;
  gray?: string;
  slate?: string;
  dark?: string;
  light?: string;
  secondary?: string;
  [key: string]: string | undefined;
}

export interface ThemeOption {
  id: string;
  name: string;
  label?: string;
  description?: string;
  badge?: string;
  palettePreview?: readonly string[];
  colors: ThemeColorPalette;
}

/**
 * Registry of available theme configurations.
 * Strictly maintains Light and Dark themes matching the analyzed design system.
 */
export const AVAILABLE_THEMES: readonly ThemeOption[] = [
  {
    id: 'theme-light',
    name: 'Spike Light Theme',
    label: 'Light (Ice Blue & Cerulean)',
    description: 'Clean light aesthetic with Ice Blue canvas (#F0F5F9), pure white card surfaces, vibrant cerulean blue (#008ADA), and coral accents',
    badge: 'Light',
    palettePreview: ['#008ADA', '#F49E87', '#FFFFFF', '#F0F5F9'],
    colors: {
      primary: '#008ADA',
      accent: '#F49E87',
      surface: '#FFFFFF',
      background: '#F0F5F9',
      white: '#FFFFFF',
      gray: '#64748B',
      dark: '#111927',
      light: '#F0F5F9',
    },
  },
  {
    id: 'theme-dark',
    name: 'Spike Dark Theme',
    label: 'Dark (Midnight Navy & Cerulean)',
    description: 'Deep midnight navy palette (#0D1726) with elevated dark slate cards (#111D2D), vibrant cerulean blue (#008ADA), and coral accents',
    badge: 'Dark',
    palettePreview: ['#008ADA', '#F49E87', '#111D2D', '#0D1726'],
    colors: {
      primary: '#008ADA',
      accent: '#F49E87',
      surface: '#111D2D',
      background: '#0D1726',
      slate: '#162438',
      dark: '#0D1726',
      light: '#FFFFFF',
    },
  },
] as const;

export const DEFAULT_THEME_ID = 'theme-light';
