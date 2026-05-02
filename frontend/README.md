# Shepherd Survey

> "No one should walk through the dark alone."

A warm, candle-lit survey for church leaders, small group leaders, and Bible study leaders — feeding into a private dashboard so the Shepherd team can see what to build first.

Built with **Next.js 14**, **Tailwind CSS**, **Supabase (Postgres)**, and **Recharts**. Deploys cleanly on **Vercel**.

---

## What's in here

- `app/page.tsx` — The public survey form at `/` (all 20 questions, 6 sections, progress bar, conditional Q20, validation, thank-you screen).
- `app/dashboard/page.tsx` — Password-protected analytics dashboard at `/dashboard` (4 metric cards, 10 Recharts bar charts, 4 open-text tables, CSV export, auto-refresh every 60s).
- `app/api/submit` — `POST` endpoint that sanitizes and inserts a single row into Supabase.
- `app/api/responses` — `GET` endpoint the dashboard polls for fresh data (password-gated).
- `app/api/export` — `GET` endpoint that streams a UTF-8 CSV of all responses (password-gated).
- `lib/survey.ts` — Single source of truth for every question, option, and column.
- `lib/supabase.ts` — Server-side Supabase client using the service role key.
- `supabase/schema.sql` — The `survey_responses` table + RLS policy you need to run once.

---

## 1. Install

```bash
cd frontend
npm install
```

## 2. Configure environment

Copy `.env.example` to `.env.local` and fill in:

```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...
DASHBOARD_PASSWORD=shepherd2026
```

The dashboard password defaults to `shepherd2026` (per spec). Override it with `DASHBOARD_PASSWORD` if you want.

## 3. Set up the database

In the Supabase SQL editor, paste and run [`supabase/schema.sql`](./supabase/schema.sql). It creates the `survey_responses` table, an index on `created_at`, and an RLS policy that lets anonymous users insert rows. Reads happen server-side using the service role key, so RLS stays on for `select`.

## 4. Run locally

```bash
npm run dev
```

- Survey form: <http://localhost:3000/>
- Dashboard: <http://localhost:3000/dashboard> (password = `shepherd2026`)

## 5. Deploy to Vercel

1. Push this repo to GitHub.
2. Import the project in Vercel and point the root directory at `frontend/`.
3. Add the four environment variables (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `DASHBOARD_PASSWORD`).
4. Deploy. `vercel.json` already pins the framework and region.

---

## Design system

The whole app uses a single warm, dark, pastoral palette pulled directly from the Shepherd brand. Colors are exposed both as CSS variables (in `app/globals.css`) and as Tailwind tokens (in `tailwind.config.ts`):

| Token              | Hex       | Tailwind class                  |
| ------------------ | --------- | ------------------------------- |
| `--bg-primary`     | `#1C1008` | `bg-bg-primary`                 |
| `--bg-secondary`   | `#2A1A0E` | `bg-bg-secondary`               |
| `--bg-card`        | `#231409` | `bg-bg-card`                    |
| `--gold-primary`   | `#C4A050` | `text-gold-primary` / `bg-gold-primary` |
| `--gold-light`     | `#DCB969` | `text-gold-light`               |
| `--gold-dim`       | `#8C6832` | `text-gold-dim`                 |
| `--text-primary`   | `#E8D5A3` | `text-ink-primary`              |
| `--text-secondary` | `#A08050` | `text-ink-secondary`            |
| `--text-muted`     | `#6B4E2A` | `text-ink-muted`                |
| `--border`         | `#3D2410` | `border-line`                   |

Headings use **Playfair Display**, body uses **Inter** — both pulled in via `next/font/google` with the standard CSS-variable pattern.

---

## Adding or editing a question

Almost all of the survey lives in `lib/survey.ts`:

- Add the option to its constant array (e.g. `ROLES`, `COMMUNITY_SIZES`).
- If it's a brand-new field, also add it to `SurveyAnswers`, `EMPTY_ANSWERS`, and `SURVEY_COLUMNS`.
- Update `supabase/schema.sql` and run an `ALTER TABLE` in Supabase.
- Render it in `components/SurveyForm.tsx` and (if relevant) chart it in `components/dashboard/Dashboard.tsx`.

That's it. The CSV export, dashboard, and API validators all read from `SURVEY_COLUMNS` automatically.

---

## Conventions / gotchas

- API routes use `runtime = "nodejs"` and `dynamic = "force-dynamic"` — they read fresh from Supabase on every request.
- The dashboard stores the unlocked password in `sessionStorage` only — closing the tab requires re-entry.
- The CSV export prefixes a UTF-8 BOM so Excel opens it correctly without mangling em-dashes.
- The progress bar at the top of the form tracks which section is in view via an `IntersectionObserver`, so the user can scroll freely without losing context.
