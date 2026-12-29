import { z } from 'zod';
import type {
  InquiryRecord,
  InquiryStatus,
  InquiryType,
  Locale,
  PackagingChannel,
  ProductAttribute,
  ProductCategory,
  ProductCutType,
  ProductFamily,
  ProductItem,
  ShortlistItem,
  StaffRole,
} from './types';

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Fries',
  'Wedges',
  'Slices',
  'Potato Specialties',
];

export const PRODUCT_FAMILIES: ProductFamily[] = [
  'classic-french-fries',
  'crinkle-cut-fries',
  'shoestring-fries',
  'steak-fries',
  'steakhouse-fries',
  'dipper-fries',
  'potato-wedges',
  'potato-slices',
  'potato-specialties',
];

export const PRODUCT_CUT_TYPES: ProductCutType[] = [
  'straight-cut',
  'classic-cut',
  'crinkle-cut',
  'thin-cut',
  'thick-cut',
  'wide-cut',
  'scoop-cut',
  'wedge-cut',
  'round-cut',
  'diced-cut',
  'cubed-cut',
  'whole-potatoes',
];

export const PRODUCT_ATTRIBUTES: ProductAttribute[] = [
  'frozen',
  'skin-on',
  'peeled',
  'blanched',
  'ridged',
  'scoop-shape',
  'specialty-bite',
];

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
  unit: z.enum(['kg','bags','cases','confirm']).optional(),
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

export const productSaveSchema = z.object({
  id: z.string().min(2).max(128).regex(/^[a-zA-Z0-9_-]+$/),
  slug: z.string().min(2).max(128).regex(/^[a-z0-9-]+$/),
  primaryCategory: z.literal('Frozen Potatoes').default('Frozen Potatoes'),
  category: z.enum(['Fries', 'Wedges', 'Slices', 'Potato Specialties']).default('Fries'),
  family: z.enum([
    'classic-french-fries',
    'crinkle-cut-fries',
    'shoestring-fries',
    'steak-fries',
    'steakhouse-fries',
    'dipper-fries',
    'potato-wedges',
    'potato-slices',
    'potato-specialties',
  ]),
  cutType: z.enum([
    'classic-cut',
    'straight-cut',
    'crinkle-cut',
    'thin-cut',
    'thick-cut',
    'wide-cut',
    'scoop-cut',
    'wedge-cut',
    'round-cut',
    'diced-cut',
    'cubed-cut',
    'whole-potatoes',
  ]),
  skinOn: z.boolean().default(false),
  attributes: z
    .array(
      z.enum([
        'frozen',
        'skin-on',
        'peeled',
        'blanched',
        'ridged',
        'scoop-shape',
        'specialty-bite',
      ])
    )
    .min(1)
    .max(8)
    .default(['frozen']),
  status: z.enum(['draft', 'review', 'published', 'archived']),
  approvalStatus: z.enum(['staging_concept', 'verified']),
  name: z.object({
    en: z.string().trim().min(2).max(160),
    ar: z.string().trim().min(2).max(160),
  }),
  summary: z.object({
    en: z.string().trim().max(600),
    ar: z.string().trim().max(600),
  }),
  description: z.object({
    en: z.string().trim().max(2400).default(''),
    ar: z.string().trim().max(2400).default(''),
  }),
  imageUrl: z.string().trim().max(400).default(''),
  imagePending: z.boolean().optional(),
  imageAlt: z.object({
    en: z.string().trim().max(240).default('Frozen potato product visual'),
    ar: z.string().trim().max(240).default('صورة منتج بطاطس مجمدة'),
  }),
  gallery: z
    .array(
      z.object({
        url: z.string().trim().min(1).max(400),
        alt: z.object({
          en: z.string().trim().max(240),
          ar: z.string().trim().max(240),
        }),
      })
    )
    .max(10)
    .default([]),
  channels: z.array(z.enum(['horeca', 'retail', 'distribution', 'export'])).min(1).max(4),
  culinaryApplications: z
    .object({
      en: z.array(z.string().trim().max(160)).max(6).default([]),
      ar: z.array(z.string().trim().max(160)).max(6).default([]),
    })
    .default({ en: [], ar: [] }),
  packagingNote: z.object({
    en: z.string().trim().max(600).default(''),
    ar: z.string().trim().max(600).default(''),
  }),
  specifications: z
    .array(
      z.object({
        label: z.object({ en: z.string().trim().max(120), ar: z.string().trim().max(120) }),
        value: z.object({ en: z.string().trim().max(240), ar: z.string().trim().max(240) }),
      })
    )
    .max(20)
    .default([]),
  variants: z
    .array(
      z.object({
        id: z.string().min(1).max(128).regex(/^[a-zA-Z0-9_-]+$/),
        code: z.string().trim().min(1).max(60),
        label: z.object({ en: z.string().trim().max(140), ar: z.string().trim().max(140) }),
        channel: z.enum(['horeca', 'retail', 'distribution', 'export']),
        packConcept: z.object({ en: z.string().trim().max(300), ar: z.string().trim().max(300) }),
        approvalStatus: z.enum(['staging_concept', 'verified']),
      })
    )
    .max(12)
    .default([]),
  relatedProductIds: z.array(z.string().min(1).max(128)).max(6).default([]),
  searchKeywords: z.array(z.string().trim().max(80)).max(24).optional(),
  sku: z.string().trim().max(64).optional(),
  odooProductId: z.string().trim().max(64).optional(),
});

