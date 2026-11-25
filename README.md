# SAATHI

**A Voice That Stays. A Network That Responds.**

A mobile-first multilingual women's safety and assistance platform MVP.

## Current MVP scope
- Responsive landing and safety dashboard
- Help-options flow that clearly states it does not dispatch alerts
- India emergency contact shortcuts (112 and 181)
- Guardian Call concept preview with language choices
- Journey check-in concept
- Survivor support pathways
- Express API health/resource endpoints
- PostgreSQL-ready Prisma models for users, trusted contacts, incidents and check-ins

## Important safety limitations
This initial build is a product prototype, not a certified emergency response system. It does not directly contact police, emergency services, trusted contacts, or provide live location sharing or live AI calling. Never rely on this prototype as the sole means of obtaining emergency assistance. In immediate danger in India, contact 112 directly when safe. SAATHI must complement, not replace, official emergency services.

The app intentionally avoids claiming that an alert was delivered when no dispatch integration exists. Sensitive ongoing-abuse flows must remain survivor-controlled.

## Local setup
1. Install Node.js 20+.
2. Copy `.env.example` to `.env` and set `DATABASE_URL` to a PostgreSQL connection string.
3. Install dependencies: `npm install`
4. Generate Prisma client: `npm run db:generate`
5. Apply schema: `npm run db:push`
6. Start development: `npm run dev`

Frontend runs on Vite (typically port 5173); API runs on port 3001.

## Build
`npm run build`

## Railway
Connect this repository to a Railway service. Set `DATABASE_URL` using a reference to the Railway PostgreSQL service variable. Set the service start command to `npm run start`. The included Railway configuration builds the frontend and API server. Configure `PORT` through Railway's runtime environment.

## Before real-world use
Add authentication, verified contact consent, secure session handling, rate limiting, CSRF protection where applicable, encrypted sensitive data, audited access, abuse-resistant escalation, tested device permissions, real notification/call integrations, and independent safety/security review. Do not store sensitive incident data without a clear consent and retention design.
