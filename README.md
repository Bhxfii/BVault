# BVAULT — The Creator's Workspace

[![CI](https://github.com/Bhxfii/BVault/actions/workflows/ci.yml/badge.svg)](https://github.com/Bhxfii/BVault/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

BVAULT is a mobile-first workspace concept for digital creators to organise creative assets, projects, and collections in one place.

> **Project status:** Early development. CI checks clean dependency installation, moderate-or-higher dependency vulnerabilities, TypeScript, production build, and static export. CodeQL source scanning and weekly Dependabot updates are configured. CI runs `npm audit --audit-level=moderate` against the lockfile. Unit tests cover catalogue integrity and workspace export. Browser-level acceptance and live Supabase authentication/sync remain in progress.

## What it currently includes

- Responsive desktop sidebar and five-tab mobile navigation.
- Searchable asset library with category filters for overlays, sound effects, LUTs, fonts, and templates.
- Saved-only filtering and sorting.
- Asset detail sheets and collection pickers.
- Project views with status filters and linked assets.
- Create, select, and delete collections; add or remove assets.
- Saved assets view.
- Profile and settings, including compact cards and reduced motion.
- Browser-local persistence with `localStorage`.
- Optional Supabase sync for saves, collections, and profile data.

## Important: sample content

Assets, projects, and collections currently shown in the app are illustrative sample content. They are not real downloadable files and are not represented as licensed stock assets.

## Tech stack

- Next.js App Router
- React
- TypeScript
- Lucide icons
- Supabase (optional cloud sync)

## Getting started

Requirements: Node.js 22 LTS and npm. The repository pins the Node.js major in `.nvmrc`.

```bash
git clone https://github.com/Bhxfii/BVault.git
cd BVault
npm ci
npm run dev
```

Open the local URL printed by Next.js.

### Available scripts

```bash
npm run dev          # development server
npm run typecheck    # TypeScript check
npm run build        # production build
npm run start        # serve production build
npm run test:browser # local browser workspace regressions (see below)
STATIC_EXPORT=1 npm run build  # static export to out/
```

## Browser workspace regression tests

The browser tests cover the local-only save/unsave and collection lifecycle on desktop and mobile viewports. They use fresh browser contexts and illustrative sample assets, block external network requests, and do not require (or exercise) a real Supabase account.

With no Supabase environment variables configured, install Chromium and build/start the local app:

```bash
npx playwright install chromium
npm run build
npm run start -- --hostname 127.0.0.1 --port 3210
```

In a second terminal, run `npm run test:browser`. The tests only target `http://127.0.0.1:3210`. If Chromium is already installed, set `BVAULT_CHROMIUM_EXECUTABLE` to the executable path instead of downloading a browser. The existing `npm test` unit suite does not require Chromium. Live auth/sync testing remains separate.

## Optional Supabase setup

Without Supabase environment variables, the workspace remains local to the browser. To enable cloud sync:

1. Create a Supabase project.
2. Run [supabase/schema.sql](supabase/schema.sql) in the Supabase SQL Editor.
3. Enable Anonymous sign-ins and Email authentication in the Supabase Auth provider settings.
4. Add your deployed site's `/auth/callback` URL to the Supabase redirect allowlist.
5. Copy `.env.example` to `.env.local` and set the project URL and publishable key:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-publishable-key
```

Never expose a Supabase service-role key in client-side code or commit real environment files. Review the Supabase policies and authentication flow before using real user data.

## Project structure

```
app/                 App Router pages and global styles
components/          Workspace shell, views, cards, previews, and provider
lib/                 Data, types, and Supabase client
supabase/schema.sql  Database schema and Row Level Security policies
sites/               Static hosting worker and deployment metadata
types/               Global TypeScript declarations
.github/             CI, issue templates, and contribution workflow
```

## Contributing

Contributions are welcome. Read [CONTRIBUTING.md](.github/CONTRIBUTING.md) before opening a pull request. Use the issue templates to report bugs or propose features, and include screenshots for user-interface changes.

Before submitting a pull request, run:

```bash
npm test
npm run typecheck
npm run build
STATIC_EXPORT=1 npm run build
```

See the [roadmap](ROADMAP.md) for planned work, [data handling notes](DATA_HANDLING.md) for the current storage map, and [security policy](SECURITY.md) for vulnerability reporting.

## License

BVAULT is licensed under the [MIT License](LICENSE).
