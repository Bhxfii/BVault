# Data handling — current implementation

This document describes what the current BVAULT code stores. It is an engineering summary, not a legal privacy policy or a promise about the configuration of any deployed Supabase project.

## What BVAULT currently stores

The workspace state consists of:
- Saved asset identifiers.
- Collections and their asset identifiers.
- Profile preferences such as display name and role.
- UI preferences such as compact cards and reduced motion.

The current sample asset catalogue is bundled with the application. The current workspace does not upload or store creator media files, video projects, or source assets.

## Where the workspace state is stored

### Browser-only mode

When Supabase is not configured, the app stores the workspace JSON in browser `localStorage` under `bvault.workspace.v1`. This data is associated with that browser profile and site origin. It is not a server backup and BVAULT does not encrypt this localStorage value itself.

### Optional Supabase mode

When Supabase is configured, the client uses a public publishable/anon key and the `workspace_state` table. The row contains:
- `user_id`
- `saved_ids`
- `collections`
- `preferences`
- `updated_at`

The SQL schema enables Row Level Security and restricts authenticated row access to the matching `auth.uid()`. Supabase Auth is used for anonymous sessions and email sign-in links. The deployed project's provider settings, redirect allowlist, retention, backups, and region are deployment choices and have not been verified by this repository review.

## Current data controls and limitations

- The Settings screen can sign out and reset the workspace to sample data.
- Sign-out ends the current session; it does not delete the Supabase account or cloud row.
- Reset replaces the workspace state; it is not an account deletion or a guaranteed erasure of all copies.
- The Settings screen supports downloading saved IDs, collections, and preferences as a versioned JSON workspace export. Authentication credentials are not included.
- The app still has no account deletion or remote-data erasure flow; sign-out and local reset are not substitutes.
- Browser-only state can be lost when browser data is cleared or the user changes browser/device.
- There is no end-to-end encrypted media vault or encrypted file-storage layer in the current application.

Do not treat BVAULT as secure storage for confidential source files or as a backup system.

## Before public launch

Define and document:
1. A user-facing privacy notice that matches the deployed data flows.
2. Retention and deletion behaviour for browser data, Supabase Auth users, and workspace rows.
3. Account deletion and remote-data erasure, including confirmation and failure handling. Workspace JSON export is now implemented.
4. Supabase deployment region, backup/restore policy, and relevant subprocessors.
5. A support contact and a process for privacy/data requests.

Do not publish a complete privacy policy until these operational choices and the actual deployed configuration are confirmed.
