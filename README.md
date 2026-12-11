# Kirana Neighbours

A neighbourhood grocery marketplace connecting customers with local Kirana stores.

## Current project

- **Customer app:** React Native + Expo + TypeScript. See `App.tsx`.
- **Backend API:** Node.js + Express + PostgreSQL. See `backend/`.
- **Database:** Portable PostgreSQL schema and versioned SQL migrations.
- **Payments:** Pilot is pay-at-store only; no payment gateway is included.

## Customer app prototype

The mobile UI includes Home, catalogue search, category browsing, shopping list, custom item entry, editable quantities, quotation preview, orders placeholder and a customer profile registration screen. Sample stores and prices are illustrative only.

## Authentication implemented in code

The profile screen collects a customer's name and Indian mobile number. SMS OTP is deferred. The backend creates a random 30-day device session; the app stores its token using Expo SecureStore. The phone number is explicitly marked unverified and is not used as proof of identity. There is no account recovery after app reinstall yet.

See [authentication plan](docs/AUTHENTICATION_PLAN.md) and [backend setup](backend/README.md).

## Backend endpoints

- `GET /health` — API/database health check.
- `POST /api/customer/register` — create profile and device session.
- `GET /api/customer/me` — read the current device's profile.
- `POST /api/customer/logout` — revoke the current device session.
- `GET /api/stores?lat=12.8&lng=77.6&radiusKm=3.5` — approved stores near a coordinate.

Database migrations add session storage and keep unverified phone numbers non-unique to prevent phone-number squatting before verification.

## Free-tier policy

The pilot target remains ₹0 recurring software spend. No paid SMS, payment gateway, AI API or analytics service is included. See [free-tier policy](docs/FREE_TIER_POLICY.md). Provider quotas and availability limits still apply.

## Not yet live

No production backend or database is deployed or connected. The app requires `EXPO_PUBLIC_API_URL` to use registration. Apply migrations 001–003 before starting the updated API. Do not use the prototype to submit real customer personal data until deployment, TLS, privacy notices, security testing and backup procedures are complete.

## Architecture principles

- Apps communicate through an API; never embed database credentials in mobile apps.
- Use standard PostgreSQL and version-controlled SQL migrations.
- Keep data access behind the backend to make database hosting migration practical.
- Store approvals are required before a store can receive customer enquiries.
