# BVAULT Roadmap

This roadmap describes intended work, not completed features. Priorities may change as the project is tested and community feedback arrives.

## Current milestone — Foundation

- [x] Migrate the application into the public `Bhxfii/BVault` repository.
- [x] Add contribution guidance, issue templates, pull request template, and CI workflow.
- [x] Publish the MIT license.
- [x] Run and pass the clean CI install, TypeScript check, and production build.
- [x] Verify clean dependency installation and production build from GitHub Actions.
- [x] Complete the initial source review of Supabase Row Level Security and account data flows. Live Auth verification remains open.

## Next — Reliability

- [ ] Add focused tests for workspace state and core interactions.
- [ ] Verify responsive layouts on common mobile and desktop sizes.
- [ ] Improve empty, loading, and error states.
- [x] Document the current storage and sync behaviour in [DATA_HANDLING.md](DATA_HANDLING.md).
- [ ] Add accessibility checks for keyboard navigation, labels, and reduced motion.

## Before public launch — Privacy and data lifecycle\n\n- [ ] Publish a user-facing privacy notice based on the deployed Supabase configuration.\n- [ ] Implement workspace export and account deletion/remote-data erasure.\n- [ ] Decide retention, backup/restore, support contact, and data-request handling.\n\n## Later — Creator workflow

- [ ] Evaluate real asset import and metadata workflows.
- [ ] Improve project-to-asset organisation.
- [ ] Explore portable workspace export and import.
- [ ] Gather feedback from creators before expanding the feature set.

## Principles

- Keep the core workflow fast and understandable.
- Make local-only use possible where practical.
- Treat user data and credentials carefully.
- Do not represent illustrative sample assets as licensed or downloadable content.
- Prefer validated improvements over feature count.

Have an idea? Open a feature request using the repository's issue template.
