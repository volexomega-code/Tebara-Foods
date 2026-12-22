import type {
  AssetManifestItem,
  LaunchPackCode,
  LaunchServingCode,
  PackagingChannel,
  ProductAttribute,
  ProductCategory,
  ProductCutType,
  ProductFamily,
  ProductItem,
  ResourceArticle,
  SiteSettings,
} from './types';

export const BRAND_LOGO_PATH =
  '/assets/aistudio/Tebara_Foods_Egyptian_Emblem_Logo__2__b8aed71e.png';

/**
 * Default verified contacts matching the Tebara Foods Final Developer Prompt (22 Dec 2026).
 * Sales phones: 01013667223 / 01515678675 (+20 10 1366 7223 / +20 15 1567 8675).
 * Sales email: sales@tebarafoods.com | HR email: HR@tebarafoods.com.
 * WhatsApp & factory address intentionally left empty until verified by the owner.
 */
export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  siteMode: process.env.NEXT_PUBLIC_SITE_MODE === 'production' ? 'production' : 'staging',
  verifiedEmail: 'sales@tebarafoods.com',
  verifiedHrEmail: 'HR@tebarafoods.com',
  verifiedPhone: '+20 10 1366 7223',
  verifiedPhoneSecondary: '+20 15 1567 8675',
  verifiedWhatsapp: '',
  verifiedAddressEn: '',
  verifiedAddressAr: '',
  privateLabelEnabled: false,
  tollProcessingEnabled: false,
  coldStorageEnabled: false,
  careersEnabled: false,
  odooEnabled: false,
  updatedBy: 'system',
  updatedAt: '2026-12-22T00:00:00.000Z',
};

interface LaunchSeedSpec {
  order: number;
  packCode: LaunchPackCode;
  servingSceneCode: LaunchServingCode;
  sku: string;
  slug: string;
  category: ProductCategory;
  family: ProductFamily;
  cutType: ProductCutType;
  skinOn: boolean;
  attributes: ProductAttribute[];
  nameEn: string;
  nameAr: string;
  summaryEn: string;
  summaryAr: string;
  servingIdeaEn: string;
  servingIdeaAr: string;
  servingCardTitleEn: string;
  servingCardTitleAr: string;
  comparisonTargetSlug: string;
  comparisonTargetCode: LaunchPackCode;
  comparisonNoteEn: string;
  comparisonNoteAr: string;
  /** Empty string when packshot has not been delivered yet — never reuse another SKU's packshot. */
  imageFile: string;
  channels: PackagingChannel[];
  searchKeywords: string[];
}

const CUT_LABELS_SIMPLE: Record<ProductCutType, { en: string; ar: string }> = {
  'classic-cut': { en: 'Classic Cut', ar: 'تقطيع كلاسيكي' },
  'straight-cut': { en: 'Straight Cut', ar: 'أصابع مستقيمة' },
  'crinkle-cut': { en: 'Crinkle Cut', ar: 'تقطيع مموّج' },
  'thin-cut': { en: 'Thin Cut (Shoestring)', ar: 'أصابع رفيعة' },
  'thick-cut': { en: 'Thick Cut', ar: 'تقطيع سميك' },
  'wide-cut': { en: 'Wide Cut', ar: 'تقطيع عريض' },
  'scoop-cut': { en: 'Scoop Cut', ar: 'تقطيع مقوس' },
  'wedge-cut': { en: 'Wedge Cut', ar: 'تقطيع ودجز' },
  'round-cut': { en: 'Round Cut', ar: 'شرائح دائرية' },
  'diced-cut': { en: 'Diced Cut', ar: 'مكعبات صغيرة' },
  'cubed-cut': { en: 'Cubed Cut', ar: 'مكعبات' },
  'whole-potatoes': { en: 'Whole Potatoes', ar: 'بطاطس كاملة' },
};

