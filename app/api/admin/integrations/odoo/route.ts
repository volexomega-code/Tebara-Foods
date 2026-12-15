import { NextRequest, NextResponse } from 'next/server';
import { getServerOdooConfig, isAllowedOdooEndpoint, syncInquiryToOdoo } from '@/lib/odoo-adapter';
import type { InquiryRecord } from '@/lib/types';

export async function GET() {
  const config = getServerOdooConfig();
  const endpointCheck = config.baseUrl
    ? isAllowedOdooEndpoint(config.baseUrl, config.allowedHosts)
    : { ok: false, reason: 'No Odoo base URL configured (expected while disabled).' };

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
  });
}

export async function POST(req: NextRequest) {
  let body: { action?: string } = {};
  try {
    body = (await req.json()) as { action?: string };
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  if (body.action !== 'dry_run_test_double') {
    return NextResponse.json(
      { error: 'Unsupported action. Live external ERP writes require explicit server configuration.' },
      { status: 400 }
    );
  }

  const sampleInquiry: InquiryRecord = {
    id: 'dry_run_sample',
    reference: 'TEB-RFQ-20260101-TEST',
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

  return NextResponse.json({ ok: true, result });
}
