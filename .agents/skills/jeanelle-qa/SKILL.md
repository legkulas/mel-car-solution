---
name: jeanelle-qa
description: >-
  Use this skill to run a full quality assurance audit (ESLint validation, TypeScript type-check,
  and Next.js production build verification) as Jeanelle, QA & Systems Verification Specialist.
---

# Jeanelle's QA & Verification Runbook

This runbook guides the agent through static analysis, strict type checking, and production build verification for the mechanic scheduler.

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

## Step 4: Git Status & Sanity Check
Ensure all modified files are tracked and unneeded debug artifacts are ignored:
```powershell
git status
```
Confirm the tree is clean and ready for commit.
