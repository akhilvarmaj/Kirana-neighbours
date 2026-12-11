# Kirana Neighbours

A neighbourhood grocery marketplace connecting customers with local Kirana stores.

## Current project

- **Customer app:** React Native + Expo + TypeScript. See `App.tsx`.
- **Backend API:** Node.js + Express + PostgreSQL. See `backend/`.
- **Database:** Portable PostgreSQL schema and versioned SQL migrations.
- **Payments:** Pilot is pay-at-store only; no payment gateway is included.

## Customer app prototype

The first mobile UI milestone includes Home, catalogue search, category browsing, a shopping list, custom item entry, editable quantities, quotation preview, orders placeholder and profile/language placeholder.

Sample stores and prices in the quotation screen are illustrative only.

## Backend foundation

The backend currently provides:
- `GET /health` — API/database health check.
- `GET /api/stores?lat=12.8&lng=77.6&radiusKm=3.5` — approved stores near a coordinate.
- PostgreSQL migration for customers, stores and approval, saved lists, enquiries, quotes and negotiation history, store-specific orders, pickup slots and OTP challenge records.

See [backend setup instructions](backend/README.md).

## Authentication decision

The pilot will collect customer phone numbers but defer SMS OTP. Phone numbers are unverified contact details until a secure verification flow is added; they must not be treated as proof of identity. See [authentication plan](docs/AUTHENTICATION_PLAN.md). No paid SMS provider is included.

## Not yet live

No production backend or database is deployed or connected. OTP/SMS delivery, customer sessions, protected enquiry submission, real store quotations, store app, notifications and offline sync remain future implementation work. Do not use this prototype to submit real customer personal data.

## Architecture principles

- Apps communicate through an API; never embed database credentials in mobile apps.
- Use standard PostgreSQL and version-controlled SQL migrations.
- Keep data access behind the backend to make database hosting migration practical.
- Store approvals are required before a store can receive customer enquiries.
