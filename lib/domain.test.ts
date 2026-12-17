import test from 'node:test';
import assert from 'node:assert/strict';
import {
  canRolePerform,
  escapeCsvCell,
  exportInquiriesToCsv,
  filterProducts,
  generateRfqReference,
  localizePath,
  rfqSubmissionSchema,
  sanitizeShortlist,
  toStaffDocId,
} from './domain.ts';
import { isAllowedOdooEndpoint, syncInquiryToOdoo } from './odoo-adapter.ts';
import { SEED_PRODUCTS } from './seed-data.ts';
import type { InquiryRecord } from './types.ts';

test('RFQ schema accepts valid B2B payload and rejects spam honeypot', () => {
  const valid = rfqSubmissionSchema.safeParse({
    locale: 'en',
    idempotencyKey: 'idem_123456789',
    honeypot: '',
    fullName: 'Karim Hassan',
    company: 'Delta Hospitality Group',
    businessEmail: 'buyer@deltahospitality.example',
    country: 'Egypt',
    inquiryType: 'horeca_supply',
    requirements: 'Looking for 9mm straight cut fries spec sheet and HoReCa bulk case info.',
    privacyAccepted: true,
    items: [{ productId: 'prod-straight-cut-fries', productSlug: 'straight-cut-fries', quantity: 2 }],
  });
  assert.equal(valid.success, true);

  const spam = rfqSubmissionSchema.safeParse({
    locale: 'en',
    idempotencyKey: 'idem_987654321',
    honeypot: 'http://spam.example',
    fullName: 'Bot User',
    company: 'Spam Corp',
    businessEmail: 'bot@spam.example',
    country: 'Nowhere',
    inquiryType: 'general_inquiry',
    requirements: 'Spam submission with filled honeypot field.',
    privacyAccepted: true,
  });
  assert.equal(spam.success, false);
});

test('filterProducts enforces staging vs production approval honesty gate', () => {
  const stagingVisible = filterProducts(SEED_PRODUCTS, { siteMode: 'staging' });
  assert.equal(stagingVisible.length, 4);

  const crinkleOnly = filterProducts(SEED_PRODUCTS, {
    siteMode: 'staging',
    cut: 'crinkle-cut',
  });
  assert.equal(crinkleOnly.length, 1);
  assert.equal(crinkleOnly[0].slug, 'crinkle-cut-fries');

  const prodVisible = filterProducts(SEED_PRODUCTS, { siteMode: 'production' });
  assert.equal(prodVisible.length, 0);
});

test('CSV export neutralizes spreadsheet formula injection', () => {
  assert.equal(escapeCsvCell('=CMD()'), "'=CMD()");
  assert.equal(escapeCsvCell('+123'), "'+123");
  assert.equal(escapeCsvCell('@SUM(A1:A2)'), "'@SUM(A1:A2)");

  const ref = generateRfqReference(new Date('2026-02-01T00:00:00Z'), 'ABCD00');
  assert.match(ref, /^TEB-RFQ-20260201-[A-F0-9]{6}$/);

  const sample: InquiryRecord = {
    id: 'inq1',
    reference: ref,
    idempotencyKey: 'idem_12345678',
    locale: 'en',
    fullName: '=HYPERLINK("http://evil")',
    company: 'Safe, Co.',
    businessEmail: 'buyer@safe.example',
    phone: '',
    country: 'UAE',
    inquiryType: 'export_inquiry',
    estimatedVolume: '1 container',
    packagingPreference: '',
    orderFrequency: '',
    targetDeliveryDate: '',
    requirements: 'Need export documentation',
    privacyAccepted: true,
    items: [],
    status: 'New',
    assignedTo: '',
    notes: [],
    createdAt: '2026-02-01T00:00:00.000Z',
    updatedAt: '2026-02-01T00:00:00.000Z',
  };
  const csv = exportInquiriesToCsv([sample]);
  assert.ok(csv.includes('TEB-RFQ-20260201-ABCD00'));
  assert.ok(csv.includes('"\'=HYPERLINK(""http://evil"")"'));
  assert.ok(csv.includes('"Safe, Co."'));
});