function buildLaunchProduct(spec: LaunchSeedSpec): ProductItem {
  const id = `prod-${spec.slug}`;
  const imagePending = !spec.imageFile;
  const imageUrl = imagePending
    ? ''
    : spec.imageFile.startsWith('/')
      ? spec.imageFile
      : `/images/tebara/products/${spec.imageFile}`;
  const cutLabel = CUT_LABELS_SIMPLE[spec.cutType];

  return {
    id,
    slug: spec.slug,
    primaryCategory: 'Frozen Potatoes',
    category: spec.category,
    family: spec.family,
    cutType: spec.cutType,
    skinOn: spec.skinOn,
    attributes: spec.attributes,
    status: 'published',
    approvalStatus: 'verified',
    isLaunchRange: true,
    launchOrder: spec.order,
    packCode: spec.packCode,
    servingSceneCode: spec.servingSceneCode,
    servingCardTitle: {
      en: spec.servingCardTitleEn,
      ar: spec.servingCardTitleAr,
    },
    servingIdea: {
      en: spec.servingIdeaEn,
      ar: spec.servingIdeaAr,
    },
    comparison: {
      targetSlug: spec.comparisonTargetSlug,
      targetCode: spec.comparisonTargetCode,
      note: {
        en: spec.comparisonNoteEn,
        ar: spec.comparisonNoteAr,
      },
    },
    imagePending,
    name: { en: spec.nameEn, ar: spec.nameAr },
    summary: { en: spec.summaryEn, ar: spec.summaryAr },
    description: { en: spec.summaryEn, ar: spec.summaryAr },
    imageUrl,
    imageAlt: {
      en: `${spec.nameEn} pack`,
      ar: `عبوة ${spec.nameAr}`,
    },
    gallery: imagePending
      ? []
      : [
          {
            url: imageUrl,
            alt: {
              en: `${spec.nameEn} pack`,
              ar: `عبوة ${spec.nameAr}`,
            },
          },
        ],
    channels: spec.channels,
    culinaryApplications: {
      en: [spec.servingIdeaEn],
      ar: [spec.servingIdeaAr],
    },
    packagingNote: {
      en: 'Ask sales for this cut’s ingredients and available pack sizes.',
      ar: 'تواصل مع المبيعات لطلب المكونات ومقاسات العبوات المتاحة لهذا الصنف.',
    },
    specifications: [
      {
        label: { en: 'Cut', ar: 'التقطيعة' },
        value: { en: cutLabel.en, ar: cutLabel.ar },
      },
      {
        label: { en: 'Ingredients & pack sizes', ar: 'المكونات ومقاسات العبوات' },
        value: {
          en: 'Ask sales for this cut’s ingredients and available pack sizes.',
          ar: 'تواصل مع المبيعات لطلب المكونات ومقاسات العبوات المتاحة لهذا الصنف.',
        },
      },
      {
        label: { en: 'Freezing method', ar: 'طريقة التجميد' },
        value: {
          en: 'Individual quick freezing (IQF) — follow storage instructions on the pack.',
          ar: 'التجميد السريع الفردي (IQF) — اتبع إرشادات الحفظ الموجودة على العبوة.',
        },
      },
    ],
    variants: [
      {
        id: `var-${spec.slug}-supply`,
        code: `${spec.sku}-SUP`,
        label: {
          en: 'Commercial supply enquiry',
          ar: 'استفسار توريد تجاري',
        },
        channel: 'horeca',
        packConcept: {
          en: 'Ask sales for available pack sizes and supply formats for your destination.',
          ar: 'اطلب من المبيعات مقاسات العبوات وخيارات التوريد المتاحة لوجهتك.',
        },
        approvalStatus: 'verified',
      },
    ],
    relatedProductIds: [`prod-${spec.comparisonTargetSlug}`],
    searchKeywords: spec.searchKeywords,
    seoTitle: {
      en: `${spec.nameEn} | Tebara Foods`,
      ar: `${spec.nameAr} | Tebara Foods`,
    },
    seoDescription: {
      en: `${spec.summaryEn} Request the product sheet.`,
      ar: `${spec.summaryAr} اطلب مواصفات الصنف.`,
    },
    sku: spec.sku,
    odooProductId: '',
    updatedAt: '2026-12-22T00:00:00.000Z',
  };
}

