# Kirana Neighbours — Product, UX and Feature Specification

**Status:** Product direction and implementation specification  
**Repository:** https://github.com/akhilvarmaj/Kirana-neighbours  
**Last updated:** 12 December 2026

This document records the agreed product direction for the Customer App, Kirana Partner App and Admin Panel. It is a product specification and roadmap, not a claim that every listed feature is already implemented or live.

## 1. Product vision

**Kirana Neighbours connects households with independent neighbourhood Kirana shops.**

Core promise: **One shopping list. Multiple local shops. Transparent quotations. The customer's choice.**

This is a neighbourhood commerce marketplace, not a conventional single-inventory grocery delivery app. The customer can request prices from participating shops, compare the complete estimated cost and choose where and how to buy.

## 2. Design language

### Visual direction
- Primary style: clean white surfaces with confident, clear blue actions.
- Use blue for primary actions, links, selected states and important navigation.
- Use dark navy/charcoal for headings and body text; use muted grey-blue for secondary information.
- Use light neutral or pale blue backgrounds to separate sections.
- Avoid visual clutter, excessive cards, gradients, flashing promotions and unnecessary decoration.
- Do not copy Swiggy, Zepto or Blinkit screen layouts.

### Accessibility and usability
- Design mobile-first for the Customer and Partner apps; desktop-first for Admin.
- Make text readable for older customers as well as younger users.
- Use large touch targets, clear labels, familiar icons with text, strong contrast and simple language.
- Keep the number of decisions and steps low. Do not hide important information behind icon-only controls.
- Minimise typing; support search, categories, saved lists and quantity plus/minus controls.
- Show clear loading, empty, error, success and offline states.
- Preserve a consistent navigation pattern across screens.
- Do not force sign-in before a user can understand or browse the product, unless a protected action requires an account.

### Experience principle
**Simple on the surface, intelligent underneath.** A first-time user should understand the next action without a tutorial.

## 3. Customer App

### Main navigation
1. Home
2. Browse
3. My List
4. Orders

Profile, address and preferences should be accessible without crowding the main navigation.

### Home screen
- Clear greeting and service-area/location indicator.
- One prominent product search entry.
- Primary action: **Create a shopping list**.
- Secondary actions: **Shop again**, **My preferred shops**, and **My orders**.
- Avoid promotional banners and unrelated content.

### Product browsing and shopping list
- Browse simple categories such as Staples, Oils, Spices and Personal Care.
- Search by common product name.
- Add catalogue products with a clear pack size/unit.
- Allow custom items when a product is missing from the catalogue.
- Edit quantities, remove items and review the complete list.
- Support reusable household lists (for example, Weekly groceries and Monthly groceries).
- Keep the list as the central customer workflow.

### Enquiries and quotations
- Customer submits one list as an enquiry.
- Distribute it only to eligible, approved shops within the service area and applicable distance/radius rules.
- Show enquiry status and which shops have responded.
- Display item-level price, pack/unit, availability, substitutions and charges.
- Clearly distinguish complete and partial quotations.
- Do not compare incomplete basket totals as if they cover the same items.
- Customer must approve substitutions.
- A quotation is not an order. An order is created only after the customer accepts a quotation and confirms the fulfilment arrangement.

### Repeat shopping — platform-first
- Let customers copy a previous list into a new enquiry with one action.
- Reconfirm current prices and availability every time; never silently reuse old prices.
- Include the customer's previously selected shop when eligible, while allowing comparison with other shops.
- Show previous purchase details as history, not as a promise of current stock or price.
- Keep customer accounts and shopping history within the customer's platform account.

### Shop and fulfilment choice
- Support pickup and shop delivery where each shop offers them.
- Show delivery charges and conditions clearly.
- Let customers choose a preferred shop without locking them exclusively to it.
- Customer payment in the initial pilot is pay-at-store/direct-to-shop; no payment gateway is assumed.

## 4. Smart total-cost comparison

The cheapest grocery quotation may not be the cheapest overall option once travel is included. The comparison should help customers evaluate the **estimated total expense**, not just the basket price.

### Options
- Pickup using the customer's bike.
- Pickup using the customer's car.
- Bike taxi.
- Car taxi.
- Home delivery, where offered by the shop.

### Comparison details
For each shop, show:
- Grocery basket total and the items included.
- Road distance and estimated one-way journey time.
- Selected travel mode.
- Estimated travel expense or ride fare.
- Pickup or delivery choice and any delivery charge.
- Estimated combined total.
- A clear label that estimates can change.

