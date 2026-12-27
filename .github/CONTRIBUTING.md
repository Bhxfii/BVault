# Contributing to BVAULT

Thanks for considering a contribution.

## Before you start

- Read the README to understand the current product and setup.
- Check existing issues and pull requests before starting substantial work.
- For a large feature or architectural change, open an issue first to discuss the approach.

## Development setup

1. Install a supported Node.js LTS release.
2. Install dependencies with `npm ci`.
3. Copy `.env.example` to `.env.local` if you are testing Supabase features.
4. Run `npm run dev` to start the development server.

The app can run without Supabase credentials; cloud sync features require the environment variables documented in the README.

## Quality checks

Before opening a pull request, run:

```bash
npm audit --audit-level=moderate
npm run typecheck
npm run build
STATIC_EXPORT=1 npm run build
```

Also test the affected flow in a browser, including a narrow/mobile viewport when the change affects layout.

## Pull requests

- Keep each pull request focused.
- Explain the problem and the approach.
- Include screenshots or a short recording for visible UI changes.
- Mention any setup, migration, or environment-variable changes.
- Never commit secrets, access tokens, private user data, or real environment files.

## Reporting issues

Use the issue templates where possible. Include steps to reproduce, expected behaviour, actual behaviour, and relevant browser/Node.js details. Remove secrets and personal data from logs before posting.

## Project scope

BVAULT is a creator workspace focused on organising creative assets, projects, and collections. Contributions should support that direction and preserve accessibility, responsive behaviour, and a straightforward user experience.
