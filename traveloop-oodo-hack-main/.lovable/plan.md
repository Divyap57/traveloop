# Traveloop — Personalized Travel Planning UI

A premium, modern travel planner with a clean ocean/sunset aesthetic, smooth Framer Motion animations, and a responsive sidebar + topbar shell. Built as a frontend-only UI with mock data (no backend yet — we can wire Lovable Cloud for auth, trips, and journal later).

## Design direction

- Aesthetic: airy, premium, travel-magazine feel — think Airbnb meets Linear.
- Palette (oklch tokens in `src/styles.css`): deep ocean blue primary, sky/teal accent, warm sunset coral as secondary accent, soft sand neutrals, full dark-mode support.
- Typography: display serif for hero/headlines (e.g. Fraunces), clean sans for body (Inter).
- Surfaces: soft glassmorphism cards, generous radius, layered shadows, gradient hero backdrops.
- Motion: page fade/slide-in, card hover lift, staggered list reveals via Framer Motion.

## App shell

- Sidebar (collapsible, icon-mini state) with: Dashboard, My Trips, Create Trip, Itinerary Builder, Explore Cities, Activities, Budget, Packing List, Journal, Profile, Settings.
- Topbar: global search, dark-mode toggle, notifications popover, user avatar menu.
- Routes via TanStack Start file-based routing under `src/routes/_app/*`, each with its own `head()` metadata.
- Auth routes (`/login`, `/signup`) outside the app shell with split-screen hero layout.

## Screens (phase 1 — ship in this turn)

Authenticated app shell + the highest-value screens, all with mock data:

1. Login / Signup — split-screen, glass card, social login button, validation states.
2. Dashboard — welcome, stat cards, quick actions, recent trips, recommended destinations, mini budget chart.
3. My Trips — search, filter, grid/list toggle, trip cards with actions.
4. Create Trip — form with date pickers, cover upload dropzone, travel-type select, budget slider.
5. Itinerary Builder — drag-and-drop stops, timeline visualization, per-stop details.
6. Itinerary View — calendar / timeline / list mode tabs, day-wise plan, export buttons.
7. Explore Cities — search + filters, trending row, city cards with "Add to Trip".
8. Activities — category chips, filters, activity cards.
9. Budget — totals, pie + bar + line charts (Recharts), category breakdown, alerts.
10. Packing List — categorized checklist, add/remove, progress bar, templates.
11. Journal — day-grouped rich notes, memory cards with images.
12. Profile / Settings — editable profile, preferences, danger zone.
13. Public Shared Itinerary — read-only travel-story layout with copy/share.

Admin analytics screen is marked optional in the spec — skipping for v1, easy to add later.

## Tech notes (technical section)

- Stack already in place: TanStack Start + React 19 + Tailwind v4 + shadcn. Add: `framer-motion`, `recharts`, `@dnd-kit/core` + `@dnd-kit/sortable` for itinerary drag-and-drop, `react-day-picker` (already via shadcn calendar), `date-fns`.
- Design tokens: extend `src/styles.css` with ocean/sunset palette, gradient tokens (`--gradient-hero`, `--gradient-sunset`), shadow tokens, and a serif display font via Google Fonts in `__root.tsx` head links.
- Layout: `src/routes/_app.tsx` as a layout route rendering Sidebar + Topbar + `<Outlet />`. Auth routes stay at the root.
- Mock data: `src/data/mock.ts` with trips, cities, activities, packing items, journal entries — used across screens so it feels cohesive.
- Images: use a small set of generated hero/destination images in `src/assets/` plus Unsplash-style URLs for variety.
- Dark mode: class-based toggle on `<html>`, persisted in localStorage.
- All colors via semantic tokens — no raw `text-white`/`bg-blue-500` in components.

## Out of scope for this first turn

- Real auth + persistence (mock only — wire Lovable Cloud after UI is approved).
- Admin analytics dashboard (optional in spec).
- PDF export, real social share — buttons present but stubbed with toasts.

After you approve, I'll ship the full phase-1 build in one pass.
