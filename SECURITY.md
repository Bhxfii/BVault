# Security Policy

## Reporting a vulnerability

Please do not publish credentials, tokens, private user data, or exploitable details in a public issue.

If GitHub's private vulnerability reporting is enabled for this repository, use it to submit a report. Otherwise, contact the repository maintainer privately through the contact method listed on the GitHub profile. Include a clear description, affected area, reproduction steps, and potential impact. Avoid sending real user data.

## Scope

Security-sensitive areas include authentication and magic-link handling, Supabase Row Level Security policies, client-side data handling, environment variables, dependency updates, and deployment configuration.

## Automated checks

- GitHub Actions CI runs dependency installation, TypeScript checks, and a production build.
- CodeQL scans JavaScript/TypeScript source on pushes, pull requests, and a weekly schedule.
- Dependabot proposes weekly dependency and GitHub Actions updates.

These checks reduce risk but do not replace review, browser testing, or live Supabase validation.

## Repository settings that must be enabled

The repository's default branch currently has no branch protection or ruleset. Enable the following in GitHub repository settings:

1. Protect `main`: require changes through pull requests; block force pushes and branch deletion.
2. Require the `Typecheck and build` and CodeQL analysis checks to pass before merging. Select the exact check names after their first successful runs.
3. Enable the dependency graph, Dependabot alerts, and Dependabot security updates. Re-enable the Dependency Review Action after the dependency graph is enabled and accessible to GitHub Actions.
4. Enable secret scanning and push protection where available.
5. Enable private vulnerability reporting if available.

The GitHub connection used for this maintenance can inspect repository settings but cannot write branch-protection or security-analysis settings. Those controls therefore remain an explicit setup item.

## Secret handling

- Never commit `.env`, `.env.local`, service-role keys, access tokens, or private credentials.
- Use `.env.example` only for variable names and safe placeholders.
- The Supabase browser client must use only the public publishable/anon key; never expose a service-role key in client-side code.
- If a secret is exposed, revoke or rotate it immediately; deleting it from the latest commit is not sufficient.
