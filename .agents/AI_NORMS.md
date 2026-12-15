# Mel Gives Car Solution — AI Norms & Engineering Standards

This document outlines the core AI norms, team workflow, coding standards, and verification gates across the repository.

---

## 1. Squad Roster & Ownership Matrix

```
                      ┌─────────────────────────────────────────┐
                      │    1. JENNIFER (Solutions Architect)    │
                      │  • System Boundaries & Data Contracts   │
                      │  • Server/Client Split & Caching Plan   │
                      │  • Zero-Cost Constraint & ADRs          │
                      └────────────────────┬────────────────────┘
                                           │
                    Handoff: Contract Specs & Schema Blueprints
                                           │
                ┌──────────────────────────┴──────────────────────────┐
                ▼                                                     ▼
┌───────────────────────────────┐                     ┌───────────────────────────────┐
│  2. JASMIN (UI/UX Frontend)   │                     │  3. JV (Database/Concurrency) │
│  • W3C Semantic Markup        │                     │  • PostgreSQL & Migrations    │
│  • WCAG 2.2 AA Accessibility  │                     │  • tstzrange Exclusion Locks  │
│  • Mobile-First Responsive UI │                     │  • Supabase RLS & Idempotency │
│  • Hydration Guarding         │                     │  • Concurrency Error Handling │
└───────────────┬───────────────┘                     └───────────────┬───────────────┘
                │                                                     │
                └──────────────────────────┬──────────────────────────┘
                                           │
                         Handoff: Integrated Feature Candidate
                                           │
                                           ▼
                      ┌─────────────────────────────────────────┐
                      │    4. JEANELLE (Systems Verification)   │
                      │  • Static Analysis & TypeScript Gates   │
                      │  • Concurrency & Failure Mode Audits    │
                      │  • Next.js Production Build Validation  │
                      │  • Release Sign-Off / Cycle-Back        │
                      └─────────────────────────────────────────┘
```

### 1.1 Jennifer — Lead Solutions Architect
* **Primary Scope**: Application architecture, boundary definitions, and cost management.
* **Core Mandates**:
  1. **Server vs. Client Component Boundaries**: Push `'use client'` down to leaf nodes (e.g., interactive buttons, form inputs). Layouts, landing displays, and data loaders must default to React Server Components (RSC).
  2. **API & Action Contracts**: Define strict TypeScript interfaces for all inputs/outputs in `src/types/` before implementation begins.
  3. **Zero-Cost Constraint**: Enforce 100% free-tier compatibility (Supabase Free Tier, Vercel Hobby, zero paid dependencies).
  4. **Architectural Decision Records (ADR)**: Document significant architectural shifts (e.g., state management, caching models) in markdown format.

### 1.2 Jasmin — UI/UX & Frontend Specialist
* **Primary Scope**: Semantic HTML, accessible interactions, styling, and Core Web Vitals.
* **Core Mandates**:
  1. **W3C Semantic Standards**: Mandatory use of HTML5 landmark tags (`<header role="banner">`, `<main id="main-content">`, `<nav aria-label="...">`, `<section>`, `<article>`). Never use generic `<div>` wrappers when semantic tags exist.
  2. **Explicit Label Binding**: Every `<input>`, `<select>`, and `<textarea>` must have an explicit `id` matching `<label htmlFor="id">`. Placeholder text is strictly prohibited as a label substitute.
  3. **WAI-ARIA & Keyboard Navigation**: Dynamic choices must declare state via `aria-pressed`, `aria-expanded`, or `role="radiogroup"`. All interactive elements must show a distinct `:focus-visible` ring.
  4. **Touch Target Sizing**: Mobile touch targets must measure at least **44 × 44 pixels** to support drivers operating mobile devices.
  5. **Hydration Hygiene**: Preserve `suppressHydrationWarning` on `<html>` and `<body>` in root layouts to defend against third-party browser extensions (e.g. ColorZilla, password managers).
  6. **Authentic Automotive Visual Direction**: Service visual assets must authentically portray Filipino automotive technicians performing the specific repair or maintenance procedure in a well-equipped workshop. Generic exterior vehicle stock photos are strictly prohibited for service representations.
  7. **Canonical Tailwind Sizing & Pixel Elimination**: Eliminating arbitrary pixel notation in favor of canonical Tailwind v4 utilities (e.g. `min-h-11` instead of `min-h-[44px]`, `h-70` instead of `h-[280px]`).

