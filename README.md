# circular-letter

A member-only app in **miss-micros-bookclub** (with `hub`, `auth`, `wheel`, `bookfall`). Previously referred to as "letter"; the name is now `circular-letter`.

**Stack:** TanStack Start (React) · Drizzle · Neon Postgres · Vercel

## Status

Scaffold only. The home route requires a signed-in member and shows their name; there is no letter functionality yet.

## Auth

Authentication is delegated to `miss-micros-auth`. On each request the server forwards the shared session cookie to `${AUTH_URL}/api/auth/token`, then verifies the returned JWT with `jose` against `${AUTH_URL}/api/auth/jwks` (`src/server/auth.ts`). Unauthenticated users are redirected to `${HUB_URL}/login?next=…`.

## Run locally

```
cp .env.example .env
npm install
npm run dev        # http://localhost:3000
```

Use `circular-letter.localhost` so the shared cookie is sent. Requires `miss-micros-auth`. Scripts: `typecheck`, `build`.

## Decisions made

- **TanStack Start** chosen as the learning target for this app.
- **Name:** `circular-letter` replaces "letter".
- **Auth is external:** JWT + JWKS contract from the auth service; no accounts or secrets stored here.
- **Identity key is the Discord ID** (`discordId` claim).
- **One Neon database**, with this app's tables in its own `circular_letter` schema.
- **Drizzle + Neon serverless driver** for data access (`src/db/index.ts`).
- **Deploys separately on Vercel** (`vercel.json`, Nitro adapter), served on a subdomain of the shared domain.
- **Redirect to hub** for unauthenticated users via a route `beforeLoad` + server function.

## Decisions left to make

- **Product scope:** what a circular letter is, its data model, and its relationship to bookfall data (the earlier plan was for it to read bookfall's tables).
- **Cross-schema access to bookfall:** read-only Postgres role with `GRANT SELECT` on specific tables, and how types are shared (a `@missmicros/db` package or copied definitions).
- **Postgres role** for this app (its own schema plus read-only `hub.user`) and `DATABASE_URL` setup.
- **Migrations:** Drizzle Kit config, owned by this repo and scoped to `circular_letter`.
- **Per-request token exchange** is an extra round trip. Options: cache by session, a shared verify package (`@missmicros/auth`), or a JWT cookie. Pick one when more than one app needs it.
- **Authorization:** role/permission rules beyond "signed-in member".
- **Domain and path:** subdomain vs. path-based routing (`/circular-letter` would need a router `basepath` and asset prefix).
- **UI/styling approach**, tests, and CI.
- **Notifications** (e.g., Discord messages) if wanted.
