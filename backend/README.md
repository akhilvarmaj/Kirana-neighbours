# Backend API

Portable Node.js/Express + PostgreSQL service. The mobile app calls this API; it must not connect directly to PostgreSQL or provider-specific database tables.

## Local setup

1. Install Node.js 22 LTS and Docker.
2. From this folder, copy `.env.example` to `.env`.
3. Run `docker compose up -d db`.
4. Run `npm install`.
5. Run `npm run db:migrate`.
6. Run `npm run dev`.

The API listens on port 4000.

## Implemented endpoints

- `GET /health` — API/database health.
- `POST /api/customer/register` — collects a name and E.164 phone number, creates a customer and a 30-day device session. Registration is limited to 5 attempts per IP per hour.
- `GET /api/customer/me` — returns the profile belonging to the bearer session.
- `POST /api/customer/logout` — revokes the current device session.
- `GET /api/stores?lat=12.8&lng=77.6&radiusKm=3.5` — approved stores within a configurable radius.

## Authentication boundary

SMS OTP is intentionally not implemented. A phone number entered by a user is an unverified contact detail, not proof of identity. The API creates a random, high-entropy device session token and stores only its SHA-256 hash. The mobile app stores the token with Expo SecureStore. Sessions expire after 30 days and can be revoked on sign-out.

This is device-scoped continuity, not verified phone authentication. If the user loses/reinstalls the app, there is no account recovery yet. Unverified phone numbers are not unique; this avoids allowing someone to block another person's number by registering it first. Uniqueness is enforced only for phone numbers after a future verification flow marks them verified.

Do not use this session mechanism as proof of phone ownership, and do not expose sensitive customer actions until the appropriate authorization and ownership rules are implemented. Do not store payment credentials or sensitive personal information.

## Database

SQL migrations are ordinary PostgreSQL and tracked in `migrations/`. They include customers, revocable device sessions, store applications and approval states, saved lists, enquiries, quotes and negotiation history, store-specific orders, pickup slots and OTP challenge records for a future verification milestone.

## Security and deployment status

This remains a development scaffold, not a production-ready service. Before real customer use, add and test TLS-only deployment, secure operational secrets, stronger distributed rate limiting, request validation, audit logging, privacy/consent flows, account recovery, role-based authorization and ownership-protected enquiry/order routes. Configure secrets in the hosting provider, never in Git or the mobile app.

No live database, backend hosting, SMS provider, or OTP delivery has been connected. Do not submit real customer data until deployment and security testing are complete.
