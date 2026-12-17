import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  canRolePerform,
  escapeCsvCell,
  exportInquiriesToCsv,
  filterProducts,
  generateRfqReference,
  localizePath,
  normalizeSearchText,
  productSaveSchema,
  rfqSubmissionSchema,
  sanitizeShortlist,
  toStaffDocId,
} from './domain.ts';
import { isAllowedOdooEndpoint, syncInquiryToOdoo } from './odoo-adapter.ts';
import { SEED_PRODUCTS } from './seed-data.ts';
import type { InquiryRecord } from './types.ts';

const ROOT = process.cwd();

test('24-product canonical catalog integrity, unique keys, and real disk assets', () => {
  assert.equal(SEED_PRODUCTS.length, 24);

  const ids = new Set(SEED_PRODUCTS.map((p) => p.id));
  const slugs = new Set(SEED_PRODUCTS.map((p) => p.slug));
  const images = new Set(SEED_PRODUCTS.map((p) => p.imageUrl));
  assert.equal(ids.size, 24, 'All 24 products must have unique IDs');
  assert.equal(slugs.size, 24, 'All 24 products must have unique slugs');
  assert.equal(images.size, 24, 'All 24 products must map 1-to-1 to unique packshots');

  const counts = SEED_PRODUCTS.reduce<Record<string, number>>((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
  }, {});
  assert.equal(counts.Fries, 12);
  assert.equal(counts.Wedges, 4);
  assert.equal(counts.Slices, 4);
  assert.equal(counts['Potato Specialties'], 4);

  for (const product of SEED_PRODUCTS) {
    assert.ok(product.imageUrl.startsWith('/images/products/'), `Unexpected path: ${product.imageUrl}`);
    const diskPath = path.join(ROOT, 'public', product.imageUrl.replace(/^\//, ''));
    assert.equal(fs.existsSync(diskPath), true, `Missing product image on disk: ${diskPath}`);
    assert.ok(fs.statSync(diskPath).size > 5000, `Corrupt or empty image: ${diskPath}`);

    for (const relId of product.relatedProductIds) {
      assert.equal(ids.has(relId), true, `Invalid relatedProductId ${relId} on ${product.slug}`);
      assert.notEqual(relId, product.id, `Self-referencing relatedProductId on ${product.slug}`);
    }

    const parsed = productSaveSchema.safeParse(product);
    assert.equal(parsed.success, true, `Product schema validation failed for ${product.slug}`);

    const combinedText = `${product.description.en} ${product.summary.en} ${product.packagingNote.en}`;
    assert.equal(/\$\d|EGP|USD|\d+\s?°C|\b180\b|\bkcal\b/i.test(combinedText), false);
    assert.ok(
      product.packagingNote.en.includes('2.5 kg'),
      `Missing explicit 2.5 kg unverified artwork disclosure on ${product.slug}`
    );
  }
});

test('filterProducts supports multi-facet filtering and EN/AR synonym search', () => {
  const stagingVisible = filterProducts(SEED_PRODUCTS, { siteMode: 'staging' });
  assert.equal(stagingVisible.length, 24);

  const prodVisible = filterProducts(SEED_PRODUCTS, { siteMode: 'production' });
  assert.equal(prodVisible.length, 0);

  // Category & Skin-On combined
  const skinOnWedges = filterProducts(SEED_PRODUCTS, {
    siteMode: 'staging',
    category: 'Wedges',
    skinOn: 'skin-on',
  });
  assert.equal(skinOnWedges.length, 2);
  assert.ok(skinOnWedges.every((p) => p.skinOn && p.category === 'Wedges'));

  // Cut Type
  const scoopCuts = filterProducts(SEED_PRODUCTS, {
    siteMode: 'staging',
    cut: 'scoop-cut',
  });
  assert.equal(scoopCuts.length, 2);

  // Attribute
  const blanched = filterProducts(SEED_PRODUCTS, {
    siteMode: 'staging',
    attribute: 'blanched',
  });
  assert.ok(blanched.length >= 1);

  // Accent-insensitive & synonym search (EN & AR)
  const rissoleesEn = filterProducts(SEED_PRODUCTS, {
    siteMode: 'staging',
    query: 'rissolées',
  });
  assert.ok(rissoleesEn.some((p) => p.slug === 'potato-rissolees'));

  const rissoleesAr = filterProducts(SEED_PRODUCTS, {
    siteMode: 'staging',
    query: 'ريزولي',
  });
  assert.ok(rissoleesAr.some((p) => p.slug === 'potato-rissolees'));

  const skinOnAr = filterProducts(SEED_PRODUCTS, {
    siteMode: 'staging',
    query: 'بقشرها',
  });
  assert.ok(skinOnAr.length >= 6 && skinOnAr.every((p) => p.skinOn));

  const chipsSynonym = filterProducts(SEED_PRODUCTS, {
    siteMode: 'staging',
    query: 'chips',
  });
  assert.ok(chipsSynonym.length >= 12);

  assert.equal(normalizeSearchText('Rissolées أإآ ى ة'), 'rissolees ااا ي ه');
});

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
    requirements: 'Looking for straight cut French fries spec sheet and HoReCa bulk case info.',
    privacyAccepted: true,
    items: [
      {
        productId: 'prod-straight-cut-french-fries',
        productSlug: 'straight-cut-french-fries',
        quantity: 2,
      },
    ],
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
      {
        productId: 'prod-straight-cut-french-fries',
        productSlug: 'straight-cut-french-fries',
        quantity: 3,
      },
      { productId: 'unknown-id', productSlug: 'fake', quantity: 1 },
    ],
    validIds
  );
  assert.equal(cleaned.length, 1);
  assert.equal(cleaned[0].quantity, 3);
});
