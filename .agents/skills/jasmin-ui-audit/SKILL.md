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
