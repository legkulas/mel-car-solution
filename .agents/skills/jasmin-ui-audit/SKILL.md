---
name: jasmin-ui-audit
description: >-
  Use this skill to audit UI components, forms, and pages for W3C compliance, explicit label htmlFor associations,
  ARIA accessibility roles, and mobile layout quality as Jasmin, UI/UX & Frontend Specialist.
---

# Jasmin's UI & Accessibility Runbook

This runbook guides the agent through verifying that customer and mechanic interfaces meet W3C standards and mobile UX best practices.

## 1. W3C Compliance & Form Accessibility
- **Explicit Form Labels**: Every `<input>`, `<select>`, and `<textarea>` must have an explicit `id` bound to `<label htmlFor="id">`. Placeholders are never a substitute for labels.
- **Accessible Validation**: Use `aria-invalid`, `aria-describedby`, and `role="alert"` for form feedback.
- **Touch Targets**: Minimum **44 × 44 pixels** for mobile drivers.
- **Interactive State**: Toggle controls and slot selection buttons must declare state via `aria-pressed`, `aria-expanded`, or `role="radio"` / `role="radiogroup"`.
- **Keyboard Navigation**: All interactive elements must show a distinct `:focus-visible` ring.

## 2. Semantic HTML5 Landmarks
- `<header role="banner">` for navigation bars.
- `<main id="main-content">` for primary wizard and app content.
- `<nav aria-label="...">` for navigation links.
- `<section>` and `<article>` with sequential heading levels (`<h1>` through `<h3>`).

## 3. Hydration Hygiene
- Keep `suppressHydrationWarning` on `<html>` and `<body>` in `src/app/layout.tsx` to safeguard against browser extensions (ColorZilla, password managers).

## 4. Canonical Tailwind v4 CSS & Arbitrary Value Elimination
- **Enforce Canonical Classes (`suggestCanonicalClasses`)**: Replace arbitrary pixel brackets with canonical Tailwind utility classes whenever a scale or fractional step matches:
  - Heights: `min-h-[44px]` -> `min-h-11`, `h-[44px]` -> `h-11`, `min-h-[42px]` -> `min-h-10.5`, `h-[280px]` -> `h-70`.
  - Widths: `min-w-[44px]` -> `min-w-11`, `w-[44px]` -> `w-11`, `min-w-[76px]` -> `min-w-19`.
  - Colors & Themes: `bg-(--primary)` instead of `bg-[var(--primary)]`, `text-(--foreground)` instead of `text-[var(--foreground)]`.
  - Linear Gradients: `bg-linear-to-r` instead of `bg-gradient-to-r`.

## 5. Authentic Service Visual Direction & Accessibility Alt Text
- **Procedural Action Authenticity**: All service cards and promo visuals must depict Filipino mechanics performing the exact repair or maintenance task in a clean, professional auto shop (never generic stock vehicle exteriors).
- **Mandatory `imageAlt`**: Provide rich accessibility text describing the technician's role, the equipment used, the component being serviced, and the service context.
- **Semantic Storage**: Save service assets under `public/images/services/{service-slug}.png`.