export const siteSettingsSchema = z.object({
  siteMode: z.enum(['staging', 'production']),
  verifiedEmail: z.string().trim().max(160).default(''),
  verifiedHrEmail: z.string().trim().max(160).default(''),
  verifiedPhone: z.string().trim().max(40).default(''),
  verifiedPhoneSecondary: z.string().trim().max(40).default(''),
  verifiedWhatsapp: z.string().trim().max(40).default(''),
  verifiedAddressEn: z.string().trim().max(240).default(''),
  verifiedAddressAr: z.string().trim().max(240).default(''),
  privateLabelEnabled: z.boolean().default(false),
  tollProcessingEnabled: z.boolean().default(false),
  coldStorageEnabled: z.boolean().default(false),
  careersEnabled: z.boolean().default(false),
  odooEnabled: z.boolean().default(false),
});

export const staffInviteSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(160),
  displayName: z.string().trim().min(2).max(120),
  role: z.enum(['admin', 'editor', 'sales']),
});

export const inquiryPatchSchema = z.object({
  id: z.string().min(4).max(128).regex(/^[a-zA-Z0-9_-]+$/),
  status: z.enum(['New', 'Contacted', 'Qualified', 'Quoted', 'Won', 'Lost']).optional(),
  assignedTo: z.string().trim().max(160).optional(),
  noteText: z.string().trim().min(1).max(1000).optional(),
});

export function toStaffDocId(email: string): string {
  return email.trim().toLowerCase().replace(/[^a-z0-9]/g, '_');
}