/**
 * The 6 Launch SKUs specified in the Tebara Foods Final Developer Prompt (22 Dec 2026):
 * 4 Fries (P01, P02, P05, P06) + 2 Wedges (P03, P04).
 *
 * NOTE: P04 (seasoned-potato-wedges) and P06 (coated-fries-7mm) are new proposed SKUs
 * awaiting their own packshot images (`imageFile: ''`). Never substitute another SKU's image.
 */
const LAUNCH_SEEDS: LaunchSeedSpec[] = [
  {
    order: 1,
    packCode: 'P01',
    servingSceneCode: 'S01',
    sku: 'TEB-POT-022',
    slug: 'shoestring-fries',
    category: 'Fries',
    family: 'shoestring-fries',
    cutType: 'thin-cut',
    skinOn: false,
    attributes: ['frozen', 'peeled'],
    nameEn: 'Shoestring Fries',
    nameAr: 'أصابع بطاطس رفيعة',
    summaryEn: 'Slender potato fries for sandwich fillings or a side with burgers.',
    summaryAr: 'أصابع رفيعة يسهل توزيعها داخل الساندويتش أو تقديمها بجانب البرجر.',
    servingIdeaEn: 'Tuck a few into a burger or serve a small cup alongside.',
    servingIdeaAr: 'أضف حفنة إلى ساندويتش البرجر أو قدّمها في كوب جانبي.',
    servingCardTitleEn: 'Burger and shoestring fries',
    servingCardTitleAr: 'برجر مع أصابع رفيعة',
    comparisonTargetSlug: 'straight-cut-french-fries',
    comparisonTargetCode: 'P02',
    comparisonNoteEn: 'Compare with P02 for a broader straight cut.',
    comparisonNoteAr: 'قارن مع الأصابع الكلاسيكية لمقطع أعرض.',
    imageFile: '/images/tebara/products/p01-shoestring-fries.webp',
    channels: ['horeca', 'retail', 'distribution', 'export'],
    searchKeywords: ['shoestring', 'thin cut', 'fries', 'burger', 'رفيعة', 'شوسترينج', 'برجر'],
  },
  {
    order: 2,
    packCode: 'P02',
    servingSceneCode: 'S02',
    sku: 'TEB-POT-001',
    slug: 'straight-cut-french-fries',
    category: 'Fries',
    family: 'classic-french-fries',
    cutType: 'straight-cut',
    skinOn: false,
    attributes: ['frozen', 'peeled'],
    nameEn: 'Straight Cut French Fries',
    nameAr: 'أصابع بطاطس كلاسيكية',
    summaryEn: 'A familiar straight cut for chicken plates and sandwiches.',
    summaryAr: 'تقطيعة مستقيمة بشكل مألوف لوجبات الدجاج والساندويتشات.',
    servingIdeaEn: 'Pair with a chicken pane sandwich and a wedge of lemon.',
    servingIdeaAr: 'قدّمها إلى جوار ساندويتش بانيه مع الليمون.',
    servingCardTitleEn: 'Chicken pane and straight fries',
    servingCardTitleAr: 'بانيه وبطاطس كلاسيكية',
    comparisonTargetSlug: 'crinkle-cut-fries',
    comparisonTargetCode: 'P05',
    comparisonNoteEn: 'Compare with P05 for a ridged surface.',
    comparisonNoteAr: 'قارن مع الأصابع المموّجة لسطح مموّج.',
    imageFile: '/images/tebara/products/p02-straight-cut-french-fries.webp',
    channels: ['horeca', 'retail', 'distribution', 'export'],
    searchKeywords: ['straight cut', 'classic fries', 'french fries', 'pane', 'كلاسيكية', 'مستقيمة', 'بانيه'],
  },
  {
    order: 3,
    packCode: 'P03',
    servingSceneCode: 'S03',
    sku: 'TEB-POT-003',
    slug: 'classic-potato-wedges',
    category: 'Wedges',
    family: 'potato-wedges',
    cutType: 'wedge-cut',
    skinOn: false,
    attributes: ['frozen', 'peeled'],
    nameEn: 'Classic Potato Wedges',
    nameAr: 'ودجز بطاطس كلاسيكية',
    summaryEn: 'Thick potato wedges with a broad face for side dishes and sharing plates.',
    summaryAr: 'قطع إسفينية سميكة بوجه عريض، تناسب الأطباق الجانبية وأطباق المشاركة.',
    servingIdeaEn: 'Serve a dish to share with ful and taamiya at breakfast.',
    servingIdeaAr: 'ضعها وسط أطباق الفطور إلى جوار الفول والطعمية.',
    servingCardTitleEn: 'Wedges with ful and taamiya',
    servingCardTitleAr: 'ودجز مع الفول والطعمية',
    comparisonTargetSlug: 'seasoned-potato-wedges',
    comparisonTargetCode: 'P04',
    comparisonNoteEn: 'Compare with P04 for the seasoned version.',
    comparisonNoteAr: 'قارن مع الودجز المتبّلة للنسخة المتبّلة.',
    imageFile: '/images/tebara/products/p03-classic-potato-wedges.webp',
    channels: ['horeca', 'retail', 'distribution', 'export'],
    searchKeywords: ['wedges', 'classic wedges', 'breakfast', 'ودجز', 'كلاسيكية', 'فطور'],
  },
  {
    order: 4,
    packCode: 'P04',
    servingSceneCode: 'S04',
    sku: 'TEB-POT-NEW-04',
    slug: 'seasoned-potato-wedges',
    category: 'Wedges',
    family: 'potato-wedges',
    cutType: 'wedge-cut',
    skinOn: false,
    attributes: ['frozen'],
    nameEn: 'Seasoned Potato Wedges',
    nameAr: 'ودجز بطاطس متبّلة',
    summaryEn: 'Thick potato wedges with seasoning across the surface.',
    summaryAr: 'تقطيعة الودجز السميكة بطبقة توابل ظاهرة على سطحها.',
    servingIdeaEn: 'Set beside pizza with a dipping sauce for the table.',
    servingIdeaAr: 'قدّمها بجانب البيتزا مع صلصة منفصلة للمشاركة.',
    servingCardTitleEn: 'Pizza and seasoned wedges',
    servingCardTitleAr: 'بيتزا وودجز متبّلة',
    comparisonTargetSlug: 'classic-potato-wedges',
    comparisonTargetCode: 'P03',
    comparisonNoteEn: 'Compare with P03 for classic wedges.',
    comparisonNoteAr: 'قارن مع الودجز الكلاسيكية للتقطيعة الكلاسيكية.',
    imageFile: '/images/tebara/products/p04-seasoned-potato-wedges.webp',
    channels: ['horeca', 'retail', 'distribution', 'export'],
    searchKeywords: ['seasoned wedges', 'spiced wedges', 'pizza', 'ودجز متبلة', 'توابل', 'بيتزا'],
  },
  {
    order: 5,
    packCode: 'P05',
    servingSceneCode: 'S05',
    sku: 'TEB-POT-002',
    slug: 'crinkle-cut-fries',
    category: 'Fries',
    family: 'crinkle-cut-fries',
    cutType: 'crinkle-cut',
    skinOn: false,
    attributes: ['frozen', 'peeled', 'ridged'],
    nameEn: 'Crinkle Cut Fries',
    nameAr: 'أصابع بطاطس مموّجة',
    summaryEn: 'Ridges run along each fry, giving the side a distinctive shape.',
    summaryAr: 'تموّجات واضحة على طول الإصبع تمنح الطبق شكلاً مميزاً.',
    servingIdeaEn: 'Arrange on the fried chicken tray with the dip on the side.',
    servingIdeaAr: 'رتّبها في صينية الدجاج المقلي، على جانب مستقل عن الصلصة.',
    servingCardTitleEn: 'Fried chicken and crinkle fries',
    servingCardTitleAr: 'دجاج مقلي وبطاطس مموّجة',
    comparisonTargetSlug: 'straight-cut-french-fries',
    comparisonTargetCode: 'P02',
    comparisonNoteEn: 'Compare with P02 for smooth-sided fries.',
    comparisonNoteAr: 'قارن مع الأصابع الكلاسيكية للسطح الأملس.',
    imageFile: '/images/tebara/products/p05-crinkle-cut-fries.webp',
    channels: ['horeca', 'retail', 'distribution', 'export'],
    searchKeywords: ['crinkle', 'ridged', 'fried chicken', 'مموجة', 'كرينكل', 'دجاج مقلي'],
  },
  {
    order: 6,
    packCode: 'P06',
    servingSceneCode: 'S06',
    sku: 'TEB-POT-NEW-06',
    slug: 'coated-fries-7mm',
    category: 'Fries',
    family: 'shoestring-fries',
    cutType: 'thin-cut',
    skinOn: false,
    attributes: ['frozen', 'peeled'],
    nameEn: 'Coated Fries 7 mm',
    nameAr: 'أصابع بطاطس مغلّفة 7 مم',
    summaryEn: 'A 7 mm fry with a fine outer coating that gives the surface texture when fried.',
    summaryAr: 'أصابع بعرض 7 مم وطبقة خارجية تبرز قوامها عند القلي.',
    servingIdeaEn: 'Serve alongside a savoury crêpe to bring out the textured coating.',
    servingIdeaAr: 'قدّمها مع الكريب المالح لتمييز ملمس الطبقة الخارجية.',
    servingCardTitleEn: 'Savoury crêpe and coated fries',
    servingCardTitleAr: 'كريب مالح وبطاطس مغلّفة',
    comparisonTargetSlug: 'shoestring-fries',
    comparisonTargetCode: 'P01',
    comparisonNoteEn: 'Compare with P01 for a slender alternative.',
    comparisonNoteAr: 'قارن مع الأصابع الرفيعة لأصابع رفيعة بشكل مختلف.',
    imageFile: '/images/tebara/products/p06-coated-fries-7mm.webp',
    channels: ['horeca', 'retail', 'distribution', 'export'],
    searchKeywords: ['coated fries', '7mm', 'crepe', 'مغلفة', '7 مم', 'كريب'],
  },
];