### 1.3 JV — Database & Concurrency Engineer
* **Primary Scope**: Relational schemas, concurrency constraints, RLS security, and transactions.
* **Core Mandates**:
  1. **Hardware-Level Race Condition Prevention**: Never rely solely on client-side or application-level slot checks. Concurrency-critical tables (e.g., `appointments`) must use PostgreSQL `tstzrange` exclusion constraints (`EXCLUDE USING gist`) to physically prevent double-bookings.
  2. **Deterministic Foreign Keys**: All entity IDs must be valid PostgreSQL `UUID` types. Client catalogs and database seed rows must share identical, deterministic UUIDs.
  3. **Strict Row Level Security (RLS)**: Every table must enable RLS. Public anonymous roles must have explicit, restricted `INSERT` or `SELECT` policies with `WITH CHECK` clauses.
  4. **Defensive Error Mapping**: Catch Postgres error code `23P01` (`exclusion_violation`) in Server Actions and translate it to user-friendly recovery messages.

### 1.4 Jeanelle — QA & Systems Verification Specialist
* **Primary Scope**: Build validation, type safety, edge-case coverage, and release gates.
* **Core Mandates**:
  1. **Zero-Regression Gate**: Reject any code change that causes warnings or errors in `npm run lint` or `npm run build`.
  2. **Strict TypeScript Discipline**: Zero untyped `any` or loose type assertions. All external payloads must be parsed or validated.
  3. **Concurrency & Edge-Case Probing**: Probe all form boundaries, empty inputs, timezone transitions, and simultaneous slot contention.
  4. **Cycle-Back Authority**: Empowered to halt deployments and return tickets back to Jennifer (architecture), Jasmin (UI/W3C), or JV (database/locks) with reproducible logs.

---

## 2. Shared Engineering Rules & Coding Standards

### 2.1 File Organization & Naming Conventions
```text
src/
├── app/
│   ├── actions/          # Server Actions ('use server') -> camelCase.ts (e.g., book.ts)
│   ├── api/              # Route Handlers -> kebab-case/route.ts (e.g., api/slots/route.ts)
│   ├── dashboard/        # Mechanic routes -> page.tsx
│   ├── layout.tsx        # Root layout with accessibility landmarks & hydration guards
│   └── page.tsx          # Customer booking landing page
├── components/
│   └── customer/         # PascalCase.tsx (e.g., BookingWizard.tsx, ServiceSelector.tsx)
├── lib/                  # Shared clients -> supabase.ts
├── types/                # Strict domain interfaces -> booking.ts
└── utils/
    └── supabase/         # SSR helper modules -> client.ts, server.ts, middleware.ts
```

### 2.2 Server Action Pattern (Jennifer & JV)
All mutations must use typed Server Actions returning a predictable discriminated union:

```typescript
// Pattern: Discriminated Union Result
export type ServerActionResult<TData = unknown> =
  | { isSuccess: true; data: TData }
  | { isSuccess: false; userFacingErrorMessage: string; internalLogCode?: string };
```

```typescript
'use server';

import { getSupabaseServerAdministrativeClient } from '@/lib/supabase';
import { ServerActionResult } from '@/types/booking';

export async function executeReservation(payload: BookingPayload): Promise<ServerActionResult<{ bookingId: string }>> {
  // 1. Strict Server-Side Validation
  if (!payload.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
    return { isSuccess: false, userFacingErrorMessage: 'A valid email address is required.' };
  }

  try {
    const supabase = getSupabaseServerAdministrativeClient();
    const { data, error } = await supabase
      .from('appointments')
      .insert({ /* ... */ })
      .select('id')
      .single();

    if (error) {
      if (error.code === '23P01') { // Postgres exclusion constraint violation
        return {
          isSuccess: false,
          userFacingErrorMessage: 'This time slot was just claimed by another customer. Please select another slot.',
        };
      }
      throw error;
    }

    return { isSuccess: true, data: { bookingId: data.id } };
  } catch (err: unknown) {
    console.error('[executeReservation Error]:', err);
    return {
      isSuccess: false,
      userFacingErrorMessage: 'Unable to complete your reservation. Please try again.',
    };
  }
}
```

### 2.3 W3C Accessible Form Pattern (Jasmin)
All interactive form inputs must conform to W3C HTML5 and ARIA specifications:

