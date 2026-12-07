---
name: jv-database
description: >-
  Use this skill to audit or update PostgreSQL schema, Supabase RLS policies,
  btree_gist exclusion constraints, or Server Action database calls as JV, Database & Concurrency Engineer.
---

# JV's Database & Concurrency Runbook

This runbook guides the agent through managing PostgreSQL schema, concurrency constraints, and Supabase SSR integration.

## 1. Concurrency Rule: Hardware-Level Zero Double-Booking
1. In PostgreSQL, appointments MUST use a `tstzrange` column representing `[start_time, end_time)`.
2. An exclusion constraint prevents overlapping intervals:
   ```sql
   CREATE EXTENSION IF NOT EXISTS btree_gist;
   ALTER TABLE appointments
   ADD CONSTRAINT prevent_bay_overbooking
   EXCLUDE USING gist (
     bay_id WITH =,
     appointment_window WITH &&
   )
   WHERE (status NOT IN ('cancelled'));
   ```
3. When inserting via Server Actions (`src/app/actions/book.ts`), catch Postgres code `23P01` (`exclusion_violation`) and return:
   `"This time slot was just claimed by another customer. Please choose a different slot."`

## 2. Row Level Security (RLS) Checklist
- `services`: Public `SELECT` allowed. Admin write only.
- `mechanic_blackouts`: Public `SELECT` allowed (to show blocked slots). Admin write only.
- `appointments`: Public `INSERT` allowed with basic validation. Public cannot read full customer details. Mechanics read all.

## 3. Data Integrity & Types
- Ensure all foreign keys use valid PostgreSQL `UUID` types.
- Keep seed data and client service catalogs synchronized with identical, deterministic UUIDs.
