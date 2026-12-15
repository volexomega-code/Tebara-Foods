import { z } from 'zod';
import type {
  InquiryRecord,
  InquiryStatus,
  InquiryType,
  Locale,
  PackagingChannel,
  ProductItem,
  ShortlistItem,
  StaffRole,
} from './types';

export const INQUIRY_STATUSES: InquiryStatus[] = [
  'New',
  'Contacted',
  'Qualified',
  'Quoted',
  'Won',
  'Lost',
];

export const INQUIRY_TYPES: InquiryType[] = [
  'horeca_supply',
  'retail_supply',
  'distribution',
  'export_inquiry',
  'specifications_samples',
  'general_inquiry',
];

export const rfqItemSchema = z.object({
  productId: z.string().min(1).max(128).regex(/^[a-zA-Z0-9_-]+$/),
  productSlug: z.string().min(1).max(128).regex(/^[a-z0-9-]+$/),
  variantId: z.string().min(1).max(128).regex(/^[a-zA-Z0-9_-]+$/).optional(),
  quantity: z.number().int().min(1).max(9999),
});

export const rfqSubmissionSchema = z.object({
  locale: z.enum(['en', 'ar']).default('en'),
  idempotencyKey: z.string().min(8).max(128).regex(/^[a-zA-Z0-9_-]+$/),
  honeypot: z.string().max(0, 'Spam check failed').optional().default(''),
  fullName: z.string().trim().min(2, 'Full name is required').max(120),
  company: z.string().trim().min(2, 'Company name is required').max(140),
  businessEmail: z.string().trim().email('Valid business email is required').max(160),
  phone: z.string().trim().max(40).optional().default(''),
  country: z.string().trim().min(2, 'Destination country is required').max(100),
  inquiryType: z.enum([
    'horeca_supply',
    'retail_supply',
    'distribution',
    'export_inquiry',
    'specifications_samples',
    'general_inquiry',
  ]),
  estimatedVolume: z.string().trim().max(160).optional().default(''),
  packagingPreference: z.string().trim().max(160).optional().default(''),
  orderFrequency: z.string().trim().max(100).optional().default(''),
  targetDeliveryDate: z.string().trim().max(40).optional().default(''),
  requirements: z
    .string()
    .trim()
    .min(10, 'Please describe your requirements (min 10 characters)')
    .max(3000),
  privacyAccepted: z.literal(true, {
    message: 'Privacy acknowledgment is required',
  }),
  items: z.array(rfqItemSchema).max(20).default([]),
});

export type RfqSubmissionInput = z.infer<typeof rfqSubmissionSchema>;

