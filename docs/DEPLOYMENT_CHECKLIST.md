# Free-tier deployment checklist

This repository includes a Render Blueprint at the root. It creates only the free Node web service; it does not create a database.

## 1. Create the PostgreSQL database

Create a Supabase Free project in the region closest to the pilot users. In Project Settings / Database, copy the connection string intended for a server-side application. Keep the password private. Do not use a client-side key or expose this connection string in the mobile app or GitHub.

The Supabase free tier has quotas and inactivity-pause rules. Export backups regularly.

## 2. Deploy the API

1. Sign in to Render and choose New > Blueprint.
2. Select the Kirana Neighbours GitHub repository.
3. Render should detect `render.yaml`.
4. Create the service using the Free plan.
5. When prompted, add `DATABASE_URL` using the Supabase server-side PostgreSQL connection string.
6. Wait for the service to deploy. Copy its HTTPS service URL.

The free web service can sleep when idle and may take time to wake. This is suitable for development and a small controlled pilot, not a production uptime guarantee.

## 3. Apply database migrations

The API deployment does not automatically apply migrations. From a trusted local terminal, set `DATABASE_URL` to the Supabase connection string and run:

```bash
cd backend
npm install
npm run db:migrate
```

Do not commit the connection string or paste it into chat. Confirm that migrations 001, 002 and 003 complete successfully.

## 4. Connect the mobile app

Create a root `.env` file locally (it is ignored by Git) containing:

```bash
EXPO_PUBLIC_API_URL=https://YOUR-RENDER-SERVICE.onrender.com
```

Use the actual HTTPS URL from Render. Then build/run the app again so the public API URL is included in the app bundle.

## 5. Verify

- Open `https://YOUR-RENDER-SERVICE.onrender.com/health`; expected response is `{"status":"ok","database":"connected"}`.
- Register a test profile using a test phone number you control.
- Confirm the profile loads after closing and reopening the app.
- Sign out and confirm the session is revoked.
- Confirm the profile screen still labels the phone as unverified.

## Important safety gates

Do not collect real customer data until TLS, privacy/consent text, data deletion/support process, backup/restore, rate limiting behind the hosting proxy, and security testing have been reviewed. The current phone-only device session is not phone identity verification and has no account recovery after app reinstall. Do not enable order, quotation, or saved-list routes for unauthenticated users.