```tsx
// Pattern: Accessible Form Control
<div className="space-y-1.5">
  <label
    htmlFor="customer-email-field"
    className="block text-xs font-semibold text-gray-700"
  >
    Email Address <span className="text-red-600" aria-hidden="true">*</span>
  </label>
  <input
    id="customer-email-field"
    name="customerEmail"
    type="email"
    required
    aria-required="true"
    aria-invalid={hasValidationError ? 'true' : 'false'}
    aria-describedby={hasValidationError ? 'customer-email-error' : 'customer-email-hint'}
    autoComplete="email"
    value={emailValue}
    onChange={(e) => setEmailValue(e.target.value)}
    className="w-full px-3.5 py-2.5 text-sm bg-white border rounded-xl focus-visible:ring-2 focus-visible:ring-blue-600"
  />
  {hasValidationError ? (
    <p id="customer-email-error" role="alert" className="text-xs text-red-600">
      Please provide a valid email format (e.g. name@domain.com).
    </p>
  ) : (
    <p id="customer-email-hint" className="text-[11px] text-gray-500">
      We will send your receipt and bay assignment here.
    </p>
  )}
</div>
```

### 2.4 PostgreSQL Concurrency Lock Pattern (JV)
All scheduling intervals must be constrained in PostgreSQL using `tstzrange` and `btree_gist`:

```sql
-- Pattern: Absolute Overbooking Lock
CREATE EXTENSION IF NOT EXISTS btree_gist;

CREATE TABLE appointments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    start_time TIMESTAMPTZ NOT NULL,
    end_time TIMESTAMPTZ NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'confirmed',
    CONSTRAINT valid_interval CHECK (end_time > start_time),
    -- Uses tstzrange for TIMESTAMPTZ columns
    CONSTRAINT prevent_overlapping_appointments
    EXCLUDE USING gist (
        tstzrange(start_time, end_time) WITH &&
    ) WHERE (status != 'cancelled')
);
```

### 2.5 UI Transition & Motion Standards (Jasmin & Jennifer)
All interactive components, animated surfaces, anchor links, dropdowns, and scroll motions must adhere to a unified motion design system. Ad-hoc per-element timings (e.g. uncoordinated `duration-150` or ad-hoc durations) are strictly prohibited.

1. **Shared 300ms Transition Primitive Standard**:
   - **Repository Standard Duration**: `300ms` across interactive, surface, accordion, and menu transitions.
   - **Standard Easing**: `cubic-bezier(0.16, 1, 0.3, 1)` (ease-out-expo) for responsive interactive feedback; `cubic-bezier(0.4, 0, 0.2, 1)` for accordion collapse.
   - **Helper Module**: Shared primitives and preset tokens are exposed via `src/utils/motion.ts` (`DEFAULT_TRANSITION_DURATION_MS = 300`, `TRANSITION_PRESETS`, `getTransitionStyle()`, `getDropdownMotionProps()`).

   | Token / Class | Duration | Timing Easing Curve | Animated CSS Properties | Applicable Component Types |
   | :--- | :--- | :--- | :--- | :--- |
   | `.transition-default` | `300ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `all` | General interactive elements, cards, and state transitions |
   | `.transition-interactive` | `300ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `background-color`, `border-color`, `color`, `box-shadow`, `transform` | All buttons (primary, secondary, icon), navigation links, calendar date chips, time slot pills |
   | `.transition-surface` | `300ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `border-color`, `box-shadow`, `transform`, `background-color` | Service cards, feature pillar cards, testimonial cards, brand ticker badges |
   | `.transition-fade` | `300ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `opacity`, `transform`, `visibility` | Dropdown menus, select popovers, modals, tooltips |
   | `.transition-accordion` | `300ms` | `cubic-bezier(0.4, 0, 0.2, 1)` | `transform`, `opacity` | FAQ disclosure buttons, accordion chevrons, collapse wrappers |
   | `prefers-reduced-motion` | `0.01ms` | `linear` | All properties | Global accessibility reset for users requesting reduced motion in their OS |

2. **Anchor Links (`<a>`) Standard**:
   - **Default Appearance**: Anchor links globally default to `text-decoration: none` (no underline) in both normal and hover states.
   - **Hover Transitions**: Smooth `300ms` transitions over active theme variables (`color`, `background-color`, `border-color`, `box-shadow`, `opacity`).
   - Component stylesheets and templates must avoid ad-hoc `underline` utility classes on phone numbers, navigation items, quote links, and action buttons.

