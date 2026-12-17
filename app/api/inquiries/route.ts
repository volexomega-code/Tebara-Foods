import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { generateRfqReference, rfqSubmissionSchema } from '@/lib/domain';
import { commitWrites, FirestoreCommitError } from '@/lib/firestore-rest';
import { getServerOdooConfig } from '@/lib/odoo-adapter';

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 15;
const ipHits = new Map<string, { count: number; resetAt: number }>();
const idempotencyReceipts = new Map<
  string,
  { inquiryId: string; reference: string; createdAt: number }
>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const existing = ipHits.get(ip);
  if (!existing || existing.resetAt <= now) {
    ipHits.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (existing.count >= RATE_LIMIT_MAX) return false;
  existing.count += 1;
  return true;
}

function sha256Hex(value: string): string {
  return crypto.createHash('sha256').update(value).digest('hex');
}

export async function POST(req: NextRequest) {
  const origin = req.headers.get('origin');
  const host = req.headers.get('host');
  if (origin && host) {
    try {
      const originHost = new URL(origin).host;
      if (originHost !== host && !originHost.startsWith('localhost')) {
        return NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 });
      }
    } catch {
      return NextResponse.json({ error: 'Invalid origin header.' }, { status: 403 });
    }
  }

  const forwarded = req.headers.get('x-forwarded-for') || '127.0.0.1';
  const ip = forwarded.split(',')[0].trim();
  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: 'Too many inquiry requests. Please wait a minute before retrying.' },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request payload.' }, { status: 400 });
  }

  const parsed = rfqSubmissionSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      {
        error: firstIssue?.message || 'Validation failed. Please check all required fields.',
        field: firstIssue?.path.join('.') || undefined,
      },
      { status: 400 }
    );
  }

  const input = parsed.data;
  const idempotencyHash = sha256Hex(input.idempotencyKey);
  const odooConfig = getServerOdooConfig();

  const cached = idempotencyReceipts.get(idempotencyHash);
  if (cached) {
    return NextResponse.json(
      {
        ok: true,
        duplicate: true,
        inquiryId: cached.inquiryId,
        reference: cached.reference,
        notificationNote:
          'Duplicate submission detected by idempotency key; returning original RFQ reference.',
        odooStatus: odooConfig.mode,
      },
      { status: 200 }
    );
  }

  const deterministicHex = idempotencyHash.slice(0, 6).toUpperCase();
  const reference = generateRfqReference(new Date(), deterministicHex);
  const inquiryId = `inq_${idempotencyHash.slice(0, 20)}`;

  const smtpConfigured = Boolean(process.env.SMTP_HOST && process.env.SMTP_FROM);
  const notificationNote = smtpConfigured
    ? 'Queued for configured SMTP notification dispatch.'
    : 'Queued in Firestore outbox (SMTP delivery pending production configuration).';

  try {
    await commitWrites([
      {
        docPath: `rfqIdempotency/${idempotencyHash}`,
        existsPrecondition: false,
        data: {
          inquiryId,
          reference,
        },
        serverTimestampFields: ['createdAt'],
      },
      {
        docPath: `inquiries/${inquiryId}`,
        existsPrecondition: false,
        data: {
          reference,
          idempotencyKey: input.idempotencyKey,
          idempotencyHash,
          locale: input.locale,
          fullName: input.fullName,
          company: input.company,
          businessEmail: input.businessEmail,
          phone: input.phone,
          country: input.country,
          inquiryType: input.inquiryType,
          estimatedVolume: input.estimatedVolume,
          packagingPreference: input.packagingPreference,
          orderFrequency: input.orderFrequency,
          targetDeliveryDate: input.targetDeliveryDate,
          requirements: input.requirements,
          privacyAccepted: true,
          items: input.items,
          status: 'New',
          assignedTo: '',
          notes: [],
        },
        serverTimestampFields: ['createdAt', 'updatedAt'],
      },
      {
        docPath: `outbox/out_${inquiryId}`,
        existsPrecondition: false,
        data: {
          inquiryId,
          inquiryReference: reference,
          channel: 'email',
          status: 'pending',
          attempts: 0,
          lastError: notificationNote.slice(0, 400),
        },
        serverTimestampFields: ['createdAt', 'updatedAt'],
      },
      {
        docPath: `syncJobs/job_${inquiryId}`,
        existsPrecondition: false,
        data: {
          inquiryId,
          inquiryReference: reference,
          target: 'odoo_crm',
          status: odooConfig.enabled ? 'queued' : 'disabled',
          externalId: '',
          attempts: 0,
          lastMessage: odooConfig.enabled
            ? 'Queued for Odoo CRM synchronization.'
            : 'Odoo CRM synchronization disabled by default.',
        },
        serverTimestampFields: ['createdAt', 'updatedAt'],
      },
    ]);
  } catch (err) {
    if (
      err instanceof FirestoreCommitError &&
      (err.status === 409 || err.code === 'ALREADY_EXISTS' || err.message.includes('ALREADY_EXISTS'))
    ) {
      idempotencyReceipts.set(idempotencyHash, {
        inquiryId,
        reference,
        createdAt: Date.now(),
      });
      return NextResponse.json(
        {
          ok: true,
          duplicate: true,
          inquiryId,
          reference,
          notificationNote:
            'Duplicate submission detected by durable idempotency key; returning original RFQ reference.',
          odooStatus: odooConfig.mode,
        },
        { status: 200 }
      );
    }

    const detail = err instanceof Error ? err.message : 'Unable to persist commercial inquiry.';
    return NextResponse.json({ error: detail }, { status: 500 });
  }

  idempotencyReceipts.set(idempotencyHash, {
    inquiryId,
    reference,
    createdAt: Date.now(),
  });

  return NextResponse.json(
    {
      ok: true,
      duplicate: false,
      inquiryId,
      reference,
      notificationNote,
      odooStatus: odooConfig.mode,
    },
    { status: 201 }
  );
}
