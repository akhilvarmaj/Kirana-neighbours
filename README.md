# Kirana Neighbours

A neighbourhood grocery marketplace connecting customers with local Kirana stores.

## Customer App — first milestone

This repository contains the first Android-first customer app foundation, built with React Native, Expo and TypeScript.

### Included

- Home screen and category browsing
- Search across a small sample product catalogue
- Shopping list with catalogue items
- Custom/free-text item entry and editable quantities
- Basket tab and item count
- Quotation comparison preview with a clearly labelled sample-data warning
- Order status placeholder and customer journey explanation
- Profile and English/Kannada language toggle placeholder
- Bottom navigation: Home, Basket, Quotes, Orders and Profile
- Expo EAS build profiles for internal APK testing and production Android App Bundle

### Important limitations

This is a front-end prototype. Sample store names and quotation amounts are not live offers. Location detection, customer accounts/OTP, real store discovery, server-side enquiries, negotiations, pickup scheduling, push notifications, offline sync and payment integrations are not connected yet.

The pilot is designed for pay-at-store; this app does not collect online payments.

## Run on Android

1. Install Node.js LTS on a computer.
2. Clone this repository and open the project folder.
3. Run `npm install`.
4. Run `npx expo start`.
5. Install Expo Go on your Android phone and scan the QR code.

## Build an installable APK

1. Install the EAS CLI: `npm install -g eas-cli`.
2. Sign in: `eas login`.
3. Configure the project: `eas build:configure`.
4. Build a preview APK: `eas build --platform android --profile preview`.

Expo's build service has usage quotas and may require waiting or a paid plan depending on current account limits.

## Planned architecture

- Customer and Kirana apps: React Native + Expo
- Admin dashboard: Next.js
- Backend: API-first service
- Database: PostgreSQL with version-controlled migrations

Mobile apps will communicate with the backend API rather than depending directly on database-provider-specific tables, keeping future database migration practical.