3. **Dropdowns & Select Menus Standard**:
   - **Animation**: Open and close states must animate with a `300ms` fade-in / fade-out transition paired with subtle translation (`translateY(-8px)` -> `translateY(0)`) and scaling (`scale(0.96)` -> `scale(1)`).
   - **Accessibility & Non-Interactive Inactive State**: When closed, dropdown menus must be completely non-interactive and inaccessible to keyboard/screen readers:
     - Apply `visibility: hidden; opacity: 0; pointer-events: none;` in CSS so the browser completely skips layout hit testing and tab navigation while allowing CSS exit transitions to finish.
     - Bind `aria-hidden={!isOpen}` on the menu container and set `tabIndex={isOpen ? 0 : -1}` on selectable options.
     - On `Escape` key trigger, close the menu and return keyboard focus to the trigger button (`triggerRef.current?.focus()`).

4. **Parallax Motion Standards**:
   - Parallax effects must remain subtle (`speedFactor <= 0.35`) and strictly GPU-composited (`transform: translate3d(...)` with `will-change: transform`).
   - Parallax media containers must enforce `overflow-hidden` with scale compensation (e.g. `scale-110` / `scale-115`) to prevent unpainted boundary gaps during vertical scroll.
   - Parallax movement must be immediately disabled when `prefers-reduced-motion: reduce` evaluates to true.

5. **Navigation Scroll & Header Offset**:
   - `scroll-behavior: smooth` must be declared on `html`.
   - `scroll-padding-top` (set to `5.5rem` / `88px` or `6rem` / `96px`) must be declared on `html` to account for the sticky header (`h-18` / `h-20`).
   - Every target section anchor (`#services`, `#booking-wizard`, `#about`, `#reviews`, `#faq`, `#contact`) must declare `scroll-mt-24` (96px) to guarantee clean, unclipped heading presentation.

---

### 2.6 Modular Semantic CSS & Tailwind CSS v4 `@apply` Conventions (Jasmin & Jeanelle)
To maintain clean, readable JSX templates and reusable, semantic styling across the application, all UI components must avoid unwieldy inline Tailwind utility strings in favor of semantic class names (`.mel-*`) backed by modular partial stylesheets:

1. **Directory Structure & Import Hierarchy**:
   ```text
   src/
   ├── app/
   │   └── globals.css             # Root entrypoint with @import "tailwindcss"; & modular imports
   └── styles/
       ├── tokens.css              # @theme tokens, :root CSS variables & @utility transition tokens
       └── components/             # Domain-scoped partial stylesheets (@layer components)
           ├── layout-footer.css
           ├── topbar-header.css
           ├── hero.css
           ├── social-proof.css
           ├── services.css
           ├── pillars-testimonials.css
           └── location-faq.css
   ```

2. **Tailwind v4 Native Import Graph & Circular Reference Prevention**:
   - `globals.css` imports `tailwindcss` and partial stylesheets directly using native CSS `@import`.
   - **Strict Rule on `@reference`**: Do **NOT** add `@reference "../../app/globals.css"` inside partial stylesheets that are already imported by `globals.css`. In Tailwind CSS v4, imported files participate in the same compilation graph. Adding an `@reference` back to the root entry point causes circular recursion resulting in `EMFILE: too many open files`.

3. **Custom Utilities in `@apply`**:
   - Any custom class invoked inside an `@apply` directive (e.g., `@apply transition-interactive;`) must be defined as `@utility <name> { ... }` in `tokens.css` before the component partials are loaded. Standard plain CSS classes cannot be consumed by `@apply`.

4. **Selector Marker Handling (`group`)**:
   - `group` is a parent selector marker, not an `@apply`-able utility class. Never write `@apply group;` (causes `Cannot apply unknown utility class group`). Keep `group` directly on the JSX element.

5. **Component Scoping with `@layer components`**:
   - All semantic class definitions in `src/styles/components/*.css` must be wrapped within `@layer components { ... }` to ensure proper Tailwind cascade ordering and override behavior.

6. **Mandatory Semantic Class Extraction Default Pattern**:
   - For all new UI components and edits going forward, extracting raw Tailwind utility chains into semantic custom class names (`.mel-*`) backed by `@apply` inside modular component stylesheets is the **mandatory default pattern**.
   - Raw Tailwind utility strings must not be left inline on elements featuring long, repeated, or complex styling chains.
   - **Permissible Exceptions**: Elements that only require one or two trivial layout utilities (e.g., `flex items-center gap-2`, `hidden sm:block`) or single-use dynamic runtime styling (e.g., `style={{ backgroundColor: hex }}`) may retain inline utilities or style attributes.
   - **Styling Architecture Rules**:
     1. Name classes using the unified brand namespace (`.mel-*`, e.g., `.mel-service-option-card`, `.mel-form-fieldset`, `.mel-slot-picker-header`).
     2. Move styling into `@layer components` within the appropriate stylesheet under `src/styles/components/` using `@apply` and CSS custom variables (`var(--primary)`, `var(--surface)`, `var(--foreground)`, etc.) so that multi-theme switching cascades seamlessly.
     3. Keep JSX markup clean, semantic, and readable without compromising responsive behavior or interactive pseudo-states (`hover:`, `focus-visible:`, `active:`).