export function generateRfqReference(date: Date = new Date(), randomHex?: string): string {
  const yyyy = date.getUTCFullYear();
  const mm = String(date.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(date.getUTCDate()).padStart(2, '0');
  const rawHex = (randomHex ?? Math.random().toString(16).slice(2, 8)).replace(/[^a-fA-F0-9]/g, '');
  const suffix = rawHex.toUpperCase().padEnd(6, '0').slice(0, 6);
  return `TEB-RFQ-${yyyy}${mm}${dd}-${suffix}`;
}

export interface ProductFilterOptions {
  query?: string;
  category?: string;
  family?: string;
  cut?: string;
  skinOn?: string; // 'all' | 'skin-on' | 'peeled'
  attribute?: string;
  channel?: string;
  siteMode: 'staging' | 'production';
}

export function normalizeSearchText(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // strip Latin accents (e.g. rissolées -> rissolees)
    .replace(/[\u064B-\u065F\u0670]/g, '') // strip Arabic diacritics
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[-_/]+/g, ' ')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

const SYNONYM_EQUIVALENTS: Array<[string, string[]]> = [
  ['fries', ['french fries', 'chips', 'بطاطس مقليه', 'اصابع', 'صوابع']],
  ['crinkle', ['ridged', 'مموج', 'مموجه', 'كرينكل']],
  ['skin on', ['with skin', 'بقشره', 'بقشرها', 'بقشرتها']],
  ['peeled', ['classic', 'بدون قشر', 'مقشره']],
  ['wedges', ['potato wedge', 'ودجز', 'جوانح']],
  ['slices', ['round', 'شرائح', 'حلقات']],
  ['shoestring', ['thin cut', 'رفيعه', 'شوسترينج']],
  ['steakhouse', ['wide cut', 'ستيك هاوس', 'عريضه']],
  ['steak', ['thick cut', 'ستيك', 'سميكه']],
  ['dipper', ['scoop cut', 'ديبر', 'مقوسه']],
  ['rissolees', ['diced', 'ريزولي', 'مربعات صغيره']],
  ['cubes', ['blanched', 'مكعبات', 'مسلوقه']],
  ['balls', ['كرات']],
  ['baby', ['whole potatoes', 'صغيره', 'كامله', 'بيبي']],
];

function expandSearchQueryTokens(rawQuery: string): string[] {
  const normalized = normalizeSearchText(rawQuery);
  if (!normalized) return [];
  return normalized.split(' ').filter(Boolean);
}

function matchesSearchWithSynonyms(haystackNormalized: string, rawQuery: string): boolean {
  const normalizedQuery = normalizeSearchText(rawQuery);
  if (!normalizedQuery) return true;
  if (haystackNormalized.includes(normalizedQuery)) return true;

  const tokens = expandSearchQueryTokens(rawQuery);
  return tokens.every((token) => {
    if (haystackNormalized.includes(token)) return true;
    for (const [key, alts] of SYNONYM_EQUIVALENTS) {
      const group = [key, ...alts].map(normalizeSearchText);
      if (group.some((g) => g.includes(token) || token.includes(g))) {
        if (group.some((g) => haystackNormalized.includes(g))) {
          return true;
        }
      }
    }
    return false;
  });
}

export const LAUNCH_PRODUCT_SLUGS = new Set([
  'shoestring-fries',
  'straight-cut-french-fries',
  'classic-potato-wedges',
  'seasoned-potato-wedges',
  'crinkle-cut-fries',
  'coated-fries-7mm',
]);

export function isInLaunchRange(product: ProductItem): boolean {
  if (typeof product.isLaunchRange === 'boolean') return product.isLaunchRange;
  return LAUNCH_PRODUCT_SLUGS.has(product.slug);
}

export function getPublicVisibleProducts(
  products: ProductItem[],
  siteMode: 'staging' | 'production'
): ProductItem[] {
  return products
    .filter((p) => {
      if (!isInLaunchRange(p)) return false;
      if (p.status !== 'published') return false;
      if (siteMode === 'production' && p.approvalStatus !== 'verified') return false;
      return true;
    })
    .sort((a, b) => (a.launchOrder ?? 99) - (b.launchOrder ?? 99));
}

export function filterProducts(
  products: ProductItem[],
  options: ProductFilterOptions
): ProductItem[] {
  const visible = getPublicVisibleProducts(products, options.siteMode);
  const q = (options.query ?? '').trim();
  const category = (options.category ?? '').trim().toLowerCase();
  const family = (options.family ?? '').trim().toLowerCase();
  const cut = (options.cut ?? '').trim().toLowerCase();
  const skinOn = (options.skinOn ?? '').trim().toLowerCase();
  const attribute = (options.attribute ?? '').trim().toLowerCase();
  const channel = (options.channel ?? '').trim().toLowerCase();

  return visible.filter((product) => {
    if (category && category !== 'all' && product.category.toLowerCase() !== category) {
      return false;
    }
    if (family && family !== 'all' && product.family.toLowerCase() !== family) {
      return false;
    }
    if (cut && cut !== 'all' && product.cutType.toLowerCase() !== cut) {
      return false;
    }
    if (skinOn === 'skin-on' && !product.skinOn) {
      return false;
    }
    if (skinOn === 'peeled' && product.skinOn) {
      return false;
    }
    if (
      attribute &&
      attribute !== 'all' &&
      !product.attributes.includes(attribute as ProductAttribute)
    ) {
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
      const haystackNormalized = normalizeSearchText(
        [
          product.name.en,
          product.name.ar,
          product.summary.en,
          product.summary.ar,
          product.description.en,
          product.description.ar,
          product.category,
          product.family,
          product.cutType,
          product.skinOn ? 'skin on بقشرها بقشرتها' : 'peeled classic بدون قشر',
          ...(product.attributes ?? []),
          ...(product.culinaryApplications?.en ?? []),
          ...(product.culinaryApplications?.ar ?? []),
          ...(product.searchKeywords ?? []),
          ...product.channels,
          product.sku ?? '',
        ].join(' ')
      );
      if (!matchesSearchWithSynonyms(haystackNormalized, q)) return false;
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
