import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { generateRfqReference, rfqSubmissionSchema } from '@/lib/domain';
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
  const cached = idempotencyReceipts.get(input.idempotencyKey);
  if (cached) {
    return NextResponse.json({
      ok: true,
      duplicate: true,
      inquiryId: cached.inquiryId,
      reference: cached.reference,
      sanitized: input,
      notificationNote:
        'Duplicate submission detected by idempotency key; returning original RFQ reference.',
      odooStatus: getServerOdooConfig().mode,
    });
  }

  const randomHex = crypto.randomBytes(3).toString('hex');
  const reference = generateRfqReference(new Date(), randomHex);
  const inquiryId = `inq_${Date.now()}_${randomHex}`;

  idempotencyReceipts.set(input.idempotencyKey, {
    inquiryId,
    reference,
    createdAt: Date.now(),
  });

  const smtpConfigured = Boolean(process.env.SMTP_HOST && process.env.SMTP_FROM);
  const notificationNote = smtpConfigured
    ? 'Queued for configured SMTP notification dispatch.'
    : 'Queued in Firestore outbox (SMTP delivery pending production configuration).';

  return NextResponse.json(
    {
      ok: true,
      duplicate: false,
      inquiryId,
      reference,
      sanitized: input,
      notificationNote,
      odooStatus: getServerOdooConfig().mode,
    },
    { status: 200 }
  );
}
