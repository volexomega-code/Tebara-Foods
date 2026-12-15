# Tebara Foods — Build & Launch Readiness Status

## 1. Completed Scope
- **Public Bilingual Website (`/en/*` & `/ar/*`)**: Home, About, Products catalog & detail, Work With Us, Quality & Documentation, Resources list & detail, Contact & B2B RFQ, Privacy Policy draft, Terms of Use draft, 404 & Error boundaries.
- **Commercial B2B RFQ & Persistence**: Non-PII browser shortlist (`tebara_shortlist_v1`), server-validated `POST /api/inquiries`, atomic Firestore `writeBatch` commit to `/inquiries/{id}` + `/outbox/{id}` with `serverTimestamp()`, durable `TEB-RFQ-YYYYMMDD-XXXXXX` receipt.
- **Invitation-Only Staff Portal (`/admin`)**: Firebase Authentication Google Sign-In + Firestore `staffUsers` RBAC (`admin`, `editor`, `sales`), KPI overview, Inquiries CRM (`New..Lost`, notes, assignment, formula-safe CSV export), Catalog CRUD & Media Manifest, Verified Site Settings, Audit Logs, and disabled-by-default Odoo ERP readiness console.
- **SEO & Staging Controls**: `robots.ts` (`noindex` in staging and `/admin`), bilingual `sitemap.ts` with `hreflang` alternates, Organization & Product JSON-LD.

## 2. Transparent Pre-Production Disclosures & Client Sign-Offs Required
1. **Arabic Commercial Font Licensing (`Neo Sans Arabic` / `Neo Sans W23`)**: CSS stack prioritizes `'Neo Sans W23', 'Neo Sans Arabic'` with bundled `Readex Pro` fallback and `letter-spacing: 0 !important`. Supply licensed `.woff2` files prior to production launch if desired.
2. **Staging Concept Visuals & Catalog**: All product photography in `/public/images/` is labeled `staging_concept` for brand review and does not represent confirmed inventory or pricing. Replace with approved commercial photography and set `approvalStatus: 'verified'` before switching `NEXT_PUBLIC_SITE_MODE=production`.
3. **Verified Corporate Contacts & Certificates**: Phone, email, WhatsApp, address, and third-party food-safety/export certificates remain blank/unpublished until verified and entered in `/admin` -> Site Settings.
4. **SMTP Email Dispatch & Odoo ERP Sync**: Inquiries persist durably to Firestore + `outbox`; outbound SMTP and Odoo ERP (`ODOO_ENABLED=false`) stay disabled until production credentials and `ODOO_ALLOWED_HOSTS` are configured server-side.
5. **Legal Drafts**: Privacy Policy and Terms of Use pages are pre-production drafts pending corporate legal sign-off.