7. **Consolidation of Standalone Properties into `@apply` Directive**:
   - Whenever defining or refactoring `.mel-*` classes, always prefer Tailwind utility classes inside `@apply` over raw CSS declarations whenever a direct utility exists.
   - **Target Conversions**:
     - Dimensions & Layout: `width: 100%` -> `w-full`, `height: 100%` -> `h-full`, `height: 100vh` / `height: 100dvh` -> `h-screen h-dvh`, `display: flex` -> `flex`, `flex-direction: column` -> `flex-col`, `overflow: hidden` -> `overflow-hidden`, `overflow-x: clip` -> `overflow-x-clip`.
     - Styling & Visibility: `background: transparent` -> `bg-transparent`, `border-radius: 1.5rem` -> `rounded-3xl`, `opacity: 0` -> `opacity-0`, `visibility: hidden` -> `invisible`, `pointer-events: none` -> `pointer-events-none`, `opacity: 0.9` -> `opacity-90`.
   - **Declaration Scoping**: Standalone declarations outside `@apply` must be strictly reserved for dynamic theme CSS variables (`var(--primary)`, `var(--surface)`, `border-color: var(--border)`), multi-stop linear gradients, hardware-accelerated transforms (`transform: translateY(...) scale(...)`), or custom browser filters.
   - **Refactoring Guardrails**: Preserve existing class ordering, responsive prefixes (`sm:`, `md:`, `lg:`), and custom selectors. Verify that no unintended layout or specificity regressions occur.

8. **Enforce Canonical Tailwind v4 Utility Naming (`tailwindcss(suggestCanonicalClasses)`)**:
   - In accordance with Tailwind CSS v4 and the Tailwind CSS Language Server diagnostic engine (`suggestCanonicalClasses`), all stylesheet `@apply` directives and JSX `className` definitions must use official canonical utility syntax. Legacy v3 syntax and overly verbose arbitrary expressions must be avoided:
     1. **Dimension Bracket Elimination & Fractional Scales**: Always replace arbitrary pixel brackets with canonical scale steps whenever a match exists (multiples of 4px = 0.25rem, or 2px = 0.5 step).
        - Heights: `min-h-[44px]` -> `min-h-11`, `h-[44px]` -> `h-11`, `min-h-[42px]` -> `min-h-10.5`, `h-[280px]` -> `h-70`, `max-h-[320px]` -> `max-h-80`.
        - Widths: `min-w-[44px]` -> `min-w-11`, `w-[44px]` -> `w-11`, `min-w-[76px]` -> `min-w-19`, `w-[240px]` -> `w-60`.
        - Spacing: `p-[16px]` -> `p-4`, `gap-[12px]` -> `gap-3`.
     2. **Linear Gradients**: Use `bg-linear-to-{dir}` (`bg-linear-to-r`, `bg-linear-to-b`, `bg-linear-to-t`, etc.) instead of legacy `bg-gradient-to-{dir}`. This generates canonical color-space progressive enhancement (`@supports (background-image: linear-gradient(in lab, red, red)) { --tw-gradient-position: ... in oklab; }`) with automatic fallback.
     3. **CSS Custom Property Shorthand**: Use `bg-(--var-name)`, `text-(--var-name)`, `border-(--var-name)` instead of verbose arbitrary wrapper notation `bg-[var(--var-name)]`, `text-[var(--var-name)]`.
     4. **Bare Integers for Dimensions & Indices**: Use bare integer utilities for scales that support dynamic numbers in v4, such as z-index (`z-55`, `z-60`, `z-70` instead of `z-[55]`, `z-[60]`, `z-[70]`) and SVG stroke widths (`stroke-3` instead of `stroke-[3]`).
     5. **Flexbox & Overflow Shorthands**: Use modern standard shorthands `shrink` / `shrink-0` and `grow` / `grow-0` instead of deprecated `flex-shrink` and `flex-grow`; use `text-ellipsis` instead of `overflow-ellipsis`.
   - **Linting & CI Guardrail**: Any pull request or component update triggering `tailwindcss(suggestCanonicalClasses)` must be refactored to its canonical equivalent prior to deployment.

