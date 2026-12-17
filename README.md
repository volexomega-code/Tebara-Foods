# Tebara Foods — Bilingual B2B Corporate Web Platform

Production-grade Next.js 15 (App Router) + TypeScript bilingual corporate website and commercial B2B RFQ platform for **Tebara Foods**.

## Architecture Overview
- **Framework**: Next.js 15 App Router, React 19, TypeScript, Tailwind CSS v4, `motion/react`, `lucide-react`.
- **Bilingual Routing**: Full `/en/*` (LTR) and `/ar/*` (native RTL) route parity covering Home, About, Products (catalog + detail), Work With Us, Quality & Documentation, Resources (list + detail), Contact / B2B RFQ, Privacy Policy draft, and Terms of Use draft.
- **Brand System**:
  - Official spelling: `Tebara Foods` across English and Arabic copy.
  - Palette: Magnolia `#F3EFF5`, Charcoal `#454955`, Apple Green `#72B01D`, Office Green `#3F7D20` (WCAG AA compliant white text on Office Green; gold confined strictly to the official emblem logo).
  - Typography: English `Sansita` (display) + `Inter` (body); Arabic `Neo Sans W23` / `Neo Sans Arabic` priority stack with bundled `Readex Pro` Google Font fallback and `letter-spacing: 0 !important`.
- **Persistence & Security**:
  - Server-side Firestore REST persistence (`inquiries`, `rfqIdempotency`, `outbox`, `syncJobs`, `products`, `siteSettings`, `staffUsers`, `systemConfig`, `auditLogs`, `rfqRateLimits`) protected by strict RBAC rules in `firestore.rules`.
  - Server-side validation (`POST /api/inquiries`) with Zod schema validation, honeypot check, Origin check, rate limiting, and SHA-256 idempotency, paired with atomic REST `commitWrites` across `rfqIdempotency/{sha256}`, `inquiries/{id}`, `outbox/out_{id}`, and `syncJobs/job_{id}` plus unique RFQ receipts (`TEB-RFQ-YYYYMMDD-XXXXXX`).
  - Invitation-only `/admin` Staff Portal backed by Firebase Authentication (Google Sign-In) + Bearer-verified API routes (`/api/admin/*`) and single-owner `systemConfig/bootstrap`, formula-injection-safe CSV export, Catalog CRUD, Verified Site Settings, Audit Logs, and a disabled-by-default server-only Odoo ERP readiness adapter.

## Local Verification Commands
- Install dependencies: `npm install`
- Run unit & security tests: `npx tsx --test lib/domain.test.ts lib/security-rules.test.ts`
- Lint codebase: `npm run lint`
- Type-check & production build: `npm run build`
