---
name: jasmin-ui-audit
description: >-
  Use this skill to audit UI components, forms, and pages for W3C compliance, explicit label htmlFor associations,
  ARIA accessibility roles, and mobile layout quality as Jasmin, the UI/UX Specialist.
---

# Jasmin's UI & Accessibility Runbook

This runbook guides the agent through verifying that customer and mechanic interfaces meet W3C standards and mobile UX best practices.

## W3C Compliance Checklist
1. **Explicit Form Labels**: Every `<input>`, `<select>`, and `<textarea>` must have an `id` that matches a preceding `<label htmlFor="id">`. Placeholder text is not a label substitute.
2. **Interactive States**: Buttons that trigger modal actions or slot choices must use `aria-pressed`, `aria-expanded`, or `role="radio"`.
3. **Contrast & Sizing**: Touch targets must be at least 44x44px for drivers booking on mobile phones.
4. **Hydration Protection**: Root tags (`<html>` and `<body>`) must include `suppressHydrationWarning`.

## Semantic HTML Elements
- Use `<header role="banner">` for top bars.
- Use `<nav aria-label="...">` for links.
- Use `<main id="main-content">` for primary wizard view.
- Use `<section>` and `<article>` with heading levels (`<h1>` through `<h3>`) in proper sequence without skipping levels.