export function generateRfqReference(date: Date = new Date(), randomHex?: string): string {
  const yyyy = date.getUTCFullYear();
  const mm = String(date.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(date.getUTCDate()).padStart(2, '0');
  const suffix = (randomHex ?? Math.random().toString(16).slice(2, 6)).toUpperCase().slice(0, 6);
  return `TEB-RFQ-${yyyy}${mm}${dd}-${suffix}`;
}

export interface ProductFilterOptions {
  query?: string;
  cut?: string;
  channel?: string;
  siteMode: 'staging' | 'production';
}

export function getPublicVisibleProducts(
  products: ProductItem[],
  siteMode: 'staging' | 'production'
): ProductItem[] {
  return products.filter((p) => {
    if (p.status !== 'published') return false;
    if (siteMode === 'production' && p.approvalStatus !== 'verified') return false;
    return true;
  });
}

export function filterProducts(
  products: ProductItem[],
  options: ProductFilterOptions
): ProductItem[] {
  const visible = getPublicVisibleProducts(products, options.siteMode);
  const q = (options.query ?? '').trim().toLowerCase();
  const cut = (options.cut ?? '').trim().toLowerCase();
  const channel = (options.channel ?? '').trim().toLowerCase();

  return visible.filter((product) => {
    if (cut && cut !== 'all' && product.cutType.toLowerCase() !== cut) {
      return false;
    }
    if (
      channel &&
      channel !== 'all' &&
      !product.channels.includes(channel as PackagingChannel)
    ) {
      return false;
    }
    if (q) {
      const haystack = [
        product.name.en,
        product.name.ar,
        product.summary.en,
        product.summary.ar,
        product.cutType,
        ...product.channels,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

export function localizePath(pathname: string, targetLocale: Locale): string {
  const cleaned = pathname.startsWith('/') ? pathname : `/${pathname}`;
  if (cleaned === '/' || cleaned === '/en' || cleaned === '/ar') {
    return `/${targetLocale}`;
  }
  if (cleaned.startsWith('/en/')) {
    return `/${targetLocale}${cleaned.slice(3)}`;
  }
  if (cleaned.startsWith('/ar/')) {
    return `/${targetLocale}${cleaned.slice(3)}`;
  }
  return `/${targetLocale}${cleaned}`;
}

export function sanitizeShortlist(
  raw: unknown,
  validProductIds: Set<string>
): ShortlistItem[] {
  if (!Array.isArray(raw)) return [];
  const deduped = new Map<string, ShortlistItem>();

  for (const entry of raw) {
    if (!entry || typeof entry !== 'object') continue;
    const candidate = entry as Record<string, unknown>;
    const productId = typeof candidate.productId === 'string' ? candidate.productId : '';
    const productSlug = typeof candidate.productSlug === 'string' ? candidate.productSlug : '';
    const variantId =
      typeof candidate.variantId === 'string' && candidate.variantId.length > 0
        ? candidate.variantId.slice(0, 128)
        : undefined;
    const qtyRaw = typeof candidate.quantity === 'number' ? candidate.quantity : 1;
    const quantity = Math.max(1, Math.min(9999, Math.floor(qtyRaw)));

    if (!productId || !productSlug || !validProductIds.has(productId)) continue;
    const key = `${productId}::${variantId ?? ''}`;
    deduped.set(key, {
      productId,
      productSlug,
      ...(variantId ? { variantId } : {}),
      quantity,
    });
    if (deduped.size >= 20) break;
  }

  return Array.from(deduped.values());
}

export function escapeCsvCell(value: unknown): string {
  let text = value === null || value === undefined ? '' : String(value);
  text = text.replace(/\r?\n/g, ' ').trim();
  if (/^[=+\-@\t\r]/.test(text)) {
    text = `'${text}`;
  }
  if (text.includes('"') || text.includes(',') || text.includes('\n')) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

export function exportInquiriesToCsv(inquiries: InquiryRecord[]): string {
  const headers = [
    'Reference',
    'Status',
    'Created At',
    'Company',
    'Full Name',
    'Business Email',
    'Phone',
    'Country',
    'Inquiry Type',
    'Estimated Volume',
    'Packaging Preference',
    'Selected SKUs',
    'Assigned To',
    'Requirements',
  ];

  const rows = inquiries.map((inq) => [
    inq.reference,
    inq.status,
    inq.createdAt,
    inq.company,
    inq.fullName,
    inq.businessEmail,
    inq.phone,
    inq.country,
    inq.inquiryType,
    inq.estimatedVolume,
    inq.packagingPreference,
    inq.items.map((i) => `${i.productSlug} x${i.quantity}`).join('; '),
    inq.assignedTo,
    inq.requirements,
  ]);

  return [headers, ...rows]
    .map((row) => row.map((cell) => escapeCsvCell(cell)).join(','))
    .join('\r\n');
}

export type AdminCapability =
  | 'manage_inquiries'
  | 'manage_catalog'
  | 'manage_settings'
  | 'manage_staff'
  | 'manage_integrations'
  | 'view_audit_log'
  | 'export_csv';

const ROLE_CAPABILITIES: Record<StaffRole, AdminCapability[]> = {
  admin: [
    'manage_inquiries',
    'manage_catalog',
    'manage_settings',
    'manage_staff',
    'manage_integrations',
    'view_audit_log',
    'export_csv',
  ],
  editor: ['manage_catalog'],
  sales: ['manage_inquiries', 'export_csv'],
};

export function canRolePerform(role: StaffRole | null, capability: AdminCapability): boolean {
  if (!role) return false;
  return ROLE_CAPABILITIES[role].includes(capability);
}
