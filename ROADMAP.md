# BVAULT Roadmap

This roadmap describes intended work, not completed features. Priorities may change as the project is tested and community feedback arrives.

## Foundation

- [x] Migrate the application into the public `Bhxfii/BVault` repository.
- [x] Add contribution guidance, issue templates, pull request template, CI, and source scanning.
- [x] Publish the MIT license.
- [x] Verify clean dependency installation, tests, TypeScript, production build, and static export in GitHub Actions.
- [x] Review Supabase Row Level Security and account data flows at source level.
- [x] Document current browser and cloud data handling.
- [x] Add workspace JSON export.

## Reliability and quality

- [x] Add focused tests for asset catalogue integrity and workspace export.
- [ ] Add browser-level tests for save, collection, profile, reset, export, and account flows.
- [ ] Verify responsive layouts on common mobile and desktop sizes.
- [ ] Complete keyboard, screen-reader, and reduced-motion accessibility checks.
- [ ] Verify cloud sync recovery and multi-account switching against a live Supabase project.

## Before public launch

- [ ] Enable branch protection, required status checks, and secret scanning in GitHub settings.
- [ ] Enable the GitHub dependency graph and Dependabot security alerts.
- [ ] Configure and verify Supabase Auth providers, redirect allowlist, project region, backups, and retention.
- [ ] Implement account deletion and remote-data erasure using a trusted server-side process.
- [ ] Publish a user-facing privacy notice based on the deployed service configuration.
- [ ] Decide support contact, privacy request handling, and data retention procedures.

## Later — Creator workflow

- [ ] Evaluate real asset import and metadata workflows.
- [ ] Improve project-to-asset organisation.
- [ ] Add a documented workspace import flow with schema validation.
- [ ] Gather feedback from creators before expanding the feature set.

## Principles

- Keep the core workflow fast and understandable.
- Make local-only use possible where practical.
- Treat user data and credentials carefully.
- Do not represent illustrative sample assets as licensed or downloadable content.
- Prefer validated improvements over feature count.
