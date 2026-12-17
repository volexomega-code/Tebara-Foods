import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { getServerOdooConfig, isAllowedOdooEndpoint, syncInquiryToOdoo } from '@/lib/odoo-adapter';
import { commitWrites, getDocument, listCollection } from '@/lib/firestore-rest';
import { requireStaffCapability } from '@/lib/server-auth';
import type { InquiryRecord, SyncJobRecord } from '@/lib/types';

export async function GET(req: NextRequest) {
  const authz = await requireStaffCapability(req, 'manage_integrations');
  if (!authz.ok) return authz.response;

  const config = getServerOdooConfig();
  const endpointCheck = config.baseUrl
    ? isAllowedOdooEndpoint(config.baseUrl, config.allowedHosts)
    : { ok: false, reason: 'No Odoo base URL configured (expected while disabled).' };

  let syncJobs: SyncJobRecord[] = [];
  try {
    syncJobs = await listCollection<SyncJobRecord>('syncJobs', {
      pageSize: 30,
      bearerToken: authz.user.idToken,
    });
  } catch {
    syncJobs = [];
  }

  return NextResponse.json({
    enabled: config.enabled,
    mode: config.mode,
    version: config.version,
    baseUrlConfigured: Boolean(config.baseUrl),
    databaseConfigured: Boolean(config.database),
    apiKeyConfigured: config.apiKeyPresent,
    allowedHostsCount: config.allowedHosts.length,
    endpointPolicyOk: endpointCheck.ok,
    endpointPolicyMessage: endpointCheck.ok
      ? `Allowlisted HTTPS host verified (${endpointCheck.hostname})`
      : endpointCheck.reason,
    blockers: [
      !config.enabled ? 'ODOO_ENABLED is false (disabled by default until client authorizes live ERP sync).' : null,
      !config.baseUrl ? 'Confirm production Odoo instance URL and add host to ODOO_ALLOWED_HOSTS.' : null,
      !config.apiKeyPresent ? 'Provision least-privilege crm.lead API key in server-only ODOO_API_KEY.' : null,
    ].filter(Boolean),
    syncJobs,
  });
}

export async function POST(req: NextRequest) {
  const authz = await requireStaffCapability(req, 'manage_integrations');
  if (!authz.ok) return authz.response;

  let body: { action?: string; jobId?: string } = {};
  try {
    body = (await req.json()) as { action?: string; jobId?: string };
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  if (body.action === 'run_job' && body.jobId) {
    const cleanJobId = body.jobId.trim();
    if (!/^[a-zA-Z0-9_-]{4,128}$/.test(cleanJobId)) {
      return NextResponse.json({ error: 'Invalid sync job ID.' }, { status: 400 });
    }
    const job = await getDocument<SyncJobRecord>(`syncJobs/${cleanJobId}`, authz.user.idToken);
    if (!job) {
      return NextResponse.json({ error: 'Sync job not found.' }, { status: 404 });
    }
    const inquiry = await getDocument<InquiryRecord>(
      `inquiries/${job.inquiryId}`,
      authz.user.idToken
    );
    if (!inquiry) {
      return NextResponse.json({ error: 'Coupled inquiry record not found.' }, { status: 404 });
    }

    const result = await syncInquiryToOdoo(inquiry, getServerOdooConfig());
    const nextStatus =
      result.mode === 'disabled'
        ? 'disabled'
        : result.mode === 'test_double' && result.synced
        ? 'test_double_synced'
        : result.synced
        ? 'synced'
        : 'failed';

    const logId = `aud_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`;
    await commitWrites(
      [
        {
          docPath: `syncJobs/${cleanJobId}`,
          existsPrecondition: true,
          data: {
            status: nextStatus,
            externalId: (result.externalId ?? '').slice(0, 128),
            attempts: (job.attempts ?? 0) + 1,
            lastMessage: result.message.slice(0, 400),
          },
          updateMaskFields: ['status', 'externalId', 'attempts', 'lastMessage', 'updatedAt'],
          serverTimestampFields: ['updatedAt'],
        },
        {
          docPath: `auditLogs/${logId}`,
          existsPrecondition: false,
          data: {
            actorEmail: authz.user.email,
            actorRole: authz.role,
            action: 'ODOO_SYNC_JOB_EXECUTED',
            entityType: 'syncJob',
            entityId: cleanJobId,
            summary: `Executed Odoo sync job for ${inquiry.reference} -> ${nextStatus}`,
          },
          serverTimestampFields: ['createdAt'],
        },
      ],
      authz.user.idToken
    );

    return NextResponse.json({ ok: true, status: nextStatus, result });
  }

  if (body.action !== 'dry_run_test_double') {
    return NextResponse.json(
      { error: 'Unsupported action. Live external ERP writes require explicit server configuration.' },
      { status: 400 }
    );
  }

  const sampleInquiry: InquiryRecord = {
    id: 'dry_run_sample',
    reference: 'TEB-RFQ-20260101-TEST01',
    idempotencyKey: 'dry-run-idem-0001',
    locale: 'en',
    fullName: 'Dry Run Test Buyer',
    company: 'Tebara Staging Verification Co.',
    businessEmail: 'verification@example.com',
    phone: '',
    country: 'Egypt',
    inquiryType: 'horeca_supply',
    estimatedVolume: '10 pallets',
    packagingPreference: 'HoReCa concept',
    orderFrequency: 'Monthly',
    targetDeliveryDate: '',
    requirements: 'Dry-run verification of Odoo crm.lead payload mapping without external writes.',
    privacyAccepted: true,
    items: [{ productId: 'prod-straight-cut-fries', productSlug: 'straight-cut-fries', quantity: 5 }],
    status: 'New',
    assignedTo: '',
    notes: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  const result = await syncInquiryToOdoo(sampleInquiry, {
    ...getServerOdooConfig(),
    enabled: true,
    mode: 'test_double',
  });

  const logId = `aud_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`;
  await commitWrites(
    [
      {
        docPath: `auditLogs/${logId}`,
        existsPrecondition: false,
        data: {
          actorEmail: authz.user.email,
          actorRole: authz.role,
          action: 'ODOO_DRY_RUN_TESTED',
          entityType: 'integration',
          entityId: 'odoo_crm',
          summary: `Executed Odoo test-double payload validation (${result.externalId ?? 'preview'})`,
        },
        serverTimestampFields: ['createdAt'],
      },
    ],
    authz.user.idToken
  );

  return NextResponse.json({ ok: true, result });
}
