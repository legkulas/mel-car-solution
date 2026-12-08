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
  1. **Zero-Regression Gate**: Reject any commit that causes warnings or errors in `npm run lint` or `npm run build`.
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
All interactive components, animated surfaces, and scroll motions must adhere to a unified motion design system. Ad-hoc per-element timings (e.g. uncoordinated `duration-150` or `duration-300`) are strictly prohibited.

1. **Shared Motion Token Matrix**:
   | Token / Class | Duration | Timing Easing Curve | Animated CSS Properties | Applicable Component Types |
   | :--- | :--- | :--- | :--- | :--- |
   | `.transition-interactive` | `180ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `background-color`, `border-color`, `color`, `box-shadow`, `transform` | All buttons (primary, secondary, icon), navigation links, calendar date chips, time slot selector pills |
   | `.transition-surface` | `240ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `border-color`, `box-shadow`, `transform`, `background-color` | Service cards, feature pillar cards, testimonial cards, brand ticker badges |
   | `.transition-accordion` | `220ms` | `cubic-bezier(0.4, 0, 0.2, 1)` | `transform`, `opacity` | FAQ disclosure buttons, accordion chevrons, collapse wrappers |
   | `prefers-reduced-motion` | `0.01ms` | `linear` | All properties | Global accessibility reset for users requesting reduced motion in their OS |

2. **Parallax Motion Standards**:
   - Parallax effects must remain subtle (`speedFactor <= 0.35`) and strictly GPU-composited (`transform: translate3d(...)` with `will-change: transform`).
   - Parallax media containers must enforce `overflow-hidden` with scale compensation (e.g. `scale-110` / `scale-115`) to prevent unpainted boundary gaps during vertical scroll.
   - Parallax movement must be immediately disabled when `prefers-reduced-motion: reduce` evaluates to true.

3. **Navigation Scroll & Header Offset**:
   - `scroll-behavior: smooth` must be declared on `html`.
   - `scroll-padding-top` (set to `5.5rem` / `88px`) must be declared on `html` to account for the sticky header (`h-18` / `h-20`).
   - Every target section anchor (`#services`, `#booking-wizard`, `#about`, `#reviews`, `#faq`, `#contact`) must declare `scroll-mt-24` (96px) to guarantee clean, unclipped heading presentation.

---

### 2.6 Modular Semantic CSS & Tailwind CSS v4 `@apply` Conventions (Jasmin & Jeanelle)
To maintain clean, readable JSX templates and reusable, semantic styling across the application, all UI components must avoid unwieldy inline Tailwind utility strings in favor of semantic class names (`.motix-*`) backed by modular partial stylesheets:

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
│ • Execute: npm run lint                                    │
│ • Execute: npm run build                                   │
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
    • W3C/ARIA -> Jasmin             • Git commit staged
    • Concurrency/DB -> JV           • Summary generated
    • Spec/Boundary -> Jennifer      • Contributors listed
```

### Definition of Done (DoD) Checklist
Before any feature or fix is declared complete:
- [ ] **Jennifer**: All Server and Client component boundaries comply with RSC rules.
- [ ] **Jasmin**: Semantic HTML validated; inputs have associated labels; zero hydration errors.
- [ ] **JV**: Concurrency locks tested; RLS policies configured; foreign keys use UUIDs.
- [ ] **Jeanelle**: `npm run lint` exits `0`; `npm run build` exits `0`; git working tree clean.

---

## 4. Policy for Autonomous Execution & Permissions

1. **Auto-Approve Local File Edits**: The squad may create, refactor, and update workspace files autonomously without prompting for permission first. A concise change summary must be provided upon completion.
2. **Mandatory Permission Checks for High-Impact Operations**:
   - Pushing commits or branches to remote GitHub repositories.
   - Revealing or outputting sensitive credentials, `.env` values, or private user data.
   - Running destructive git actions (`git reset --hard`, deleting branches).
3. **Structured Persona Output**: Every completed phase or task concludes with the **Contributors / Personas Involved** summary.
