---
name: jv-database
description: >-
  Use this skill to audit or update PostgreSQL schema, Supabase RLS policies,
  btree_gist exclusion constraints, or Server Action database calls as JV, the Database & Backend Engineer.
---

# JV's Database & Concurrency Runbook

This runbook guides the agent through managing PostgreSQL schema, concurrency constraints, and Supabase SSR integration.

## Concurrency Rule: Zero Double-Booking
1. In PostgreSQL, appointments MUST use a `tstzrange` column representing `[start_time, end_time)`.
2. An exclusion constraint prevents overlapping intervals in the same bay:
   ```sql
   ALTER TABLE appointments
   ADD CONSTRAINT prevent_bay_overbooking
   EXCLUDE USING gist (
     bay_id WITH =,
     appointment_window WITH &&
   )
   WHERE (status NOT IN ('cancelled'));
   ```
3. When inserting via Server Actions (`src/app/actions/book.ts`), catch Postgres code `23P01` (exclusion_violation) and return:
   `"This time slot was just claimed by another customer. Please choose a different slot."`

## Row Level Security (RLS) Checklist
- `services`: Public `SELECT` allowed. Admin write only.
- `mechanic_blackouts`: Public `SELECT` allowed (to show blocked slots). Admin write only.
- `appointments`: Public `INSERT` allowed with basic validation. Public cannot read full customer details. Mechanics read all.
