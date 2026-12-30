# TrustMarty — 17-Item Future Development Roadmap

This roadmap records the requested future features. These items are planned, not yet implemented or production-ready. Work should be delivered in tested milestones; a roadmap entry is not a claim that the feature already works.

## Planned features

1. **Super Operator Editing Panel** — central control panel for marketplace configuration, content, moderation, campaigns and operational settings.
2. **Role and Permission System** — Admin, Operator, Staff and Seller roles with least-privilege permissions. Only the Super Operator can grant privileged roles or change security policy.
3. **Email and Phone OTP Login** — verified email and phone authentication with rate limits, expiry, abuse protection and secure recovery.
4. **Passkey Authentication** — WebAuthn passkeys with secure enrollment, sign-in and account recovery.
5. **Seller Registration and Product Upload** — seller onboarding, product details, stock, genuine package photos and moderation workflow.
6. **Games and Digital Assets Marketplace** — listings and delivery workflows for original games and digital assets, with rights and safety checks.
7. **Product Warranty and Guarantee** — clear warranty status, duration, coverage, exclusions and claim records for each listing.
8. **Customer–Seller Live Chat** — privacy-protective messaging tied to products and orders; expose phone contact only through an approved safe workflow.
9. **Complete Cart and Checkout** — quantity selection, stock validation, server-calculated totals, delivery fees and order confirmation.
10. **bKash, Nagad and Cash on Delivery** — integrate only through approved providers and secure server-side payment verification; do not claim activation before credentials and tests.
11. **Courier and Delivery Tracking** — verified courier integration or a clearly labelled manual booking/tracking workflow.
12. **AI Item Finder and Customer Service AI** — scoped AI tools for catalogue search and customer support. AI must never access operator secrets, grant roles or invoke privileged operator controls.
13. **Staff Reports and Complaint Management** — scoped reports, complaint review, evidence records, seller response and appeal process.
14. **Bangladesh Address System** — delivery eligibility for all 8 divisions and 64 districts; enforce address rules on the backend. IP geolocation is only a supporting signal.
15. **Security Audit, Database and Backup** — persistent database, access controls, encryption, audit logs, secure backups, restore tests and independent security review.
16. **Mobile Responsive UI Testing** — test supported phone, tablet and desktop screen sizes, accessibility and browser compatibility.
17. **Production Deployment and Final Testing** — configure production secrets, HTTPS, monitoring, incident handling, load/security testing and launch checklist.

## Non-negotiable marketplace policies

- Brand-new products only. Used, second-hand, pre-owned, refurbished and renewed items are prohibited.
- Genuine package details and photos must be shown; do not misrepresent packaging.
- Warranty terms must be explicit, including when a product has no warranty.
- Sellers set their own product prices. No marketplace sales commission is deducted. Delivery and payment fees must be disclosed before confirmation.
- No spam, scams, counterfeit goods or misleading listings.
- Bangladesh-only delivery eligibility must be enforced by the backend.
- Privileged actions require server-side authorization and audit logging.

## Delivery and acceptance

Each item must be implemented, tested and documented before being marked complete. External services require valid provider approval and credentials. Do not store secrets in source control or expose them to browser code. Until then, related screens or endpoints must be labelled as demo, preview or not configured.
