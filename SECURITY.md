# Security Policy

## Reporting a vulnerability

Please do not publish credentials, tokens, private user data, or exploitable details in a public issue.

For a suspected security vulnerability, contact the repository maintainer privately through the contact method listed on the GitHub profile. Include a clear description, affected area, reproduction steps, and potential impact. Avoid sending real user data.

## Scope

Security-sensitive areas include authentication and magic-link handling, Supabase Row Level Security policies, client-side data handling, environment variables, and deployment configuration.

## Secret handling

- Never commit `.env`, `.env.local`, service-role keys, access tokens, or private credentials.
- Use `.env.example` only for variable names and safe placeholders.
- If a secret is exposed, revoke or rotate it immediately; deleting it from the latest commit is not sufficient.
