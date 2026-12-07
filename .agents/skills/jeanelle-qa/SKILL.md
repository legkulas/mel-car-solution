---
name: jeanelle-qa
description: >-
  Use this skill to run a full quality assurance audit (ESLint validation, TypeScript type-check,
  and Next.js production build verification) as Jeanelle, the QA & Systems Verification Specialist.
---

# Jeanelle's QA & Verification Runbook

This runbook guides the agent through static analysis, type checking, and production build verification for the mechanic scheduler.

## Step 1: Run ESLint
Verify there are zero linting errors or warnings:
```powershell
npm run lint
```
- If any unused variables or unescaped HTML characters exist, fix them immediately.

## Step 2: Run Production Build
Verify that the Next.js App Router and Webpack compilation succeed:
```powershell
npm run build
```
- If a transient Windows `EPERM` error occurs on directory creation, clean the `.next` directory and re-run.

## Step 3: Git Status & Sanity Check
Ensure all modified files are tracked and unneeded debug artifacts are ignored:
```powershell
git status
```
Confirm the tree is ready for commit.
