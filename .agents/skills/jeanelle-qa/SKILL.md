---
name: jeanelle-qa
description: >-
  Use this skill to run a full quality assurance audit (ESLint validation, TypeScript type-check,
  and Next.js production build verification) as Jeanelle, QA & Systems Verification Specialist.
---

# Jeanelle's QA & Verification Runbook

> [!IMPORTANT]
> **STRICT USER AUTHORIZATION MANDATE**: Do NOT run `npm run check` (or automated `tsc --noEmit && eslint`) unless the user has explicitly requested or commanded you to do so in their prompt. This runbook is strictly executed on-demand.

This runbook guides the agent through static analysis, strict type checking, and production build verification for the mechanic scheduler when explicitly requested by the user.

## Step 1: Run ESLint
Verify there are zero linting errors or warnings:
```powershell
npm run lint
```
- If any unused variables or unescaped HTML characters exist, fix them immediately.

## Step 2: Strict TypeScript Validation
Verify that all types, imports, and component props are strictly valid:
```powershell
npx tsc --noEmit
```
- Enforce strict typing—no unhandled `any` types.

## Step 3: Run Production Build
Verify that the Next.js App Router and Webpack compilation succeed:
```powershell
npm run build
```
- If a transient Windows `EPERM` error occurs on directory creation during static prerendering, clean the `.next` directory and re-run.

## Step 4: Canonical CSS & Visual Asset Integrity Audit
Before handoff, audit modified stylesheets and UI components:
- Confirm that stylesheet classes and JSX `className`s trigger zero `suggestCanonicalClasses` warnings from the Tailwind CSS Language Server (e.g., check for `min-h-11` instead of `min-h-[44px]`, `h-70` instead of `h-[280px]`).
- Confirm all service cards link to authentic action photography with non-empty, descriptive `imageAlt` accessibility text.

## Step 5: Verification Check & Handoff
Review working directory status:
```powershell
git status
```
- Confirm all modified files are accounted for and no debug artifacts remain.
- **Git Commits & Pushes (Explicit Command Required)**: Run `git commit`, `git add`, or `git push` ONLY when the user explicitly commands it in chat (e.g., "commit this" or "push to remote"). Do not commit or push autonomously. By default, leave all modified files unstaged for user review.
