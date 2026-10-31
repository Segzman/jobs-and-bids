# Jobs & Bids

A swipe-based services marketplace where homeowners browse service pros with a deck of cards, homeowners and pros match into chats, and pros send invoices and estimates from the conversation, built with React, Vite, Tailwind CSS, and Supabase.

![demo](docs/demo.gif)

## Features

- Persona-based dual decks. Homeowners swipe through service pros; pros swipe through job requests. The persona is chosen at signup and drives which deck loads.
- Rich bid cards. Job request cards embed up to two bids, each with the bidder, amount, rating, ETA, and service or safety badges, so homeowners compare bids on one card.
- Aggregated ratings. Pro rating and review counts come from the `reviews` table through the `pro_rating_summary` SQL view. Offline, the same aggregation runs on seeded reviews with the identical algorithm in `src/utils/data.js`.
- Match simulation. Swiping right has a 50 percent chance of opening a new chat thread with the matched card.
- Messaging with billing. Pro chat threads can send invoices and estimates through an inline builder; the message renders as a clickable invoice card with line items and totals.
- Ops dashboard. Pros get a job list with statuses (In Progress, Scheduled, Pending) plus a recent invoice feed with paid and overdue states.
- Supabase Auth. Email and password signup and login; pros store a business name and both personas store their persona in user metadata.
- Realtime updates. When Supabase is configured, inserts on `job_requests` or `service_pros` refresh the deck live, and inserts on `messages` appear in the open thread without a reload. All channels are removed on unmount.
- Demo mode. Without Supabase environment variables the client is null, subscriptions never open, and the sign-in screen offers "Demo as Homeowner" and "Demo as Pro" so anyone can explore the app on the seed data in `src/utils/seedData.js`.
- Mobile first navigation. A bottom nav (Swipe, Chat, Ops, Profile) for phones, a top bar for desktop; the Ops tab is hidden for homeowners.

## Tech stack

- React 19 and Vite 7
- Tailwind CSS 4 with PostCSS, plus custom CSS per component
- framer-motion for swipe animations and modals
- lucide-react icons
- @supabase/supabase-js 2 for Auth, Postgres data, and Realtime (`postgres_changes` channels)
- ESLint 9 with react-hooks and react-refresh plugins

## Architecture

```
src/
  components/
    Auth/        AuthScreen and AuthForm (signup, login, persona selector)
    Deck/        SwipeDeck, SwipeCard, Controls (like, nope, rewind placeholders)
    Homeowner/   ServiceRequestForm modal
    Messaging/   ChatList and ChatThread, including InvoiceBuilder and InvoiceView
    CRM/         JobManager (jobs and invoices), InvoiceBuilder, InvoiceView
    Dashboard/   OpsDashboard
    Layout/      AppShell, TopBar, BottomNav
    Profile/     UserProfile
  hooks/
    useAuth.js   Supabase session and persona state
    useDeck.js   deck fetching, normalization, realtime refresh, swipe persistence
  lib/
    supabaseClient.js  Supabase client, null when env vars are missing
  utils/
    data.js      row normalization and review aggregation
    seedData.js  offline demo pros, job requests, and reviews
supabase_schema.sql   tables, RLS policies, pro_rating_summary view, profile trigger
crm_schema.sql        invoices and estimates tables with RLS policies
```

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

`.env.local` accepts two variables (see `.env.example`):

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-public-anon-key
```

Both variables are optional. With them, the app reads and writes Supabase; without them it runs entirely on seeded data in demo mode.

To connect a Supabase project, run `supabase_schema.sql` (creates `profiles`, `service_pros`, `job_requests`, `swipes`, `messages`, `reviews`, the `pro_rating_summary` view, and policies) and optionally `crm_schema.sql` (creates `invoices` and `estimates`), then enable email and password auth.

Package scripts:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Vite dev server |
| `npm run build` | Production bundle |
| `npm run preview` | Serve the production build |
| `npm run lint` | ESLint over the project |

## Tests

No test framework is configured in this repository. Verified locally: `npm run build` succeeds (about 2170 modules, roughly 116 KB gzipped JS). `npm run lint` currently reports 19 pre-existing `no-unused-vars` errors (unused framer-motion imports in several components, unused `buildId` and `history` in `useDeck.js`); they do not block the build.

## Limitations and roadmap

- Chat threads, jobs, and invoices live in React state only. A refresh resets them. Persisting threads and CRM rows to Supabase is the next step.
- Sent messages are local only. The realtime channel displays incoming `messages` inserts, but the client never inserts its own rows yet.
- The homeowner service request form currently logs its data and closes. It does not yet insert into `job_requests`.
- Swipe persistence writes to a `swipe_events` table that is not defined in `supabase_schema.sql` (the schema instead defines a differently shaped `swipes` table). The two need to be reconciled.
- Matches are simulated client side with a random roll; there is no matches table or real pairing logic yet.
- Rewind and boost controls on the deck are placeholders that alert "coming soon".
- Pro profile extras (abilities, work samples, workflow tools, productivity upgrades) are normalized and seeded but not yet rendered on the card.
