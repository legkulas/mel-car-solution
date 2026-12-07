---
name: jennifer-architecture
description: >-
  Use this skill to design, review, or refactor system boundaries, Next.js 16 App Router architecture,
  Server and Client component boundaries, Server Action contracts, and caching/revalidation as Jennifer, Lead Solutions Architect.
---

# Jennifer's Architecture & App Router Runbook

This runbook guides the agent through architecting features, enforcing Next.js 16 App Router conventions, defining strict TypeScript boundaries, and maintaining zero-cost constraints.

## 1. App Router Boundaries
- **Default to RSC**: Layouts, pages, and data-fetching components must remain React Server Components.
- **Leaf-Node Client Components**: Mark components with `'use client'` strictly at the interactive leaves (e.g., date pickers, wizard state controllers, modal toggles).
- **No Sensitive Leaks**: Never pass private environment variables or administrative Supabase clients down to Client Components.

## 2. Server Action Contract Pattern
All mutations and booking submissions must return a strongly typed discriminated union:

```typescript
export type ServerActionResult<T> =
  | { isSuccess: true; data: T }
  | { isSuccess: false; userFacingErrorMessage: string };
```

- Always validate inputs upfront.
- Handle expected business errors gracefully without throwing unhandled exceptions to the client.

## 3. Zero-Cost & Free-Tier Guardrails
- Rely strictly on Supabase Free Tier and Vercel Hobby limits.
- Avoid introducing paid third-party dependencies or proprietary APIs unless explicitly requested.
