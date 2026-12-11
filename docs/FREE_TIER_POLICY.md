# Free-tier operating policy — Kirana Neighbours

## Budget rule for the pilot

Target ₹0 recurring software spend. Use free plans and free allowances only. Do not activate paid upgrades, paid APIs, or metered services without the owner's explicit approval.

## Initial service choices

| Area | Initial choice | Cost target | Important limitation |
|---|---|---:|---|
| Source control | GitHub Free | ₹0 | Keep credentials and private customer data out of the repository. |
| Mobile app and Android builds | Expo / EAS Free | ₹0 | Build quotas and low-priority queue apply. |
| Database | Supabase Free PostgreSQL | ₹0 | Storage, usage and project limits apply; inactive projects may pause. |
| Backend hosting | Render Free web service | ₹0 | Service may sleep when idle; cold starts can delay requests. Free hosting is for development/pilot testing, not a production uptime guarantee. |
| Push notifications | Expo Notifications | ₹0 initially | Platform permissions and delivery conditions apply. |
| Customer payments | Pay at the Kirana store | ₹0 gateway cost | No in-app payment collection in the pilot. |
| Customer verification | Collect phone number; defer SMS OTP | ₹0 SMS cost | Number remains unverified; do not treat it as authentication. |
| AI features | Manual entry first | ₹0 API cost | No paid AI API until explicitly approved. |
| Maps/location | Device location with manual fallback | ₹0 initial integration target | Any future maps/geocoding provider must be checked for free quotas before use. |

## Explicitly excluded until approved

- SMS OTP or paid SMS credits.
- Payment gateway and transaction fees.
- Paid AI APIs.
- Paid analytics or marketing attribution tools.
- Paid hosting/database upgrades.
- Custom domain purchase.
- Paid app-store distribution fees.

## Distribution

For early Android testing, distribute an APK directly to pilot users. Google Play full distribution has a one-time developer registration fee, so it is outside the ₹0 target. Direct APK distribution still requires safe update and installation instructions.

## Reliability and data ownership

- Keep PostgreSQL schema changes in version-controlled SQL migrations.
- Keep the mobile app connected through the backend API, never directly to the database.
- Keep provider-specific code behind replaceable interfaces.
- Export database backups regularly and test restoration; free tiers may not include production-grade backup guarantees.
- Never put secrets, service-role keys, database passwords, or SMS credentials in the mobile app or GitHub.
- Review current provider terms, quotas and pricing before creating accounts or enabling a service.

## Current status

This is the approved cost policy, not a statement that hosting accounts or services have already been created. The backend is still a development scaffold. Do not enter real customer data until authentication, authorization, validation, rate limiting, privacy notices and backup procedures are implemented and tested.
