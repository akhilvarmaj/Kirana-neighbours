# Authentication decision — Kirana Neighbours

## Approved pilot approach

- Collect the customer's mobile number during the customer profile/registration flow.
- Do not send SMS OTP in the initial pilot.
- Do not integrate a paid SMS provider or incur per-message charges.
- Keep the phone number in international E.164 format (India example: +919876543210).
- Keep the existing `customers.phone_e164` database field as the canonical phone contact field.
- Keep the customer experience usable as a guest/pilot flow until a secure sign-in method is implemented.

## Important security boundary

A phone number that has only been typed into the app is an unverified contact detail. It must not be treated as proof of identity or as an authenticated session.

Until OTP verification or another approved authentication method is implemented:
- Do not expose customer-specific saved lists, enquiries, quotes, or orders through public unauthenticated API endpoints.
- Do not allow a client-supplied customer ID to authorize access to another customer's data.
- Do not store or log sensitive customer profile data unnecessarily.
- Clearly label the phone number as unverified.
- Do not claim that the customer is securely signed in.

## Later SMS OTP milestone

When the pilot is ready and a budget is approved:
1. Add an SMS provider behind a backend interface so the provider can be changed.
2. Generate short-lived, single-use OTP challenges on the server.
3. Store only a strong hash of each OTP; never store or log the plaintext code.
4. Add attempt limits, resend cooldowns, expiry, rate limiting, and abuse monitoring.
5. Verify the OTP on the server and issue short-lived access tokens plus refresh-token rotation.
6. Protect all customer-specific API routes and enforce ownership checks.
7. Add consent and privacy information before collecting and using phone numbers.

## Free-tier rule

The initial build must avoid paid SMS, payment gateways, paid AI APIs, paid analytics, and paid hosting upgrades. Free-tier limits and provider terms still apply. A free tier is not a guarantee of uninterrupted production service.