export const SEED_PRODUCTS: ProductItem[] = LAUNCH_SEEDS.map(buildLaunchProduct);

/**
 * Legacy records kept out of the public launch range so historical IDs remain referenceable.
 */
export const LEGACY_PRODUCT_SLUGS = [
  'skin-on-potato-wedges',
  'crinkle-wedges',
  'skin-on-crinkle-wedges',
  'classic-potato-slices',
  'skin-on-potato-slices',
  'crinkle-slices',
  'skin-on-crinkle-slices',
  'blanched-potato-cubes',
  'potato-rissolees',
  'potato-balls',
  'whole-baby-potatoes',
  'skin-on-dipper-fries',
  'skin-on-steakhouse-fries',
  'dipper-fries',
  'skin-on-crinkle-cut-fries',
  'skin-on-french-fries',
  'skin-on-steak-fries',
  'steakhouse-fries-wide-cut',
  'skin-on-shoestring-fries',
  'steak-fries-thick-cut',
] as const;

export const ASSET_MANIFEST: AssetManifestItem[] = [
  {
    id: 'asset-brand-logo',
    path: BRAND_LOGO_PATH,
    intendedDimensions: 'Original RGB horizontal emblem (min 120px digital width)',
    altEn: 'Tebara Foods official logo',
    altAr: 'شعار Tebara Foods الرسمي',
    source: 'Official supplied brand artwork',
    approvalStatus: 'brand_authoritative',
  },
  ...LAUNCH_SEEDS.filter((item) => Boolean(item.imageFile)).map((item) => ({
    id: `asset-${item.slug}`,
    path: item.imageFile.startsWith('/') ? item.imageFile : `/images/tebara/products/${item.imageFile}`,
    intendedDimensions: '1254x1254 (1:1 studio packshot WebP)',
    altEn: `${item.nameEn} pack`,
    altAr: `عبوة ${item.nameAr}`,
    source: `Launch handoff packshot ${item.packCode} (pending factory sign-off on pack text)`,
    approvalStatus: 'staging_concept' as const,
  })),
];