### Calculation rules
- Use road-route distance, not straight-line distance.
- For a personal vehicle, estimate fuel expense as: distance ÷ mileage × fuel price.
- Let the customer set or confirm vehicle mileage; do not assume every vehicle has the same efficiency.
- Show one-way and round-trip estimates distinctly.
- State whether the estimate includes fuel only. Do not imply it includes depreciation, parking, tolls or the value of the customer's time unless those are actually modelled.
- Use current fuel-price data with source/time where available; otherwise label the input as user-provided or an illustrative estimate.
- Use traffic-aware route estimates where available and show journey time as an estimate.
- For bike-taxi/car-taxi fares, use an authorised provider/API estimate only when available. Do not invent a live Rapido fare or imply an integration exists when it does not.
- If no reliable fare integration exists, let the customer enter a fare estimate or mark the taxi amount unavailable.
- Compare delivery using the actual shop-provided delivery charge and conditions. Do not assume delivery is free.
- Rank by comparable final totals only when the same basket coverage and fulfilment assumptions are used. Otherwise explain why the options are not directly comparable.
- Make travel comparison optional and easy to skip; customers who only want nearby shops should not face extra steps.

## 5. Kirana Partner App

**Audience:** Local shopkeepers. Keep this mobile-first, fast and operationally simple.

### Main sections
1. New Enquiries
2. Quotations
3. Orders
4. Shop Profile / Settings

### Workflow
1. Shop receives an enquiry notification.
2. Shop opens the customer's requested items and quantities.
3. Shop enters item prices and confirms availability.
4. Shop can mark an item unavailable or propose an alternative.
5. Shop reviews the quotation and sends it.
6. Shop waits for the customer's acceptance.
7. Only an accepted quotation becomes an order.
8. Shop updates the order: Accepted → Preparing → Ready → Completed (with cancellation states where applicable).
9. Shop confirms pickup or delivery arrangements and records completion.

### Partner usability
- Keep price entry quick, with clear units and quantity.
- Separate new enquiries from confirmed orders.
- Show pending responses and order actions prominently.
- Do not require shopkeepers to maintain a complex inventory system for the pilot.
- Provide basic operational insights later: enquiry response rate, frequently requested items, unavailable items and order completion.
- Do not penalise a shop simply because a customer selected a competitor's quotation.

## 6. Admin Panel

**Audience:** Platform owner and authorised staff only. No public administrator registration.

### Main sections
- Dashboard
- Kirana Shops
- Customers
- Enquiries
- Quotations
- Orders
- Product Catalogue / Categories
- Complaints and Support
- Reports
- Settings and Access Control

### Responsibilities
- Review and approve shop registrations.
- Suspend or reactivate shops with an auditable reason.
- Manage product catalogue and categories.
- Monitor enquiries, responses, quotations and orders.
- Review incomplete quotations, cancellations and fulfilment issues.
- Handle complaints and privacy requests.
- View platform-level operational reports.
- Manage staff roles and permissions.

### Dashboard metrics
- Customers and approved/active shops.
- Enquiries received and shops responding.
- Quotations submitted and accepted.
- Orders by status and completion rate.
- Repeat customer and repeat enquiry rates.
- Shop response time and fulfilment reliability.
- Use clear definitions and date filters; avoid vanity metrics.

## 7. Marketplace and business rules

- Customer chooses the shop; shops do not own or control a customer's platform account.
- The platform manages customer account data, saved lists and shopping history.
- Shops receive only information needed to quote and fulfil a specific enquiry/order.
- No shop can see another shop's quotation or private enquiry history.
- No shop can download or bulk-export the customer directory.
- A shop cannot turn an enquiry or quotation into an order without customer acceptance.
- Prices and availability must be reconfirmed for each new enquiry.
- Partial quotations and substitutions must be explicit.
- Customers can choose a previous shop or another eligible shop.
- The initial pilot has no commission, subscription or transaction fee.
- The platform should earn repeat usage through convenience, transparent comparison and useful tools—not by trapping customers or blocking legitimate communication.
- Do not promise that direct contact between a customer and shop can be technically prevented.

## 8. Privacy, consent and security

