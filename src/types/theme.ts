/**
 * Theme System Types & Declarative Configurations
 * Modular foundation for application themes.
 */

export interface ThemeColorPalette {
  primary: string;
  accent?: string;
  surface?: string;
  background?: string;
  // Theme 1 (Mel Warm) tokens
  beige?: string;
  green?: string;
  brown?: string;
  // Theme 3 (Modern Blue) tokens
  blue?: string;
  sky?: string;
  charcoal?: string;
  ice?: string;
  secondary?: string;
  dark?: string;
  light?: string;
  // Light Theme (White & Gray) tokens
  white?: string;
  gray?: string;
  // Dark Theme (Dark Gray) tokens
  slate?: string;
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
 * Contains Warm Automotive (Default), Clean Light (White & Gray), Modern Blue, and Charcoal Dark.
 */
export const AVAILABLE_THEMES: readonly ThemeOption[] = [
  {
    id: 'mel-warm',
    name: 'Mel Warm Automotive',
    label: 'Warm Automotive (Default)',
    description: 'Warm workshop palette with rich orange, warm beige, forest green, and deep brown',
    badge: 'Default',
    palettePreview: ['#CE7F20', '#607938', '#533416', '#EEDFC7'],
    colors: {
      primary: '#CE7F20',
      green: '#607938',
      brown: '#533416',
      beige: '#EEDFC7',
      accent: '#607938',
      surface: '#FAF5ED',
      background: '#FFFFFF',
    },
  },
  {
    id: 'theme-light',
    name: 'Clean Slate Light',
    label: 'Light (White & Soft Gray)',
    description: 'Light, airy palette combining crisp white surfaces, lighter touches of soft grey, and refined slate typography',
    badge: 'Light',
    palettePreview: ['#FFFFFF', '#F1F5F9', '#CBD5E1', '#334155'],
    colors: {
      primary: '#334155',
      accent: '#64748B',
      surface: '#FFFFFF',
      background: '#F8FAFC',
      white: '#FFFFFF',
      gray: '#94A3B8',
      dark: '#1E293B',
      light: '#F8FAFC',
    },
  },
  {
    id: 'theme-3',
    name: 'Modern Precision (Sky & Blue)',
    label: 'Modern Blue (Sky & Slate)',
    description: 'Clean modern aesthetic with Ice Blue surface, Slate text, Electric Blue primary, and Sky Blue highlights',
    badge: 'Modern Blue',
    palettePreview: ['#3B82F6', '#60A5FA', '#1F2937', '#F0F9FF'],
    colors: {
      primary: '#3B82F6',
      secondary: '#60A5FA',
      dark: '#1F2937',
      light: '#F0F9FF',
      accent: '#3B82F6',
      surface: '#F0F9FF',
      background: '#F0F9FF',
    },
  },
  {
    id: 'theme-dark',
    name: 'Charcoal Dark',
    label: 'Dark (Dark Gray)',
    description: 'Sophisticated dark palette built around charcoal surfaces, slate borders, and readable silver-gray typography',
    badge: 'Dark',
    palettePreview: ['#121417', '#374151', '#E5E7EB', '#F3F4F6'],
    colors: {
      primary: '#E5E7EB',
      accent: '#9CA3AF',
      surface: '#1A1D23',
      background: '#121417',
      slate: '#1A1D23',
      dark: '#121417',
      light: '#F3F4F6',
    },
  },
] as const;

export const DEFAULT_THEME_ID = 'mel-warm';
