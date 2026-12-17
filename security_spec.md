# Tebara Foods — Firestore Security Specification (V4)

## 1. Core Data Invariants
1. **Fail-Closed Default**: Every unmatched Firestore path is denied (`read, write: if false`).
2. **Zero Hardcoded Privilege**: No admin email address is hardcoded in `firestore.rules`, client components, or seed files. Initial ownership is claimed once via `systemConfig/bootstrap` when the document does not yet exist, verified with `request.auth.token.email_verified == true`, and linked atomically via `existsAfter(...)` to an active `admin` record in `staffUsers`.
3. **Atomic Commercial RFQ Commit**: No `inquiry` can be created without simultaneous atomic creation (`existsAfter` / `getAfter`) of its sibling `rfqIdempotency/{sha256}`, `outbox/out_{inquiryId}`, and `syncJobs/job_{inquiryId}` documents in a single Firestore commit.
4. **Immutability & Temporal Integrity**: `createdAt`, `reference`, `idempotencyKey`, and `inquiryId` are immutable after creation; `createdAt` and `updatedAt` MUST equal `request.time`.
5. **PII & Staging Isolation**: `inquiries`, `outbox`, `syncJobs`, `rfqIdempotency`, `staffUsers`, and `auditLogs` are never publicly readable. `products` only expose `status == 'published'` records publicly; `rfqRateLimits` denies all direct client reads/writes.

## 2. The "Dirty Dozen" Adversarial Payloads (Must All Return PERMISSION_DENIED)
1. **Ghost Field Injection**: Creating an inquiry with extra key `isVerified: true` -> rejected by `hasOnly(...)`.
2. **Orphaned Inquiry**: Creating `inquiries/{id}` without sibling `rfqIdempotency/{hash}`, `outbox/out_{id}`, or `syncJobs/job_{id}` -> rejected by `existsAfter(...)`.
3. **Spoofed RFQ Reference**: Submitting `reference: "FAKE-123"` -> rejected by regex `^TEB-RFQ-[0-9]{8}-[A-F0-9]{6}$`.
4. **Client Timestamp Forgery**: Creating `inquiries/{id}` with a backdated `createdAt` != `request.time` -> rejected.
5. **Pre-Qualified Status Tampering**: Public create setting `status: "Qualified"` or non-empty `assignedTo` -> rejected.
6. **Public PII Scrape**: Unauthenticated `list` or `get` on `/inquiries` or `/outbox` -> rejected by `isSalesOrAdmin()`.
7. **Unverified Email Admin Spoof**: Auth token with `email_verified: false` attempting admin read/write -> rejected by `isSignedIn()`.
8. **Role Escalation**: `sales` user attempting `update` on `/siteSettings/main` or `/staffUsers/{id}` -> rejected by `isAdmin()`.
9. **Path ID Poisoning**: Creating document with 500-char ID or `/` / `.` characters -> rejected by `isValidId()`.
10. **Immutable Field Overwrite**: Updating `inquiries/{id}` while mutating `reference` or `idempotencyKey` -> rejected by `affectedKeys().hasOnly(...)` + equality guard.
11. **Duplicate Bootstrap Takeover**: Re-creating `/systemConfig/bootstrap` when it already exists -> rejected by `!exists(...)` create-only rule + `allow update: if false`.
12. **Audit Log Tampering**: Updating or deleting `/auditLogs/{logId}` -> rejected by `allow update, delete: if false`.
