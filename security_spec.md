# Tebara Foods — Security Architecture & Controls Specification

## 1. Authentication & Role-Based Access Control (RBAC)
- Public users have read-only access to published catalog/settings and validated append-only creation for `inquiries` and `outbox`.
- `/admin` is invitation-only via Firebase Authentication (Google Sign-In) with public self-registration disabled; roles (`admin`, `editor`, `sales`) enforce least privilege.

## 2. Firestore Security Rules (`firestore.rules`)
- Default-deny catch-all rule (`allow read, write: if false`).
- Strict field allowlists, types, string lengths, privacy acceptance (`privacyAccepted == true`), and fixed initial status (`New` / `pending`) enforced on public inquiry creation.
- Public read/update/delete on `inquiries` and `outbox` are denied; `auditLogs` are append-only (`update, delete: if false`).

## 3. Input Validation, Abuse Protection & Safe Exports
- `POST /api/inquiries` validates Origin headers, enforces per-IP rate limiting, rejects honeypot submissions, validates payloads via Zod, and supports idempotency keys.
- `escapeCsvCell()` neutralizes spreadsheet formula injection (`=`, `+`, `-`, `@`, `\t`, `\r`).
- Browser `localStorage` stores non-PII product/variant identifiers only.

## 4. External Integration Security (Odoo Adapter)
- Server-only execution (`/app/api/admin/integrations/odoo/route.ts`), disabled by default (`ODOO_ENABLED=false`), enforcing HTTPS-only allowlisted hosts (`ODOO_ALLOWED_HOSTS`) and blocking private/loopback IP ranges.
