# Backend API

Portable Node.js/Express + PostgreSQL service. The mobile app should call this API; it must not connect directly to PostgreSQL or provider-specific database tables.

## Local setup

1. Install Node.js 22 LTS and Docker.
2. From this folder, copy `.env.example` to `.env`.
3. Run `docker compose up -d db`.
4. Run `npm install`.
5. Run `npm run db:migrate`.
6. Run `npm run dev`.

The API listens on port 4000.

## Endpoints currently implemented

- `GET /health` — API/database health.
- `GET /api/stores?lat=12.8&lng=77.6&radiusKm=3.5` — approved stores within a configurable radius.

## Database

SQL migrations are ordinary PostgreSQL and are tracked in `migrations/`. The schema includes customers, store applications and approval states, saved lists, enquiries and flexible line items, store quotes, quote history, per-store orders, pickup slots, and OTP challenge records.

## Security and deployment status

This is an initial development scaffold, not a production deployment. OTP delivery/verification, session tokens, rate limits, role-based authorization, request validation, audit logging, and protected customer enquiry routes must be completed before real customer data is accepted. Do not expose a database connection string in the mobile app. Configure TLS and secrets in the hosting provider, not in Git.

No SMS provider or live database has been connected yet.