export const SEED_RESOURCES: ResourceArticle[] = [
  {
    slug: 'requesting-commercial-specifications',
    sceneCode: 'R01',
    category: 'documentation',
    categoryLabel: {
      en: 'Specification guide',
      ar: 'دليل المواصفات',
    },
    approvalStatus: 'staging_concept',
    publishedDate: '2026-12-22',
    title: {
      en: 'How to request a frozen potato specification sheet',
      ar: 'كيف تطلب بطاقة مواصفات البطاطس المجمّدة؟',
    },
    excerpt: {
      en: 'Have the cut, volume and destination ready so sales can identify the right product sheet.',
      ar: 'جهّز اسم التقطيعة والكمية والوجهة ليعرف فريق المبيعات أيّ بطاقة يحتاجها طلبك.',
    },
    steps: [
      {
        title: { en: 'Identify the cut.', ar: 'حدّد الصنف.' },
        body: {
          en: 'Copy the name from the pack or product page. If you are comparing two cuts, add both to your enquiry.',
          ar: 'انسخ اسم الصنف من الكيس أو من صفحة المنتج. إذا كنت تقارن بين تقطيعتين، أضف الصنفين إلى قائمة الاستفسار.',
        },
      },
      {
        title: { en: 'Specify the detail.', ar: 'اذكر ما تحتاج إلى معرفته.' },
        body: {
          en: 'Ask about ingredients, allergens, cut size, preparation and pack options. For cross-border supply, include the destination country.',
          ar: 'يمكنك طلب المكوّنات ومسببات الحساسية ومقاس التقطيعة وطريقة التحضير وخيارات التعبئة. للتوريد عبر الحدود، اذكر دولة التسليم.',
        },
      },
      {
        title: { en: 'A useful enquiry.', ar: 'مثال لطلب واضح.' },
        body: {
          en: 'We are comparing straight and crinkle fries for two Cairo outlets. Please send the product sheets and available pack options.',
          ar: 'نرغب في مقارنة الأصابع الكلاسيكية والمموّجة لفرعين في القاهرة. نحتاج مواصفات الصنفين وخيارات التعبئة المتاحة.',
        },
      },
    ],
    body: {
      en: [
        'Copy the name from the pack or product page. If you are comparing two cuts, add both to your enquiry.',
        'Ask about ingredients, allergens, cut size, preparation and pack options. For cross-border supply, include the destination country.',
        'Example: We are comparing straight and crinkle fries for two Cairo outlets. Please send the product sheets and available pack options.',
      ],
      ar: [
        'انسخ اسم الصنف من الكيس أو من صفحة المنتج. إذا كنت تقارن بين تقطيعتين، أضف الصنفين إلى قائمة الاستفسار.',
        'يمكنك طلب المكوّنات ومسببات الحساسية ومقاس التقطيعة وطريقة التحضير وخيارات التعبئة. للتوريد عبر الحدود، اذكر دولة التسليم.',
        'مثال: نرغب في مقارنة الأصابع الكلاسيكية والمموّجة لفرعين في القاهرة. نحتاج مواصفات الصنفين وخيارات التعبئة المتاحة.',
      ],
    },
    ctaLabel: {
      en: 'Request a product sheet',
      ar: 'اطلب بطاقة صنف',
    },
    ctaHref: '/contact#rfq-form',
  },
  {
    slug: 'frozen-potato-handling-cold-chain-guide',
    sceneCode: 'R02',
    category: 'guide',
    categoryLabel: {
      en: 'Kitchen guide',
      ar: 'دليل المطبخ',
    },
    approvalStatus: 'staging_concept',
    publishedDate: '2026-12-22',
    title: {
      en: 'Receiving and storing frozen potatoes in a professional kitchen',
      ar: 'استلام البطاطس المجمّدة وحفظها في المطبخ',
    },
    excerpt: {
      en: 'Three checks for the kitchen team when receiving, storing and preparing a cut.',
      ar: 'ثلاث نقاط يراجعها فريق المطبخ عند استلام الصنف وحفظه وتحضيره.',
    },
    steps: [
      {
        title: { en: 'At delivery.', ar: 'عند الاستلام.' },
        body: {
          en: 'Match the cut and quantity to the order. Inspect pack integrity, read the label and record any issues under your receiving procedure.',
          ar: 'طابق اسم التقطيعة والكمية مع الطلب. افحص سلامة العبوة واقرأ تعليماتها، وسجّل أي ملاحظة وفق إجراءات الاستلام في منشأتك.',
        },
      },
      {
        title: { en: 'In storage.', ar: 'أثناء الحفظ.' },
        body: {
          en: 'Move packs to the designated storage area and follow the temperature on the label. Keep the batch details accessible to kitchen staff.',
          ar: 'انقل العبوات إلى موضع التخزين المخصص للصنف واتبع درجة الحرارة المدونة على العبوة. أبقِ بيانات الدفعة متاحة لفريق المطبخ.',
        },
      },
      {
        title: { en: 'Before service.', ar: 'قبل التقديم.' },
        body: {
          en: 'Use the preparation instructions for the pack you opened. Method and time can vary by cut. If the sheet is missing, request it by product name.',
          ar: 'اختر تعليمات التحضير الخاصة بالعبوة التي فتحتها؛ قد تتغير الطريقة والمدة بين تقطيعة وأخرى. إذا غابت البطاقة، اطلبها باسم الصنف.',
        },
      },
    ],
    body: {
      en: [
        'Match the cut and quantity to the order. Inspect pack integrity, read the label and record any issues under your receiving procedure.',
        'Move packs to the designated storage area and follow the temperature on the label. Keep the batch details accessible to kitchen staff.',
        'Use the preparation instructions for the pack you opened. Method and time can vary by cut. If the sheet is missing, request it by product name.',
      ],
      ar: [
        'طابق اسم التقطيعة والكمية مع الطلب. افحص سلامة العبوة واقرأ تعليماتها، وسجّل أي ملاحظة وفق إجراءات الاستلام في منشأتك.',
        'انقل العبوات إلى موضع التخزين المخصص للصنف واتبع درجة الحرارة المدونة على العبوة. أبقِ بيانات الدفعة متاحة لفريق المطبخ.',
        'اختر تعليمات التحضير الخاصة بالعبوة التي فتحتها؛ قد تتغير الطريقة والمدة بين تقطيعة وأخرى. إذا غابت البطاقة، اطلبها باسم الصنف.',
      ],
    },
    ctaLabel: {
      en: 'Explore the cuts',
      ar: 'اكتشف التقطيعات',
    },
    ctaHref: '/products',
  },
];
