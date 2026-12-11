# VisitJourney

A mobile-first outlet-visit application. The Next.js app is currently nested in `outlet-visit-app/`.

## What is in the project

- Sign-in with Supabase Auth
- A daily outlet list based on the logged-in user's route and day
- Search, status filters and a summary of visit progress
- Visit status updates, including geolocation
- Add-outlet flow with route assignment, location and optional photo
- A local cached outlet list for viewing when a network request fails
- Supabase schema in `outlet-visit-app/supabase/schema.sql`

## Current progress

The outlet list, visit tracking, authentication and outlet registration flows are represented in the source. Shared data requires a configured Supabase project and the schema to be applied. The repository root is a wrapper around the nested app.

## Run locally

```sh
cd outlet-visit-app
npm install
npm run dev
```

Set the Supabase URL and publishable/anon key in the environment variables read by `outlet-visit-app/lib/supabase.ts`, then apply the schema before testing authenticated data flows.