9. **Mandatory Semantic, Purpose-Driven Class Naming** (Jasmin & Jennifer):
   - Whenever creating components, elements, or markup with a class attribute, assign a semantic, purpose-driven class name (e.g., `user-profile-card`, `payment-summary-box`, `booking-summary-panel`, `customer-contact-group`) instead of generic or placeholder names (e.g., `box`, `wrapper1`, `temp`, `container2`).
   - Strictly avoid generic placeholders such as `wrapper`, `box`, `item1`, `div2`, `content-area-temp`, or ambiguous numbering.
   - Every class name must communicate the exact functional role, domain purpose, or structural intent of the element within the automotive scheduling system.

---

### 2.7 Code Block Spacing & Explicit Bracing Standard (Jennifer & Jeanelle)
To ensure long-term codebase maintainability, visual clarity, and error prevention, all TypeScript, JavaScript, and React source code must adhere to clean block spacing and explicit bracing:

1. **Explicit Curly Braces for Control Statements**:
   - Single-line compressed statements (e.g., `if (condition) return;` or `if (cond) doSomething();`) are strictly prohibited.
   - Always format conditional guards with multi-line explicit blocks and braces:
     ```typescript
     // PREFERRED:
     if (newLang !== 'EN' && newLang !== 'TL') {
       return;
     }

     // AVOID:
     if (newLang !== 'EN' && newLang !== 'TL') return;
     ```

2. **Vertical Breathing Room Between Code Blocks**:
   - Separate distinct operations (early return guards, `try...catch` blocks, secondary `if` checks, state updates, external event dispatches) with blank lines.
   - Example:
     ```typescript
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
     ```


---

### 2.7 Authentic Service Visual Assets & Accessibility Standards (Jasmin & Jennifer)
Automotive service visuals are central to customer trust, conversion rate, and visual clarity. Generic vehicle photos fail to communicate what the customer is actually purchasing.

1. **Service Action Alignment Mandate**:
   - Every service card, banner, or promotional asset must depict the **specific mechanical procedure or diagnostic action** matching the service title:
     - **Heavy PMS & Multi-Point Inspection**: Technician inspecting engine bay fluids, belts, and hoses with an LED inspection light and clipboard.
     - **Engine Overhaul**: Specialist torquing a cylinder head or assembling valve trains on an engine rebuild stand.
     - **Change Oil & Filter**: Close-up action shot pouring golden synthetic oil via funnel into the engine filler neck.
     - **Brake Repair**: Servicing disc rotors, ceramic pads, and hydraulic calipers with the wheel off on a lift.
     - **Underchassis & Suspension**: Low-angle view looking upward beneath a raised vehicle inspecting tie rods, ball joints, and control arm bushings.
     - **OBD-II Diagnostics**: In-cabin over-the-shoulder view of a specialist operating a rugged touchscreen scanner displaying live ECU telemetry waveforms.
     - **Body & Paint Collision**: Technician in full spray suit and dual-cartridge respirator applying clear coat with an HVLP spray gun inside a spray booth.

2. **Cultural & Workshop Authenticity**:
   - Visuals must portray **Filipino automotive mechanics and technicians** working in a clean, brightly lit, professional auto shop.
   - Mechanics must wear professional workwear (e.g. navy blue mechanic uniforms, branded shop shirts) and standard PPE (nitrile gloves, safety glasses, respirators during painting).
   - Workshop equipment should reflect standard professional gear (two-post hydraulic lifts, calibrated torque wrenches, digital OBD-II diagnostic tablets, oil drain pans).

3. **Strict Prohibition on Generic Stock Vehicle Exteriors**:
   - Do **NOT** use generic exterior photos of cars or SUVs (e.g. standard stock photos of a parked Toyota Innova, Hilux, Vios, or Fortuner) as the primary image for a service card. The focus must be the mechanic's craftsmanship and active procedure.

4. **Mandatory Accessibility Alt Text (`imageAlt`)**:
   - Every service image must include a rich, descriptive `imageAlt` property explaining:
     1. The role/persona of the technician (e.g., *"Filipino mechanic in navy uniform"*).
     2. The specific tool or equipment in use (e.g., *"using an LED inspection light"*, *"calibrated torque wrench"*).
     3. The exact vehicle component or area being serviced (e.g., *"cylinder head on an engine rebuild stand"*, *"disc brake rotor and caliper assembly"*).
     4. The context of the service (e.g., *"during a 30-point safety PMS inspection"*).
   - This ensures full compliance with WCAG 2.2 Level AA accessibility standards for screen-reader users and improves visual SEO indexing.

