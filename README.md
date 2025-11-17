# Jobs & Bids

Swipe-friendly React marketplace where homeowners can post jobs and top-rated crews can pitch back with rich bids (ratings, ETA, badges, etc.). The experience is powered by Vite + Supabase so you can either run on seeded demo data or hydrate both decks from your Supabase tables.

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in your Supabase anon key
npm run dev
```

The production bundle can be verified with `npm run build`.

## Supabase integration

The client lives in `src/lib/supabaseClient.js` and expects two environment variables:

```bash
VITE_SUPABASE_URL=https://bbycxtivialrqhcfrbmk.supabase.co
VITE_SUPABASE_ANON_KEY=your-public-anon-key
```

Create these tables (or views) so the UI can hydrate everything from Supabase:

- `job_requests` — columns like `title`, `requester`, `description`, `budget`, `timeframe`, `location`, plus JSON columns for `tags`, `highlights`, `bids`, and `stats`.
- `service_pros` — columns like `title`, `owner`, `description`, `rating`, `reviews`, `specialties` (JSON), `badges` (JSON), `boosts` (JSON), `availability`, `min_bid`, `last_win`, `travel`, `stats` (JSON), `recent_wins` (JSON).
- For richer pro profiles add optional columns: `profile_image` (text), `cover_image` (text), `abilities` (jsonb), `work_samples` (jsonb array of `{ title, description, scope, image }`), `workflow_tools` (jsonb), `productivity_upgrades` (jsonb array of `{ label, detail }`).
- `swipe_events` — columns such as `session_id` (text), `deck` (text), `action` (text), `card_id` (text), `card_title` (text), `card_requester` (text), `card_owner` (text), `card_rating` (numeric), `card_summary` (text), `metadata` (jsonb, default `{}`), `created_at` (timestamp, default `now()`). Row Level Security can allow inserts/selects for anon users so swipe logs sync in real time.

Any JSON/text column is parsed at runtime; if a record is missing data, the app gracefully falls back to the seeded deck. Once your `.env.local` is configured, the UI will show “Supabase live data active” when the sync succeeds.

Swipe actions (match/skip/save) keep working offline, but when Supabase creds are present the app will:

1. Fetch existing rows from `swipe_events` to seed the streak + history sidebar.
2. Persist every new swipe with context (deck, card title, etc.) so multiple devices share the same funnel data and analytics dashboards can read straight from Supabase.

## Business profiles & productivity HUD

- Service pros now include avatar + cover art, signature abilities, previous work galleries, and workflow automations so homeowners instantly understand their craft.
- Bid cards highlight pricing/risk signals (amount, ETA, badges) in a larger typographic system for quicker comparisons.
- The productivity grid surfaces auto-reminders, CRM syncs, supply tracking, and other QoL upgrades so crews can brag about the ops stack that keeps them winning.
- The sidebar now promotes the hosted Jobs & Bids Ops Suite (reminder engine, source concierge, instant invoicing, docs desk) so teams know the business tools baked into the platform.

## Pro accounts & login flow

- Supabase Auth (email + password) powers pro account creation and login directly from the sidebar.
- Enable email/password in your Supabase project, then create users via the embedded form; sign-ups store `business_name` inside the user’s metadata.
- Signed-in pros see their email + quick access to the Ops Suite, while signed-out visitors can toggle between “Create account” and “Log in”.
- After signing up, the app shows an onboarding modal asking whether to auto-load a sample profile or start from scratch; no dummy data is pushed to Supabase unless the pro explicitly chooses the sample option.

## Mobile & messaging updates

- Mobile users get a Tinder-style bottom nav with tabs for `Swipe`, `Messages`, and `Ops`, plus a stacked-card look and action buttons.
- In-app messaging keeps lightweight sample conversations; you can select a thread, reply, and watch timestamps update (stateful only).
- Ops Suite now includes beta opt-in buttons so teams can “Join beta” for features like Source Concierge without leaving the dashboard.