test('toStaffDocId normalizes staff email addresses deterministically', () => {
  assert.equal(toStaffDocId('Ops.Lead+Egypt@TebaraFoods.com'), 'ops_lead_egypt_tebarafoods_com');
});

test('RBAC role permissions enforce least privilege', () => {
  assert.equal(canRolePerform('admin', 'manage_staff'), true);
  assert.equal(canRolePerform('editor', 'manage_catalog'), true);
  assert.equal(canRolePerform('editor', 'manage_inquiries'), false);
  assert.equal(canRolePerform('sales', 'manage_inquiries'), true);
  assert.equal(canRolePerform('sales', 'manage_settings'), false);
  assert.equal(canRolePerform(null, 'manage_catalog'), false);
});

test('Odoo host allowlist blocks SSRF private/loopback/HTTP targets', () => {
  assert.equal(isAllowedOdooEndpoint('http://erp.tebarafoods.com', ['erp.tebarafoods.com']).ok, false);
  assert.equal(isAllowedOdooEndpoint('https://127.0.0.1/api', ['127.0.0.1']).ok, false);
  assert.equal(isAllowedOdooEndpoint('https://169.254.169.254/latest', ['169.254.169.254']).ok, false);
  assert.equal(isAllowedOdooEndpoint('https://untrusted.example.com', ['erp.tebarafoods.com']).ok, false);
  assert.equal(isAllowedOdooEndpoint('https://erp.tebarafoods.com', ['erp.tebarafoods.com']).ok, true);
});

test('Odoo adapter stays disabled by default and syncs cleanly with test double', async () => {
  const sample: InquiryRecord = {
    id: 'inq2',
    reference: 'TEB-RFQ-20260201-123400',
    idempotencyKey: 'idem_12345678',
    locale: 'en',
    fullName: 'Buyer',
    company: 'Example Foodservice',
    businessEmail: 'buyer@example.com',
    phone: '',
    country: 'KSA',
    inquiryType: 'horeca_supply',
    estimatedVolume: '',
    packagingPreference: '',
    orderFrequency: '',
    targetDeliveryDate: '',
    requirements: 'Testing Odoo adapter behavior',
    privacyAccepted: true,
    items: [],
    status: 'New',
    assignedTo: '',
    notes: [],
    createdAt: '2026-02-01T00:00:00.000Z',
    updatedAt: '2026-02-01T00:00:00.000Z',
  };

  const disabled = await syncInquiryToOdoo(sample, {
    enabled: false,
    mode: 'disabled',
    version: '19',
    baseUrl: '',
    database: '',
    apiKeyPresent: false,
    allowedHosts: [],
  });
  assert.equal(disabled.synced, false);
  assert.equal(disabled.mode, 'disabled');

  const dryRun = await syncInquiryToOdoo(sample, {
    enabled: true,
    mode: 'test_double',
    version: '19',
    baseUrl: '',
    database: '',
    apiKeyPresent: false,
    allowedHosts: [],
  });
  assert.equal(dryRun.synced, true);
  assert.equal(dryRun.mode, 'test_double');
});

test('localizePath preserves sub-routes across EN and AR and shortlist strips unknown items', () => {
  assert.equal(localizePath('/en/products/crinkle-cut-fries', 'ar'), '/ar/products/crinkle-cut-fries');
  assert.equal(localizePath('/ar/contact', 'en'), '/en/contact');

  const validIds = new Set(SEED_PRODUCTS.map((p) => p.id));
  const cleaned = sanitizeShortlist(
    [
      { productId: 'prod-straight-cut-fries', productSlug: 'straight-cut-fries', quantity: 3 },
      { productId: 'unknown-id', productSlug: 'fake', quantity: 1 },
    ],
    validIds
  );
  assert.equal(cleaned.length, 1);
  assert.equal(cleaned[0].quantity, 3);
});