5. **Semantic File Naming & Directory Convention**:
   - Store all service imagery in `public/images/services/`.
   - Use kebab-case descriptive filenames based on the service slug (e.g. `pms-inspection.png`, `engine-overhaul.png`, `change-oil.png`, `brake-repair.png`, `underchassis-repair.png`, `obd2-diagnostics.png`, `body-paint-repair.png`). Avoid vehicle model names in filenames.

---

## 3. Step-by-Step Handoff & Verification Lifecycle

```
[User Request / New Feature]
            │
            ▼
┌─────────────────────────┐
│ Stage 1: ARCHITECTURE   │  Owner: JENNIFER
│ • Define scope & limits │  Artifact: Contract Interface + Scope Checklist
│ • Specify data payload  │  Exit Gate: No unbudgeted dependencies, RSC boundary set
└───────────┬─────────────┘
            │
            ├──────────────────────────────────────────┐
            ▼                                          ▼
┌─────────────────────────┐                ┌─────────────────────────┐
│ Stage 2A: UI & UX       │ Owner: JASMIN  │ Stage 2B: DATABASE      │ Owner: JV
│ • Semantic HTML5 layout │                │ • Schema migration SQL  │
│ • Form & ARIA states    │                │ • Exclusion constraints │
│ • Mobile touch targets  │                │ • RLS policies & action │
└───────────┬─────────────┘                └───────────┬─────────────┘
            │                                          │
            └────────────────────┬─────────────────────┘
                                 │
                                 ▼
┌────────────────────────────────────────────────────────────┐
│ Stage 3: INTEGRATION & VERIFICATION                        │ Owner: JEANELLE
│ • Execute: npm run check ONLY if explicitly told by user   │
│ • Execute: Next.js build verification when required        │
│ • Test: Concurrency race condition (error 23P01 handling)   │
│ • Audit: W3C keyboard navigation and screen-reader tree    │
└────────────────────────────┬───────────────────────────────┘
                             │
              ┌──────────────┴──────────────┐
              │ Result Clean?               │
              ▼                             ▼
       [ NO - REGRESSION ]           [ YES - CLEAN ]
              │                             │
              ▼                             ▼
    CYCLE-BACK LOOP:                 RELEASE READY:
    • W3C/ARIA -> Jasmin             • Verification complete
    • Concurrency/DB -> JV           • Unstaged for user review
    • Spec/Boundary -> Jennifer      • Contributors listed
```

### Definition of Done (DoD) Checklist
Before any feature or fix is declared complete:
- [ ] **Jennifer**: All Server and Client component boundaries comply with RSC rules; data models specify required visual and metadata contracts.
- [ ] **Jasmin**: Semantic HTML validated; inputs have associated labels; zero hydration errors; all service visuals depict authentic procedural actions with rich `imageAlt` accessibility text; all Tailwind classes follow canonical syntax (`suggestCanonicalClasses`).
- [ ] **JV**: Concurrency locks tested; RLS policies configured; foreign keys use UUIDs.
- [ ] **Jeanelle**: Code verified clean for user review (git commit/push only upon explicit user command; agent NEVER runs `npm run check` unless explicitly told by user; zero canonical class warnings or asset mismatches).

---

## 4. Policy for Autonomous Execution & Permissions

1. **Git Commits & Pushes (Explicit Command Required)**:
   - **THE AI AGENT MAY RUN `git commit` AND `git push` ONLY AFTER RECEIVING AN EXPLICIT USER COMMAND IN CHAT.**
   - Do NOT commit or push autonomously, proactively, or as part of a task wrap-up without direct approval.
   - The user retains ownership over staging, committing, and pushing changes. By default, all modified files must remain unstaged in the working tree for the user's manual inspection unless an explicit command to stage, commit, or push is provided.

2. **STRICT PROHIBITION ON AUTOMATIC `npm run check` (MANDATORY)**:
   - **DO NOT RUN `npm run check` UNLESS EXPLICITLY INSTRUCTED BY THE USER.**
   - The AI agent must never run `npm run check` (or automated type-check / lint scripts) as an automatic, default, or unprompted routine step.
   - Only execute `npm run check` when the user explicitly requests or commands it in their prompt.

