export type Locale = 'en' | 'ar';
export type SiteMode = 'staging' | 'production';
export type StaffRole = 'admin' | 'editor' | 'sales';
export type PublishStatus = 'draft' | 'review' | 'published' | 'archived';
export type ApprovalStatus = 'staging_concept' | 'verified';

export type ProductCategory = 'Fries' | 'Wedges' | 'Slices' | 'Potato Specialties';

export type ProductFamily =
  | 'classic-french-fries'
  | 'crinkle-cut-fries'
  | 'shoestring-fries'
  | 'steak-fries'
  | 'steakhouse-fries'
  | 'dipper-fries'
  | 'potato-wedges'
  | 'potato-slices'
  | 'potato-specialties';

export type ProductCutType =
  | 'classic-cut'
  | 'straight-cut'
  | 'crinkle-cut'
  | 'thin-cut'
  | 'thick-cut'
  | 'wide-cut'
  | 'scoop-cut'
  | 'wedge-cut'
  | 'round-cut'
  | 'diced-cut'
  | 'cubed-cut'
  | 'whole-potatoes';

export type ProductAttribute =
  | 'frozen'
  | 'skin-on'
  | 'peeled'
  | 'blanched'
  | 'ridged'
  | 'scoop-shape'
  | 'specialty-bite';

export type PackagingChannel = 'horeca' | 'retail' | 'export' | 'distribution';

export type InquiryType =
  | 'horeca_supply'
  | 'retail_supply'
  | 'distribution'
  | 'export_inquiry'
  | 'specifications_samples'
  | 'general_inquiry';

export type InquiryStatus = 'New' | 'Contacted' | 'Qualified' | 'Quoted' | 'Won' | 'Lost';
export type SyncJobStatus = 'disabled' | 'queued' | 'test_double_synced' | 'synced' | 'failed';

export interface BilingualText {
  en: string;
  ar: string;
}

export interface ProductVariant {
  id: string;
  code: string;
  label: BilingualText;
  channel: PackagingChannel;
  packConcept: BilingualText;
  approvalStatus: ApprovalStatus;
}

export type LaunchPackCode = 'P01' | 'P02' | 'P03' | 'P04' | 'P05' | 'P06';
export type LaunchServingCode = 'S01' | 'S02' | 'S03' | 'S04' | 'S05' | 'S06';

export interface ProductComparison {
  targetSlug: string;
  targetCode: LaunchPackCode;
  note: BilingualText;
}

export interface ProductItem {
  id: string;
  slug: string;
  primaryCategory: 'Frozen Potatoes';
  category: ProductCategory;
  family: ProductFamily;
  cutType: ProductCutType;
  skinOn: boolean;
  attributes: ProductAttribute[];
  status: PublishStatus;
  approvalStatus: ApprovalStatus;
  isLaunchRange?: boolean;
  launchOrder?: number;
  packCode?: LaunchPackCode;
  servingSceneCode?: LaunchServingCode;
  servingCardTitle?: BilingualText;
  servingIdea?: BilingualText;
  comparison?: ProductComparison;
  imagePending?: boolean;
  name: BilingualText;
  summary: BilingualText;
  description: BilingualText;
  imageUrl: string;
  imageAlt: BilingualText;
  gallery: Array<{ url: string; alt: BilingualText }>;
  channels: PackagingChannel[];
  culinaryApplications: { en: string[]; ar: string[] };
  packagingNote: BilingualText;
  specifications: Array<{ label: BilingualText; value: BilingualText }>;
  variants: ProductVariant[];
  relatedProductIds: string[];
  searchKeywords?: string[];
  seoTitle?: BilingualText;
  seoDescription?: BilingualText;
  sku?: string;
  odooProductId?: string;
  updatedAt: string;
}

export interface ShortlistItem {
  productId: string;
  productSlug: string;
  variantId?: string;
  quantity: number;
}

export interface InquiryNote {
  id: string;
  authorEmail: string;
  text: string;
  createdAt: string;
}

export interface InquiryRecord {
  id: string;
  reference: string;
  idempotencyKey: string;
  idempotencyHash?: string;
  locale: Locale;
  fullName: string;
  company: string;
  businessEmail: string;
  phone: string;
  country: string;
  inquiryType: InquiryType;
  estimatedVolume: string;
  packagingPreference: string;
  orderFrequency: string;
  targetDeliveryDate: string;
  requirements: string;
  privacyAccepted: boolean;
  items: ShortlistItem[];
  status: InquiryStatus;
  assignedTo: string;
  notes: InquiryNote[];
  createdAt: string;
  updatedAt: string;
}

export interface OutboxRecord {
  id: string;
  inquiryId: string;
  inquiryReference: string;
  channel: 'email' | 'odoo_crm';
  status: 'pending' | 'delivered' | 'failed' | 'disabled';
  attempts: number;
  lastError: string;
  createdAt: string;
  updatedAt: string;
}

export interface SyncJobRecord {
  id: string;
  inquiryId: string;
  inquiryReference: string;
  target: 'odoo_crm';
  status: SyncJobStatus;
  externalId: string;
  attempts: number;
  lastMessage: string;
  createdAt: string;
  updatedAt: string;
}

export interface SiteSettings {
  siteMode: SiteMode;
  verifiedEmail: string;
  verifiedHrEmail: string;
  verifiedPhone: string;
  verifiedPhoneSecondary: string;
  verifiedWhatsapp: string;
  verifiedAddressEn: string;
  verifiedAddressAr: string;
  privateLabelEnabled: boolean;
  tollProcessingEnabled: boolean;
  coldStorageEnabled: boolean;
  careersEnabled: boolean;
  odooEnabled: boolean;
  updatedBy: string;
  updatedAt: string;
}

export interface StaffUser {
  id: string;
  uid: string;
  email: string;
  displayName: string;
  role: StaffRole;
  active: boolean;
  invitedBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface StaffSessionContext {
  authenticated: boolean;
  email: string;
  uid: string;
  role: StaffRole | null;
  bootstrapAvailable: boolean;
  bootstrappedOwnerEmail: string | null;
}

export interface AuditLogEntry {
  id: string;
  actorEmail: string;
  actorRole: StaffRole;
  action: string;
  entityType: string;
  entityId: string;
  summary: string;
  createdAt: string;
}

export interface ResourceArticleStep {
  title: BilingualText;
  body: BilingualText;
}

export interface ResourceArticle {
  slug: string;
  sceneCode: 'R01' | 'R02';
  category: 'guide' | 'update' | 'documentation';
  categoryLabel?: BilingualText;
  approvalStatus: ApprovalStatus;
  publishedDate: string;
  title: BilingualText;
  excerpt: BilingualText;
  steps: ResourceArticleStep[];
  body: { en: string[]; ar: string[] };
  ctaLabel: BilingualText;
  ctaHref: string;
}

export interface AssetManifestItem {
  id: string;
  path: string;
  intendedDimensions: string;
  altEn: string;
  altAr: string;
  source: string;
  approvalStatus: 'brand_authoritative' | 'staging_concept';
}
