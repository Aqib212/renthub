# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary: the house owner.** A Bangladeshi landlord with one or a few buildings who often lives elsewhere. They check who has paid, what is due, what was collected and what was spent, often from a phone. When a screen has to favour one group, it favours the owner.
- **Owner's staff:** manager, accountant and caretaker (darwan). They record payments, collect cash, read meters and log maintenance. A member can be limited to some buildings.
- **Tenants:** use the tenant portal (`/portal`, sign-in by phone code) to see bills and receipts, report "I paid", raise maintenance requests and give notice. Bangla by default.
- **Vehicle owners:** CNG / taxi jama, ride-share leases and rent-a-car bookings, in the same workspace as houses.
- **RentHub admins:** the super-admin console (plans, SMS credits, suspension, read-only support view).

## Product Purpose

RentHub runs the rental business of a Bangladeshi owner: properties and vehicles, agreements, monthly invoices with utilities, collections, receipts, deposits, expenses and reports. It exists so an owner can know their money position and stay within local rules without spreadsheets or paper ledgers. Success: the owner sees dues and collections at a glance, staff record money quickly and correctly, and every tenant gets a proper receipt.

## Positioning

- **Bangladesh rules built in:** DNCC guideline, Rent Control Act and NBR rules, BERC electricity tariff, bKash / Nagad / Rocket, TDS, Bangla receipts and SMS. Rules warn; they never block.
- **Houses and vehicles together:** flats, shops and garages alongside CNG jama, ride-share leases and rent-a-car trips, on one rental core.
- **Simple for non-technical owners:** older owners and caretakers with little computer experience must manage it without training.

## Operating Context

- Rent is paid in advance for the month, due by the 10th by default; utilities are billed in arrears. Invoices are generated on the 1st.
- Caretakers collect cash on site and hand it over to the owner; every payment gets a numbered receipt shared by SMS or WhatsApp link.
- Owners often live away from the property and work from a phone.
- Daily jama collection sheet for vehicles; trip sheets for rent-a-car.

## Capabilities and Constraints

- Multi-owner SaaS: workspaces with staff roles (OWNER, MANAGER, ACCOUNTANT, CARETAKER) and building scope; plans limit unit counts; prepaid SMS credits.
- Two languages, Bangla and English, switchable; Bangla digits and ৳ formatting.
- Online payment through each owner's own SSLCommerz store; late fees are optional and off by default.
- No email sender yet: email codes print only in the server console.
- Stack is fixed by the existing code: React + Vite + MUI frontend, Express + Prisma + MySQL backend (see CLAUDE.md).

## Brand Commitments

- Name: RentHub.
- Rule warnings and tax summaries are guidance "for your accountant", never legal or tax advice. Do not claim compliance, legal validity or tax correctness.

## Evidence on Hand

- Rules research and the redesign rationale: `docs/SYSTEM_DESIGN.md`.
- Seed demo data (`npm run prisma:seed`) for screenshots and tests.
- No customers, testimonials, usage numbers or pricing have been confirmed; do not invent any.

## Product Principles

1. **The owner's money position comes first:** due, collected, spent and held deposits must be the clearest things on any overview.
2. **Plain enough for a first-time user:** familiar patterns, plain words, no jargon; a caretaker should finish a payment entry without help.
3. **Local truth over generic defaults:** Bangladeshi rent practice, payment methods, dates and language shape the flow.
4. **Warn, don't block:** rules inform the owner; the owner decides.
5. **Built for the phone in hand:** cheap Android phones and weak mobile data are the normal case, not the edge case.

## Accessibility & Inclusion

- Large readable text and high contrast; many users are older.
- Must stay fast and usable on low-end Android phones and slow mobile data.
- Full Bangla support; Bangla text must fit and read well, not only English.