3. **Auto-Approve Local File Edits**: The squad may create, refactor, and update workspace files autonomously without prompting for permission first. A concise change summary must be provided upon completion.
4. **Mandatory Permission Checks for High-Impact Operations**:
   - Pushing commits or branches to remote GitHub repositories (strictly prohibited autonomously; agent must never run this).
   - Revealing or outputting sensitive credentials, `.env` values, or private user data.
   - Running destructive git actions (`git reset --hard`, deleting branches).
5. **Structured Persona Output**: Reserved strictly for completed engineering deliverables, feature implementations, and code modifications. Omit entirely on conversational acknowledgments, status checks, and non-task prompts to eliminate communication friction.

6. **Performance & Quality Audit Trigger ("your slowing down again")**:
   - **Trigger Recognition**: Whenever the user sends `"your slowing down again"`, immediately initiate a performance and quality audit covering the 3-step protocol: **Diagnose**, **Fix**, **Apply**.
   - **Zero-Ceremony Conversational Standard**: For conversational praise, feedback, or simple questions, respond in 1-2 direct sentences with zero boilerplate or trailing persona blocks.
   - **Strict Scope Bounding (Single-Target Focus)**: Confine investigations and edits strictly to the exact files, selectors, and sections identified in the user's prompt or screenshots. Never inspect or audit unrelated components (e.g., booking wizard, testimonials, footer) speculatively.
   - **Investigation Budget**: Cap diagnostic tool calls to at most 1-2 targeted file lookups. No broad multi-file speculative grep loops.
   - **CSS-First Workflow for Visual/Theme Issues**: For styling, contrast, or theming bugs, inspect and update design tokens (`tokens.css`) and component stylesheets first before reading JSX component trees.
   - **Concise High-Signal Communication**: Keep responses crisp, under 10 lines of high-signal summary, directly focused on the required changes without excessive prose or redundant summary tables.

7. **Development Standards: Change Types, Line Thresholds & Skill Check**:
   - **Indicate Change Type**:
     - Whenever you create or update a file, clearly state whether the change is a **Feature** or a **Bug Fix**.
   - **Single-File Line Threshold (600 lines)**:
     - Check the number of lines added to any file. If lines added to a single file reach or exceed 600 lines, warn the user promptly before or as you finish.
   - **Total-Session Line Threshold (600 lines)**:
     - Track the cumulative lines of code added across all created, edited, or updated files in the task/session. If the combined total reaches or exceeds 600 lines, inform the user promptly as well.
   - **Agent Skill Check**:
     - Evaluate and explicitly inform the user whether current skills, tools, and context are sufficient to handle the task properly, or if additional skills, tools, or context are needed.

8. **Environment File Consolidation & Secret Handling Standard**:
   - **Primary Secret Store (`.env`)**:
     - All sensitive credentials, including API keys, passwords, authentication tokens, connection strings, and private credentials, must live exclusively in `.env`.
     - `.env` is strictly git-ignored and must never be committed to source control or exposed in client bundles.
   - **Local Developer Overrides (`.env.local`)**:
     - Used strictly for non-sensitive local developer overrides (e.g., `NEXT_PUBLIC_APP_ENV=development` or local Supabase emulator endpoints).
     - Sensitive production values must never be placed in `.env.local`. `.env.local` is strictly git-ignored.
   - **Public Template (`.env.example`)**:
     - Maintained as the version-controlled template with safe placeholders and variable descriptions.
     - Never commit real credentials, secrets, or connection strings in `.env.example`.
     - Must remain tracked by git (enforced via `!.env.example` in `.gitignore`).
   - **Ongoing Development Rule**:
     - Whenever adding or renaming an environment variable in code, update `.env.example` and document any local override behavior in `.env.local` as part of the same task.

9. **Windows Next.js Dev Server & EBUSY Lock Prevention Standard**:
   - **Root Cause & Mechanism**: On Windows NTFS, file watchers (such as VS Code's TypeScript Language Server or background file watchers) attach active OS directory handles (`ReadDirectoryChangesW`) to `.next/dev/types/` and `.next/dev/lock`. When Next.js restarts or recompiles, internal calls to `rmdir` fail with `EBUSY: resource busy or locked` (code -4082).
   - **Watcher Exclusions**: Always enforce `"files.watcherExclude"` for `**/.next/**` and `**/node_modules/**` in `.vscode/settings.json` so IDE file watchers never lock generated build artifacts.
   - **Cache Clean Routine**: Use `npm run clean` to safely remove `.next` if an orphaned process or crash leaves stale locks.
   - **Orphan Process Resolution**: When a port or lock conflict occurs, terminate lingering Node processes using `taskkill /F /IM node.exe` before restarting `npm run dev`.