- Keep customer phone numbers hidden from shops by default during quotation discovery.
- After acceptance, share only the contact/location details genuinely required for the agreed fulfilment, with clear customer notice and appropriate consent.
- Exact home address should be requested only when delivery requires it.
- Use platform-mediated status updates/messages as the initial communication path; chat or masked calling can be considered later.
- Record consent and communication preferences.
- Restrict admin access to personal data by role and log sensitive access.
- Do not expose a customer's full shopping history to shops.
- Define retention, deletion, export and complaint processes.
- Provide clear privacy notices and follow applicable Indian data-protection requirements.
- Do not use an unverified phone number as proof of identity.
- Complete deployment security, TLS, access-control review, backups and testing before collecting real customer data.

## 9. Technical direction and implementation constraints

The repository README currently describes:
- Customer app: React Native + Expo + TypeScript (App.tsx).
- Backend: Node.js + Express + PostgreSQL (backend/).
- Versioned SQL migrations.
- API-mediated access; no database credentials in mobile apps.
- Pilot payments: pay-at-store; no payment gateway.
- A free-tier target of ₹0 recurring software spend.

The README also states that the production backend/database are **not deployed or connected**. Do not describe the platform as production-ready or connected to live shops, maps, fuel prices or taxi providers until those integrations are implemented and verified.

### Architecture rules
- Keep business logic and data access behind the backend API.
- Use PostgreSQL migrations for schema changes.
- Enforce role-based authorisation server-side; hiding a button in the UI is not security.
- Validate prices, quantities, status transitions and shop eligibility on the server.
- Store secrets only in secure server configuration.
- Use secure device storage for session tokens.
- Add audit events for shop approval, quotation acceptance, order changes and sensitive data access.
- Keep third-party integrations optional and replaceable.

## 10. Delivery roadmap

### Phase 0 — Product and UX foundation
- Approve this product specification.
- Review existing app screens and current code.
- Create consistent design tokens and reusable components.
- Map customer, partner and admin journeys.
- Identify what already exists versus what is only planned.

### Phase 1 — Core marketplace pilot
- Customer list and custom items.
- Shop onboarding and approval.
- Enquiry distribution.
- Shop quotation entry.
- Complete/partial quotation comparison.
- Customer acceptance and order status.
- Basic admin monitoring.
- Pay-at-store/direct-to-shop payment.

### Phase 2 — Repeat shopping
- Saved household lists.
- One-tap reorder into a new enquiry.
- Order history and preferred shops.
- Fresh price and availability confirmation.

### Phase 3 — Total-cost comparison
- Route distance and travel-time estimates.
- Configurable vehicle mileage and fuel assumptions.
- Fuel-price source or clearly labelled manual inputs.
- Pickup versus shop delivery comparison.
- Taxi fare integration only if an authorised, reliable API is available.

### Phase 4 — Trust and operational intelligence
- Privacy-safe customer/shop communication.
- Access auditing and privacy workflows.
- Shop reliability and response insights.
- Aggregated, anonymised neighbourhood demand trends.

### Phase 5 — Neighbourhood expansion
- Prove shop density and repeat use in one compact service area.
- Improve operations from measured results.
- Expand area by area only after the pilot model works.

## 11. Success measures

Track:
- Enquiry-to-quotation response rate.
- Median shop response time.
- Quotation completeness.
- Quotation acceptance rate.
- Accepted-order completion rate.
- Cancellation and complaint rates.
- Repeat customer rate.
- Repeat enquiry rate.
- Saved-list and reorder usage.
- Active shops and shop retention.
- Customer-reported usefulness of total-cost comparison.

Define each metric consistently and use privacy-safe, aggregated reporting.

## 12. Design and implementation acceptance checklist

A release is not complete until:
- A first-time customer can create and submit a list without assistance.
- Quantities and custom items can be edited.
- A shop can quote item by item and mark unavailable products.
- Partial and complete quotations are visibly distinct.
- No order is created without customer acceptance.
- A customer can compare shops and understand what is included in each total.
- Travel estimates identify their assumptions and are not presented as guaranteed prices.
- Pickup and delivery charges are clearly separated.
- A shop cannot access another shop's quotation or unrelated customer data.
- Admin access is restricted and sensitive actions are auditable.
- Empty, loading, error and poor-connectivity states are handled.
- No sample value is presented as a live quote or integration result.

---

**Product north star:** Make Kirana Neighbours the easiest trusted way to prepare a grocery list, compare neighbourhood shops and choose the most convenient overall purchase—while helping independent Kirana shops serve customers digitally.
