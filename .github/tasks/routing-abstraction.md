# Routing Abstraction — App Route Controller

## Goal

Replace page-level redirect `if` checks with a single route controller that uses
session state and route rules to send users to the right screen for each feature.

## Scope

- Centralize auth and landing redirects in one route rule table
- Keep login/signup/map screens focused on UI only
- Support current features: landing, auth, and protected core tabs
- Make it easy to add future feature routes without duplicating redirect logic

## Acceptance criteria

- Unauthenticated users are routed to `/login` from protected routes
- Authenticated users visiting `/login`, `/signup`, `/`, or `/home` are routed to `/map`
- The root layout uses the route controller instead of inline redirect conditions
- The map screen no longer performs its own auth redirect check
