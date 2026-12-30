# TrustMarty

**Shop • Build • Play • Discover**

A Bangladesh-focused multi-vendor marketplace foundation for physical products, RC and mechanical parts, electronics, games, and digital assets.

## Project status

This repository currently contains the first web-app foundation: responsive marketplace UI, product search and filters, quantity/cart interactions, navigation, an operator-panel preview, a staff-report preview, and a small Express server with a health endpoint.

The UI previews are not production authentication or live marketplace services. Email/SMS OTP, WebAuthn passkeys, role enforcement, database persistence, payments, courier APIs, seller chat, AI providers, malware scanning, and country/region verification require backend implementation, provider credentials, security review, and testing before launch.

## Run locally

Requirements: Node.js 20 or newer.

```bash
npm install
npm start
```

Open http://localhost:3000

## Checks

```bash
npm test
npm run check
```

## Planned modules

- Bangladesh-only service area: 8 divisions and 64 districts
- Customer, seller, game developer, staff, administrator, and Super Operator roles
- Server-enforced permissions and immutable Super Operator protection
- Email/phone OTP and WebAuthn passkeys
- Product package details, warranty terms, quantity, transparent delivery fees
- Seller messaging and order management
- Game and digital-asset listings with review and file scanning
- Item Finder and Customer Service AI with restricted tool permissions
- Staff reports, complaints, audit trails, backups, and operator-controlled UI settings

## Security principles

Never put secrets in frontend code or commit API keys. Do not treat a client-side role selector or hidden UI as authorization. Every privileged operation must be authorized by the backend. Use verified payment/courier providers and clear customer consent for fees and discounts.
