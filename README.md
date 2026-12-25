# FitLog — Workout Library

FitLog is a dark, no-nonsense gym companion. Browse a library of twelve workouts, open any lift to see its specs and instructions, lock it into today's plan (max five lifts), save lifts for later, and watch the day's minutes and calories add up.

## Live API

All data comes from the FitLog API:

- All workouts: `https://api.abcz.workers.dev/api/fitlog`
- Single workout: `https://api.abcz.workers.dev/api/fitlog/:id`

## Technologies Used

- **Next.js (App Router)** — page routing, server components for data fetching
- **React** — UI components and client-side state
- **Tailwind CSS** — styling and responsive layout (mobile, tablet, desktop)
- **Lucide React** — icons
- **Context API + localStorage** — today's plan, saved workouts and done state survive a page reload

## Features

1. **Workout library** — Twelve lifts in a responsive grid with image, muscle-group tags, equipment, duration, calories and rating. Clicking a card opens the detail page.
2. **Workout detail page** — Large image, key specs (equipment, difficulty, sets, reps, duration, calories, rating) and numbered instructions for every lift.
3. **Today's plan (cap of 5)** — "Add to today's plan" locks a lift into the plan; the button disables itself at five lifts. A toast confirms every add.
4. **My Plan page** — Live metrics (exercises, minutes, calories), Today's Plan / Saved tabs, and cards with View Details, Mark as Done and remove actions, each with toast feedback.
5. **Saved for later** — Save any lift for later from the detail page and manage it from the Saved tab.
6. **Search & sort** — Search workouts by name or muscle-group tag, and sort by duration, calories or rating in both the library and My Plan.
7. **Live navbar badges** — Plan and Saved counters in the navbar update instantly as items are added or removed, and link to My Plan.
8. **Persistence** — Plan, saved items and done marks are stored in localStorage, so everything survives a reload.
9. **Loading, empty & 404 states** — Skeleton loading cards on the home page, a "Loading workouts…" state on My Plan, a friendly empty state, and a custom 404 page for unknown routes.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for Production

```bash
npm run build
npm run start
```

## Pages

| Route | Description |
| --- | --- |
| `/` | Hero + workout library |
| `/workLibrary/[exerciseId]` | Workout detail page |
| `/my-plan` | Today's plan / saved workouts with metrics |
