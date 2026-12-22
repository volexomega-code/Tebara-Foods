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
  descriptionEn: string;
  descriptionAr: string;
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
    description: { en: spec.descriptionEn, ar: spec.descriptionAr },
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
    descriptionEn: "Skinny, straight shoestring fries slip neatly into sandwich fillings. Serve a handful beside a burger when you want the bun, patty and fries to fit on one tray. For a wider bite, compare the classic straight cut.",
    descriptionAr: "أصابع رفيعة ومستقيمة، تدخل بسهولة جوّه الساندويتش من غير ما تزاحم الحشو. قدّم حفنة جنب البرجر في نفس الصينية. ولو محتاج إصبع أعرض للطبق، قارنها بالتقطيعة الكلاسيكية.",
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
    servingCardTitleEn: 'A handful of fries with the first bite of burger.',
    servingCardTitleAr: 'أول قضمة برجر ومعاها حفنة بطاطس.',
    comparisonTargetSlug: 'straight-cut-french-fries',
    comparisonTargetCode: 'P02',
    comparisonNoteEn: 'Straight Cut French Fries have a wider profile for a more substantial side.',
    comparisonNoteAr: 'قارن مع الأصابع الكلاسيكية لمقطع أعرض.',
    imageFile: '/images/tebara/products/p01-shoestring-fries.webp',
    channels: ['horeca', 'retail', 'distribution', 'export'],
    searchKeywords: ['shoestring', 'thin cut', 'fries', 'burger', 'رفيعة', 'شوسترينج', 'برجر'],
  },
  {
    descriptionEn: "The smooth sides and familiar straight shape suit a plate of chicken or a pane sandwich. Choose this cut for an everyday side when you want more potato in each bite than a shoestring fry.",
    descriptionAr: "أصابع مستقيمة بسطح ناعم، تناسب طبق الدجاج أو ساندويتش البانيه. اختار الكلاسيكية لو عاوز قطعة أعرض من البطاطس الرفيعة، سهلة التقديم جنب الغدا أو جوّه العيش.",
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
    servingCardTitleEn: 'The side everyone wants with a chicken sandwich.',
    servingCardTitleAr: 'ساندويتش البانيه لسه ناقصه بطاطس.',
    comparisonTargetSlug: 'crinkle-cut-fries',
    comparisonTargetCode: 'P05',
    comparisonNoteEn: 'Choose Crinkle Cut Fries if you prefer ridges for dipping.',
    comparisonNoteAr: 'قارن مع الأصابع المموّجة لسطح مموّج.',
    imageFile: '/images/tebara/products/p02-straight-cut-french-fries.webp',
    channels: ['horeca', 'retail', 'distribution', 'export'],
    searchKeywords: ['straight cut', 'classic fries', 'french fries', 'pane', 'كلاسيكية', 'مستقيمة', 'بانيه'],
  },
  {
    descriptionEn: "A classic wedge has two broad faces and a thick centre. It is easy to pick up from a sharing plate, alongside ful and taamiya at breakfast or with a dip of your choice.",
    descriptionAr: "الودجز الكلاسيكية ليها وجهين عراض وقلب سميك، فتليق بطبق مشاركة وسط السفرة. جرّبها مع الفول والطعمية في الفطار، أو قدّمها لوحدها مع التغميسة اللي بتحبّها.",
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
    servingCardTitleEn: 'Make room for wedges next to the ful.',
    servingCardTitleAr: 'وسّع للودجز جنب الفول والطعمية.',
    comparisonTargetSlug: 'seasoned-potato-wedges',
    comparisonTargetCode: 'P04',
    comparisonNoteEn: 'Seasoned Potato Wedges carry seasoning across the same broad wedge shape.',
    comparisonNoteAr: 'قارن مع الودجز المتبّلة للنسخة المتبّلة.',
    imageFile: '/images/tebara/products/p03-classic-potato-wedges.webp',
    channels: ['horeca', 'retail', 'distribution', 'export'],
    searchKeywords: ['wedges', 'classic wedges', 'breakfast', 'ودجز', 'كلاسيكية', 'فطور'],
  },
  {
    descriptionEn: "Seasoning sits across the broad faces of these thick wedges. Put them in the middle of the table with pizza and a simple dip. Ask for the ingredient sheet when planning a seasoned side for your menu.",
    descriptionAr: "توابل على سطح قطعة ودجز سميكة، مناسبة لطبق بيتحط في النص جنب البيتزا. لو بتجهّز منيو مطعم، اطلب بطاقة المكونات علشان تراجع التتبيلة مع الشيف.",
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
    servingCardTitleEn: 'Pizza for the table. Seasoned wedges to pass around.',
    servingCardTitleAr: 'البيتزا في النص، والودجز بتلفّ على الكل.',
    comparisonTargetSlug: 'classic-potato-wedges',
    comparisonTargetCode: 'P03',
    comparisonNoteEn: 'Classic Potato Wedges are the alternative when the dip or sauce will season the dish.',
    comparisonNoteAr: 'قارن مع الودجز الكلاسيكية للتقطيعة الكلاسيكية.',
    imageFile: '/images/tebara/products/p04-seasoned-potato-wedges.webp',
    channels: ['horeca', 'retail', 'distribution', 'export'],
    searchKeywords: ['seasoned wedges', 'spiced wedges', 'pizza', 'ودجز متبلة', 'توابل', 'بيتزا'],
  },
  {
    descriptionEn: "Deep ripples run along each fry. Set these ridged fries next to fried chicken with a cup of dip so guests can pick up and dip each piece. Choose straight-cut fries for a smooth-sided alternative.",
    descriptionAr: "التموّجات بطول الإصبع بتدي التقطيعة شكل واضح جنب الفرايد تشيكن. قدّم الصوص في كوب صغير للتغميس. ولو المنيو محتاج سطح ناعم، شوف الأصابع الكلاسيكية.",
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
    servingCardTitleEn: 'One tray of fried chicken, ridged fries and dip.',
    servingCardTitleAr: 'صينية فرايد تشيكن، بطاطس مموّجة وغموس.',
    comparisonTargetSlug: 'straight-cut-french-fries',
    comparisonTargetCode: 'P02',
    comparisonNoteEn: 'Straight Cut French Fries offer a smooth surface alongside the same dish.',
    comparisonNoteAr: 'الأصابع الكلاسيكية أنسب لو بتدور على نفس الطبق ببطاطس سطحها ناعم.',
    imageFile: '/images/tebara/products/p05-crinkle-cut-fries.webp',
    channels: ['horeca', 'retail', 'distribution', 'export'],
    searchKeywords: ['crinkle', 'ridged', 'fried chicken', 'مموجة', 'كرينكل', 'دجاج مقلي'],
  },
  {
    descriptionEn: "A slender 7 mm cut with a fine outer coating gives each fry a textured bite. Pair it with a savoury crêpe or sandwich. For a kitchen trial, compare it with shoestring fries and request the coating ingredients.",
    descriptionAr: "إصبع بطاطس رفيع بعرض ٧ مم وطبقة خارجية بتدي سطحه قرمشة عند القلي. جرّبه جنب الكريب الحادق أو الساندويتش. لتجربة المنيو، قارنه بالأصابع الرفيعة واطلب مكونات الطبقة الخارجية.",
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
    servingCardTitleEn: 'Hot off the griddle, with coated fries on the side.',
    servingCardTitleAr: 'كريب من على الصاج وجنبه بطاطس مغلّفة.',
    comparisonTargetSlug: 'shoestring-fries',
    comparisonTargetCode: 'P01',
    comparisonNoteEn: 'Shoestring Fries are the thin-cut option when the coating is not part of your brief.',
    comparisonNoteAr: 'اختار الأصابع الرفيعة لو الأولوية لسُمك الإصبع، وقارن مواصفات التغطية قبل طلب التوريد.',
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
      en: 'Write a first enquiry that a supplier can quote against. Use the example below to identify the cut, request ingredients and pack options, and specify your delivery market.',
      ar: 'جهّز استفسار يقدر المورّد يبني عليه عرض سعر. المثال في الدليل بيوضح إزاي تحدّد التقطيعة، وتطلب المكونات وخيارات التعبئة، وتذكر سوق التسليم.',
    },
    steps: [
      {
        title: { en: 'Identify the cut.', ar: 'حدّد الصنف.' },
        body: {
          en: 'Copy the exact name from the bag or catalogue, including the size if it forms part of the name, such as Coated Fries 7 mm. For a kitchen comparison, list both cuts in the same request.',
          ar: 'انسخ اسم الصنف من الكيس أو الكتالوج، واكتب المقاس لو جزء من الاسم، زي البطاطس المغلّفة ٧ مم. ولو بتجهّز مقارنة للمطبخ، حطّ الصنفين في نفس الطلب.',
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
        'Copy the exact name from the bag or catalogue, including the size if it forms part of the name, such as Coated Fries 7 mm. For a kitchen comparison, list both cuts in the same request.',
        'Ask about ingredients, allergens, cut size, preparation and pack options. For cross-border supply, include the destination country.',
        'Example: We are comparing straight and crinkle fries for two Cairo outlets. Please send the product sheets and available pack options.',
      ],
      ar: [
        'انسخ اسم الصنف من الكيس أو الكتالوج، واكتب المقاس لو جزء من الاسم، زي البطاطس المغلّفة ٧ مم. ولو بتجهّز مقارنة للمطبخ، حطّ الصنفين في نفس الطلب.',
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
      en: 'From the delivery note to the first pack opened for service, follow the cut name, lot details and label instructions through the kitchen handover.',
      ar: 'من إذن التسليم لأول كيس يتفتح للخدمة، تتبّع اسم التقطيعة ورقم الدفعة وتعليمات العبوة عشان المعلومات توصل لطاقم المطبخ مع الصنف.',
    },
    steps: [
      {
        title: { en: 'At delivery.', ar: 'عند الاستلام.' },
        body: {
          en: 'Match the cut and carton count to the delivery note. Record the lot and inspect the packaging. If the wrong cut arrives or a pack is damaged, keep the delivery reference and follow your receiving procedure.',
          ar: 'طابق التقطيعة وعدد الكراتين مع إذن التسليم وسجّل رقم الدفعة. لو وصلك صنف مختلف أو عبوة تالفة، احتفظ بمرجع التسليم واتبع إجراءات الاستلام عندك.',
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
        'Match the cut and carton count to the delivery note. Record the lot and inspect the packaging. If the wrong cut arrives or a pack is damaged, keep the delivery reference and follow your receiving procedure.',
        'Move packs to the designated storage area and follow the temperature on the label. Keep the batch details accessible to kitchen staff.',
        'Use the preparation instructions for the pack you opened. Method and time can vary by cut. If the sheet is missing, request it by product name.',
      ],
      ar: [
        'طابق التقطيعة وعدد الكراتين مع إذن التسليم وسجّل رقم الدفعة. لو وصلك صنف مختلف أو عبوة تالفة، احتفظ بمرجع التسليم واتبع إجراءات الاستلام عندك.',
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
