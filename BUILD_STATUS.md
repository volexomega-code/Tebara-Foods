# Tebara Foods — Build & Launch Readiness Status

## 1. Completed Scope (V4.0 Editorial Rebuild)
- **Editorial Art Direction & Bespoke Food Photography (`/en/*` & `/ar/*`)**: Full-width cinematic food hero (`/images/v4-hero-composition.jpg`), interactive cut-filter spotlight & companion ledger, connected Field-to-Future stages, differentiated HoReCa (`/images/v4-horeca-kitchen.jpg`), Retail (`/images/v4-packaging-collection.jpg`), Distribution, and Export flows, IQF sorting (`/images/v4-iqf-sorting.jpg`), resources ledger, and Office Green conversion band.
- **Commercial B2B RFQ & Server-Only Atomic Persistence**: Non-PII browser shortlist (`tebara_shortlist_v1`), server-validated `POST /api/inquiries` with atomic server-only Firestore REST `commitWrites` across `/rfqIdempotency/{sha256}`, `/inquiries/{id}`, `/outbox/out_{id}`, and `/syncJobs/job_{id}` plus durable `TEB-RFQ-YYYYMMDD-XXXXXX` receipts.
- **RBAC Invitation-Only Staff Portal (`/admin`)**: Firebase Authentication Google Sign-In paired with Bearer-authenticated API routes (`/api/admin/*`) and Firestore `staffUsers` + `systemConfig/bootstrap` RBAC (`admin`, `editor`, `sales`), Inquiries CRM (`New..Lost`, notes, assignment, formula-safe CSV export), Catalog CRUD & Media Manifest, Verified Site Settings, Audit Logs, and disabled-by-default Odoo ERP readiness console (`syncJobs`).
- **SEO & Staging Controls**: `robots.ts` (`noindex` in staging and `/admin`), bilingual `sitemap.ts` with `hreflang` alternates, Organization & Product JSON-LD.

## 2. Transparent Pre-Production Disclosures & Client Sign-Offs Required
1. **Arabic Commercial Font Licensing (`Neo Sans W23` / `Neo Sans Arabic`)**: CSS stack prioritizes `'Neo Sans W23', 'Neo Sans Arabic'` with bundled `Readex Pro` Google Font fallback and `letter-spacing: 0 !important`. Supply licensed `.woff2` files prior to production launch if desired.
2. **Staging Concept Visuals & Catalog**: Product and packaging visuals in `/public/images/` are marked `staging_concept` for brand review and do not represent confirmed inventory or pricing. Replace with verified photography and set `approvalStatus: 'verified'` before switching `NEXT_PUBLIC_SITE_MODE=production`.
3. **Verified Corporate Contacts & Certificates**: Phone, email, WhatsApp, address, and third-party food-safety/export certificates remain blank/unpublished until verified and entered in `/admin` -> Site Settings.
4. **SMTP Email Dispatch & Odoo ERP Sync**: Inquiries persist durably to Firestore + `outbox` + `syncJobs`; outbound SMTP and Odoo ERP (`ODOO_ENABLED=false`) stay disabled until production credentials and `ODOO_ALLOWED_HOSTS` are configured server-side.
5. **Legal Drafts**: Privacy Policy and Terms of Use pages are pre-production drafts pending corporate legal sign-off.
