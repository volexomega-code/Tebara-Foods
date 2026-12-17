import type {
  AssetManifestItem,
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

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  siteMode: process.env.NEXT_PUBLIC_SITE_MODE === 'production' ? 'production' : 'staging',
  verifiedEmail: '',
  verifiedPhone: '',
  verifiedWhatsapp: '',
  verifiedAddressEn: '',
  verifiedAddressAr: '',
  privateLabelEnabled: false,
  tollProcessingEnabled: false,
  coldStorageEnabled: false,
  careersEnabled: false,
  odooEnabled: false,
  updatedBy: 'system',
  updatedAt: '2026-01-01T00:00:00.000Z',
};

interface CatalogSeedSpec {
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
  descriptionEn: string;
  descriptionAr: string;
  imageFile: string;
  culinaryEn: string[];
  culinaryAr: string[];
  relatedSlugs: string[];
  searchKeywords: string[];
  channels?: PackagingChannel[];
  packagingArtworkLabelEn?: string;
  packagingArtworkLabelAr?: string;
}

const CUT_LABELS_SIMPLE: Record<ProductCutType, { en: string; ar: string }> = {
  'classic-cut': { en: 'Classic Cut', ar: 'تقطيع كلاسيكي' },
  'straight-cut': { en: 'Straight Cut', ar: 'أصابع مستقيمة' },
  'crinkle-cut': { en: 'Crinkle Cut', ar: 'تقطيع مموج' },
  'thin-cut': { en: 'Thin Cut', ar: 'تقطيع رفيع' },
  'thick-cut': { en: 'Thick Cut', ar: 'تقطيع سميك' },
  'wide-cut': { en: 'Wide Cut', ar: 'تقطيع عريض' },
  'scoop-cut': { en: 'Scoop Cut', ar: 'تقطيع مقوس (Scoop)' },
  'wedge-cut': { en: 'Wedge Cut', ar: 'تقطيع ودجز' },
  'round-cut': { en: 'Round Cut', ar: 'شرائح دائرية' },
  'diced-cut': { en: 'Diced Cut', ar: 'مكعبات صغيرة' },
  'cubed-cut': { en: 'Cubed Cut (Blanched)', ar: 'مكعبات (مسلوقة جزئياً)' },
  'whole-potatoes': { en: 'Whole Potatoes', ar: 'بطاطس كاملة' },
};

const CATEGORY_LABELS_SIMPLE: Record<ProductCategory, { en: string; ar: string }> = {
  Fries: { en: 'Fries', ar: 'أصابع البطاطس' },
  Wedges: { en: 'Wedges', ar: 'ودجز' },
  Slices: { en: 'Slices', ar: 'شرائح' },
  'Potato Specialties': { en: 'Potato Specialties', ar: 'الأصناف المتخصصة' },
};

function buildProductItem(spec: CatalogSeedSpec): ProductItem {
  const id = `prod-${spec.slug}`;
  const imageUrl = `/images/products/${spec.imageFile}`;
  const cutLabel = CUT_LABELS_SIMPLE[spec.cutType];
  const catLabel = CATEGORY_LABELS_SIMPLE[spec.category];
  const skinLabelEn = spec.skinOn ? 'Skin-On' : 'Peeled';
  const skinLabelAr = spec.skinOn ? 'بقشرها' : 'مقشرة';
  const channels: PackagingChannel[] = spec.channels ?? [
    'horeca',
    'retail',
    'distribution',
    'export',
  ];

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
    approvalStatus: 'staging_concept',
    name: { en: spec.nameEn, ar: spec.nameAr },
    summary: { en: spec.summaryEn, ar: spec.summaryAr },
    description: { en: spec.descriptionEn, ar: spec.descriptionAr },
    imageUrl,
    imageAlt: {
      en: `${spec.nameEn} Tebara Foods frozen potato product packshot`,
      ar: `صورة عبوة ${spec.nameAr} من Tebara Foods`,
    },
    gallery: [
      {
        url: imageUrl,
        alt: {
          en: `${spec.nameEn} packaging visual`,
          ar: `العبوة التسويقية لمنتج ${spec.nameAr}`,
        },
      },
    ],
    channels,
    culinaryApplications: {
      en: spec.culinaryEn,
      ar: spec.culinaryAr,
    },
    packagingNote: {
      en:
        spec.packagingArtworkLabelEn ??
        'Packshot artwork shows illustrative 2.5 kg commercial format only. Final approved net weights, case counts, pallet configurations, cooking instructions, storage temperatures, and nutritional tables are not yet commercially verified and are issued per SKU upon formal B2B inquiry.',
      ar:
        spec.packagingArtworkLabelAr ??
        'يُظهر التصميم التوضيحي للعبوة وزن 2.5 كجم بشكل استرشادي فقط. تخضع الأوزان الصافية النهائية وبيانات الكرتون والطهي والتخزين والقيم الغذائية للاعتماد التجاري وتُرسل عبر ورقة المواصفات الرسمية عند الطلب.',
    },
    specifications: [
      {
        label: { en: 'Product Category', ar: 'التصنيف الرئيسي' },
        value: {
          en: `Frozen Potatoes — ${catLabel.en}`,
          ar: `البطاطس المجمدة — ${catLabel.ar}`,
        },
      },
      {
        label: { en: 'Cut / Format', ar: 'الشكل / التقطيع' },
        value: { en: cutLabel.en, ar: cutLabel.ar },
      },
      {
        label: { en: 'Skin Profile', ar: 'حالة القشرة' },
        value: { en: skinLabelEn, ar: skinLabelAr },
      },
      {
        label: { en: 'Commercial Reference Code', ar: 'الرمز التعريفي المبدئي' },
        value: { en: spec.sku, ar: spec.sku },
      },
      {
        label: { en: 'Pack Weight (Artwork Notice)', ar: 'الوزن الموضح بالتصميم' },
        value: {
          en: '2.5 kg shown on packshot artwork (pending final commercial specification approval)',
          ar: '2.5 كجم ظاهر على التصميم الاسترشادي للعبوة (قيد الاعتماد التجاري النهائي)',
        },
      },
      {
        label: { en: 'Technical & Cooking Parameters', ar: 'المواصفات الفنية وإرشادات الطهي' },
        value: {
          en: 'Issued upon verified commercial inquiry (unverified specifications are not published)',
          ar: 'تُرسل عند تقديم طلب تجاري معتمد (لا تُنشر بيانات غير موثقة)',
        },
      },
    ],
    variants: [
      {
        id: `var-${spec.slug}-foodservice`,
        code: `${spec.sku}-FS`,
        label: {
          en: 'Foodservice Supply Format (Pending Commercial Confirmation)',
          ar: 'توريد المطاعم والفنادق (رهن التأكيد التجاري)',
        },
        channel: 'horeca',
        packConcept: {
          en: 'Commercial bulk format — confirmed pack weight and case count provided on official specification sheet.',
          ar: 'تعبئة مخصصة للمطابخ التجارية وخدمات الطعام — تُؤكد الأوزان وعدد الأكياس في بطاقة المواصفات الرسمية.',
        },
        approvalStatus: 'staging_concept',
      },
      {
        id: `var-${spec.slug}-export`,
        code: `${spec.sku}-EXP`,
        label: {
          en: 'Retail & Export Distribution Format (Pending Commercial Confirmation)',
          ar: 'توريد التجزئة والتصدير (رهن التأكيد التجاري)',
        },
        channel: 'export',
        packConcept: {
          en: 'Destination-aligned carton & labeling options coordinated with distributors and export partners.',
          ar: 'تعبئة مخصصة لشركاء التجزئة والتوزيع والتصدير وفق اشتراطات دولة الوجهة.',
        },
        approvalStatus: 'staging_concept',
      },
    ],
    relatedProductIds: spec.relatedSlugs.map((s) => `prod-${s}`),
    searchKeywords: spec.searchKeywords,
    seoTitle: {
      en: `${spec.nameEn} | Frozen Potatoes — Tebara Foods`,
      ar: `${spec.nameAr} | البطاطس المجمدة — Tebara Foods`,
    },
    seoDescription: {
      en: `${spec.summaryEn} Request official B2B commercial specifications from Tebara Foods.`,
      ar: `${spec.summaryAr} اطلب بطاقة المواصفات التجارية الرسمية من Tebara Foods.`,
    },
    sku: spec.sku,
    odooProductId: '',
    updatedAt: '2026-01-01T00:00:00.000Z',
  };
}

const CATALOG_SEEDS: CatalogSeedSpec[] = [
  {
    sku: 'TEB-POT-001',
    slug: 'straight-cut-french-fries',
    category: 'Fries',
    family: 'classic-french-fries',
    cutType: 'straight-cut',
    skinOn: false,
    attributes: ['frozen', 'peeled'],
    nameEn: 'Straight Cut French Fries',
    nameAr: 'بطاطس فرينش فرايز مقطعة مستقيمة',
    summaryEn: 'Classic straight potato strips for burgers, sandwiches and everyday side dishes.',
    summaryAr: 'أصابع بطاطس مستقيمة كلاسيكية مثالية للبرجر والساندوتشات والأطباق الجانبية اليومية.',
    descriptionEn:
      'Classic straight potato strips, presented as a frozen potato product for burgers, sandwiches and everyday side dishes. A distinct cut option for foodservice menus and product selection.',
    descriptionAr:
      'أصابع بطاطس مستقيمة كلاسيكية تُقدّم كمنتج بطاطس مجمد مثالي للبرجر والساندوتشات والأطباق الجانبية اليومية. خيار تقطيع أساسي ومتوازن لقوائم خدمات الطعام ومجموعة المنتجات التجارية.',
    imageFile: 'tebara_foods_straight_cut_french_fries.png',
    culinaryEn: ['Burgers & QSR combos', 'Gourmet sandwiches & wraps', 'Everyday restaurant side dishes'],
    culinaryAr: ['وجبات البرجر والوجبات السريعة', 'الساندوتشات والرابس', 'الأطباق الجانبية اليومية في المطاعم'],
    relatedSlugs: ['crinkle-cut-fries', 'skin-on-dipper-fries', 'skin-on-steakhouse-fries'],
    searchKeywords: ['french fries', 'chips', 'straight', 'classic fries', 'بطاطس مقلية', 'أصابع مستقيمة', 'فرينش فرايز'],
  },
  {
    sku: 'TEB-POT-002',
    slug: 'crinkle-cut-fries',
    category: 'Fries',
    family: 'crinkle-cut-fries',
    cutType: 'crinkle-cut',
    skinOn: false,
    attributes: ['frozen', 'peeled', 'ridged'],
    nameEn: 'Crinkle Cut Fries',
    nameAr: 'بطاطس مقطعة مموجة (كرينكل)',
    summaryEn: 'Ridged potato strips for casual dining, combo meals and dipping sauces.',
    summaryAr: 'أصابع بطاطس مموجة الحواف مصممة للمطاعم العصرية والوجبات المشتركة وصلصات التغميس.',
    descriptionEn:
      'Ridged potato strips, presented as a frozen potato product for casual dining, combo meals and dipping sauces. A distinct cut option for foodservice menus and product selection.',
    descriptionAr:
      'أصابع بطاطس مموجة السطح تُقدّم كمنتج بطاطس مجمد ملائم للمطاعم العصرية ووجبات الكومبو وصلصات التغميس. خيار تقطيع مميز يمنح تنوعاً واضحاً في قوائم الطعام.',
    imageFile: 'tebara_foods_crinkle_fries_packshot.png',
    culinaryEn: ['Casual dining & combo meals', 'Appetizer baskets with sauces', 'Quick-service retail assortments'],
    culinaryAr: ['المطاعم العصرية ووجبات الكومبو', 'سلال المقبلات مع صلصات التغميس', 'تشكيلات التجزئة السريعة'],
    relatedSlugs: ['straight-cut-french-fries', 'skin-on-dipper-fries', 'skin-on-steakhouse-fries'],
    searchKeywords: ['crinkle', 'ridged', 'fries', 'chips', 'بطاطس مموجة', 'كرينكل'],
  },
  {
    sku: 'TEB-POT-003',
    slug: 'classic-potato-wedges',
    category: 'Wedges',
    family: 'potato-wedges',
    cutType: 'wedge-cut',
    skinOn: false,
    attributes: ['frozen', 'peeled'],
    nameEn: 'Classic Potato Wedges',
    nameAr: 'بطاطس ودجز كلاسيكية',
    summaryEn: 'Thick wedge-shaped potato pieces for grilled dishes, sharing platters and pub-style menus.',
    summaryAr: 'قطع بطاطس ودجز سميكة مثالية للأطباق المشوية وأطباق المشاركة وقوائم الضيافة.',
    descriptionEn:
      'Thick wedge-shaped potato pieces, presented as a frozen potato product for grilled dishes, sharing platters and pub-style menus. A distinct cut option for foodservice menus and product selection.',
    descriptionAr:
      'قطع بطاطس سميكة بتقطيع ودجز كلاسيكي تُقدّم كمنتج مجمد مناسب للمشويات وأطباق المشاركة وقوائم الضيافة. خيار تقطيع غني القوام لتنوع القوائم التجارية.',
    imageFile: 'tebara_foods_potato_wedges_packshot.png',
    culinaryEn: ['Grilled platters & roasts', 'Sharing appetizer boards', 'Pub-style & casual bistro menus'],
    culinaryAr: ['أطباق المشويات والروست', 'أطباق المشاركة والمقبلات', 'قوائم المطاعم والفنادق'],
    relatedSlugs: ['skin-on-potato-wedges', 'crinkle-wedges', 'skin-on-crinkle-wedges'],
    searchKeywords: ['wedges', 'classic wedges', 'ودجز', 'جوانح بطاطس'],
  },
  {
    sku: 'TEB-POT-004',
    slug: 'skin-on-potato-wedges',
    category: 'Wedges',
    family: 'potato-wedges',
    cutType: 'wedge-cut',
    skinOn: true,
    attributes: ['frozen', 'skin-on'],
    nameEn: 'Skin-On Potato Wedges',
    nameAr: 'بطاطس ودجز بقشرها',
    summaryEn: 'Wedge-shaped pieces retaining potato skin for rustic sides and grilled meats.',
    summaryAr: 'قطع بطاطس ودجز تحتفظ بقشرتها الطبيعية للأطباق الريفية والمشويات.',
    descriptionEn:
      'Wedge-shaped pieces retaining potato skin, presented as a frozen potato product for rustic sides and grilled meats. A distinct cut option for foodservice menus and product selection.',
    descriptionAr:
      'قطع بطاطس ودجز بقشرتها الطبيعية تُقدّم كمنتج مجمد للأطباق الجانبية ذات الطابع الريفي واللحوم المشوية. تمنح مظهراً طبيعياً مميزاً في تقديم الهوريكا والتجزئة.',
    imageFile: 'tebara_foods_skin_on_potato_wedges.png',
    culinaryEn: ['Rustic side dishes', 'Steak & grilled meat plates', 'Catering & hotel buffet service'],
    culinaryAr: ['الأطباق الجانبية الريفية', 'أطباق الستيك واللحوم المشوية', 'بوفيهات الفنادق وخدمات التموين'],
    relatedSlugs: ['classic-potato-wedges', 'crinkle-wedges', 'skin-on-crinkle-wedges'],
    searchKeywords: ['skin on wedges', 'rustic wedges', 'ودجز بقشرها', 'ودجز بقشرتها'],
  },
  {
    sku: 'TEB-POT-005',
    slug: 'crinkle-wedges',
    category: 'Wedges',
    family: 'potato-wedges',
    cutType: 'crinkle-cut',
    skinOn: false,
    attributes: ['frozen', 'peeled', 'ridged'],
    nameEn: 'Crinkle Wedges',
    nameAr: 'بطاطس ودجز مموجة',
    summaryEn: 'Wedge-shaped pieces with ridged surfaces for sharing platters and textured sides.',
    summaryAr: 'قطع بطاطس ودجز بأسطح مموجة لأطباق المشاركة والوجبات الجانبية الغنية بالقرمشة.',
    descriptionEn:
      'Wedge-shaped pieces with ridged surfaces, presented as a frozen potato product for sharing platters and textured sides. A distinct cut option for foodservice menus and product selection.',
    descriptionAr:
      'قطع بطاطس ودجز ذات حواف مموجة تُقدّم كمنتج مجمد لأطباق المشاركة والجوانب ذات الملمس المقرمش المميز. خيار لافت لتمييز قوائم خدمات الطعام.',
    imageFile: 'tebara_foods_crinkle_wedges_pack.png',
    culinaryEn: ['Textured sharing platters', 'Dipping-sauce baskets', 'Casual dining sides'],
    culinaryAr: ['أطباق المشاركة المقرمشة', 'سلال المقبلات مع الصوصات', 'أطباق جانبية للمطاعم'],
    relatedSlugs: ['classic-potato-wedges', 'skin-on-potato-wedges', 'skin-on-crinkle-wedges'],
    searchKeywords: ['crinkle wedges', 'ridged wedges', 'ودجز مموجة'],
  },
  {
    sku: 'TEB-POT-006',
    slug: 'skin-on-crinkle-wedges',
    category: 'Wedges',
    family: 'potato-wedges',
    cutType: 'crinkle-cut',
    skinOn: true,
    attributes: ['frozen', 'skin-on', 'ridged'],
    nameEn: 'Skin-On Crinkle Wedges',
    nameAr: 'بطاطس ودجز مموجة بقشرها',
    summaryEn: 'Ridged wedges with retained skin for rustic appetizer platters and barbecue menus.',
    summaryAr: 'قطع ودجز مموجة بقشرتها الطبيعية لأطباق المقبلات الريفية وقوائم الشواء.',
    descriptionEn:
      'Ridged wedges with retained skin, presented as a frozen potato product for rustic appetizer platters and barbecue menus. A distinct cut option for foodservice menus and product selection.',
    descriptionAr:
      'قطع ودجز مموجة تحتفظ بقشرتها الطبيعية، مصممة للمقبلات الريفية وقوائم الشواء والباربكيو. تجمع بين القوام المموج والطابع الطبيعي.',
    imageFile: 'tebara_foods_skin_on_crinkle_wedges.png',
    culinaryEn: ['Barbecue & smokehouse menus', 'Rustic appetizer platters', 'Loaded sharing sides'],
    culinaryAr: ['قوائم المشويات والباربكيو', 'أطباق المقبلات الريفية', 'أطباق المشاركة المحملة بالصوصات'],
    relatedSlugs: ['classic-potato-wedges', 'skin-on-potato-wedges', 'crinkle-wedges'],
    searchKeywords: ['skin on crinkle wedges', 'barbecue wedges', 'ودجز مموجة بقشرها'],
  },
  {
    sku: 'TEB-POT-007',
    slug: 'classic-potato-slices',
    category: 'Slices',
    family: 'potato-slices',
    cutType: 'round-cut',
    skinOn: false,
    attributes: ['frozen', 'peeled'],
    nameEn: 'Classic Potato Slices',
    nameAr: 'شرائح بطاطس دائرية كلاسيكية',
    summaryEn: 'Flat round potato slices for breakfast plates, layered dishes and sides.',
    summaryAr: 'شرائح بطاطس دائرية متجانسة لأطباق الإفطار والصواني والطبقات المخبوزة.',
    descriptionEn:
      'Flat round potato slices, presented as a frozen potato product for breakfast plates, layered dishes and sides. A distinct cut option for foodservice menus and product selection.',
    descriptionAr:
      'شرائح بطاطس دائرية مستوية تُقدّم كمنتج مجمد لأطباق الإفطار والأطباق المخبوزة متعددة الطبقات والجوانب. توفر تحضيراً سريعاً ومتجانساً في المطابخ التجارية.',
    imageFile: 'tebara_foods_classic_cut_potato_slices.png',
    culinaryEn: ['Breakfast plates & hotel buffets', 'Layered gratin & baked dishes', 'Pan-seared side accompaniments'],
    culinaryAr: ['أطباق الإفطار وبوفيهات الفنادق', 'الصواني المخبوزة والغراتان', 'الأطباق الجانبية المحمرة'],
    relatedSlugs: ['skin-on-potato-slices', 'crinkle-slices', 'skin-on-crinkle-slices'],
    searchKeywords: ['potato slices', 'round cut', 'شرائح بطاطس', 'حلقات بطاطس'],
  },
  {
    sku: 'TEB-POT-008',
    slug: 'skin-on-potato-slices',
    category: 'Slices',
    family: 'potato-slices',
    cutType: 'round-cut',
    skinOn: true,
    attributes: ['frozen', 'skin-on'],
    nameEn: 'Skin-On Potato Slices',
    nameAr: 'شرائح بطاطس دائرية بقشرها',
    summaryEn: 'Round slices with retained skin for rustic breakfast plates and vegetable sides.',
    summaryAr: 'شرائح بطاطس دائرية بقشرتها لأطباق الإفطار الريفية وتشكيلات الخضروات الجانبية.',
    descriptionEn:
      'Round slices with retained skin, presented as a frozen potato product for rustic breakfast plates and vegetable sides. A distinct cut option for foodservice menus and product selection.',
    descriptionAr:
      'شرائح بطاطس دائرية تحتفظ بقشرتها الطبيعية لأطباق الإفطار الريفية وجوانب الخضروات المشوية. خيار عملي بمظهر طبيعي لقطاعات الضيافة والتموين.',
    imageFile: 'tebara_foods_skin_on_potato_slices.png',
    culinaryEn: ['Rustic breakfast service', 'Roasted vegetable medleys', 'Bistro side platters'],
    culinaryAr: ['خدمة الإفطار الريفية', 'تشكيلات الخضروات المحمصة', 'أطباق البيسترو الجانبية'],
    relatedSlugs: ['classic-potato-slices', 'crinkle-slices', 'skin-on-crinkle-slices'],
    searchKeywords: ['skin on slices', 'rustic slices', 'شرائح بقشرها', 'حلقات بقشرها'],
  },
  {
    sku: 'TEB-POT-009',
    slug: 'crinkle-slices',
    category: 'Slices',
    family: 'potato-slices',
    cutType: 'crinkle-cut',
    skinOn: false,
    attributes: ['frozen', 'peeled', 'ridged'],
    nameEn: 'Crinkle Slices',
    nameAr: 'شرائح بطاطس مموجة',
    summaryEn: 'Round slices with a ridged surface for snack platters and dipping sauces.',
    summaryAr: 'شرائح بطاطس دائرية بسطح مموج لأطباق الوجبات الخفيفة وصلصات التغميس.',
    descriptionEn:
      'Round slices with a ridged surface, presented as a frozen potato product for snack platters and dipping sauces. A distinct cut option for foodservice menus and product selection.',
    descriptionAr:
      'شرائح بطاطس دائرية ذات سطح مموج تُقدّم كمنتج مجمد لأطباق الوجبات الخفيفة والتغميس. تصميم مموج يعزز التنوع الشكلي في قوائم المقبلات.',
    imageFile: 'tebara_crinkle_cut_frozen_potatoes.png',
    culinaryEn: ['Snack platters & sharables', 'Dipping-sauce baskets', 'Cafeteria & QSR sides'],
    culinaryAr: ['أطباق السناك والمشاركة', 'سلال التغميس', 'أطباق جانبية للكافيتريات'],
    relatedSlugs: ['classic-potato-slices', 'skin-on-potato-slices', 'skin-on-crinkle-slices'],
    searchKeywords: ['crinkle slices', 'ridged slices', 'شرائح مموجة'],
  },
  {
    sku: 'TEB-POT-010',
    slug: 'skin-on-crinkle-slices',
    category: 'Slices',
    family: 'potato-slices',
    cutType: 'crinkle-cut',
    skinOn: true,
    attributes: ['frozen', 'skin-on', 'ridged'],
    nameEn: 'Skin-On Crinkle Slices',
    nameAr: 'شرائح بطاطس مموجة بقشرها',
    summaryEn: 'Ridged slices retaining potato skin for rustic snacks and sharing plates.',
    summaryAr: 'شرائح بطاطس مموجة بقشرتها للوجبات الخفيفة الريفية وأطباق المشاركة.',
    descriptionEn:
      'Ridged slices retaining potato skin, presented as a frozen potato product for rustic snacks and sharing plates. A distinct cut option for foodservice menus and product selection.',
    descriptionAr:
      'شرائح بطاطس مموجة تحتفظ بقشرتها الطبيعية، مصممة للوجبات الخفيفة الريفية وأطباق المشاركة. تمنح تقديمات المطاعم والمقاهي مظهراً متميزاً.',
    imageFile: 'tebara_foods_skin_on_crinkle_slices.png',
    culinaryEn: ['Rustic sharing snacks', 'Specialty burger house sides', 'Appetizer combos'],
    culinaryAr: ['وجبات خفيفة للمشاركة', 'جوانب مطاعم البرجر المتخصصة', 'تشكيلات المقبلات'],
    relatedSlugs: ['classic-potato-slices', 'skin-on-potato-slices', 'crinkle-slices'],
    searchKeywords: ['skin on crinkle slices', 'شرائح مموجة بقشرها'],
  },
  {
    sku: 'TEB-POT-011',
    slug: 'blanched-potato-cubes',
    category: 'Potato Specialties',
    family: 'potato-specialties',
    cutType: 'cubed-cut',
    skinOn: false,
    attributes: ['frozen', 'peeled', 'blanched', 'specialty-bite'],
    nameEn: 'Blanched Potato Cubes',
    nameAr: 'مكعبات بطاطس مسلوقة جزئياً (Blanched)',
    summaryEn: 'Cubed potatoes identified as blanched on the artwork for soups, stews and mixed vegetable dishes.',
    summaryAr: 'مكعبات بطاطس مقطعة ومجهزة للسلق الجزئي، مناسبة للشوربات واليخنات وأطباق الخضروات المشكلة.',
    descriptionEn:
      'Cubed potatoes identified as blanched on the artwork, presented as a frozen potato product for soups, stews and mixed vegetable dishes. A distinct cut option for foodservice menus and product selection.',
    descriptionAr:
      'مكعبات بطاطس متساوية الحجم موضحة على العبوة كبطاطس مسلوقة جزئياً (Blanched)، مصممة لتحضير الشوربات واليخنات وأطباق الخضروات المختلطة بكفاءة عالية في المطابخ التجارية.',
    imageFile: 'tebara_foods_blanched_potato_cubes.png',
    culinaryEn: ['Soups & hearty stews', 'Mixed vegetable & curry bases', 'Central kitchen prep & catering'],
    culinaryAr: ['الشوربات واليخنات', 'أطباق الخضروات المشكلة والطواجن', 'التحضير المركزي وخدمات التموين'],
    relatedSlugs: ['classic-potato-wedges', 'skin-on-potato-wedges', 'classic-potato-slices'],
    searchKeywords: ['potato cubes', 'blanched cubes', 'diced cubes', 'مكعبات بطاطس', 'مسلوقة'],
  },
  {
    sku: 'TEB-POT-012',
    slug: 'potato-rissolees',
    category: 'Potato Specialties',
    family: 'potato-specialties',
    cutType: 'diced-cut',
    skinOn: false,
    attributes: ['frozen', 'peeled', 'specialty-bite'],
    nameEn: 'Potato Rissolees',
    nameAr: 'بطاطس ريزولي (مكعبات صغيرة)',
    summaryEn: 'Small diced potato pieces for breakfast hashes and plated side dishes.',
    summaryAr: 'قطع بطاطس مقطعة بمكعبات صغيرة مثالية لأطباق الإفطار الساخنة والأطباق الجانبية.',
    descriptionEn:
      'Small diced potato pieces, presented as a frozen potato product for breakfast hashes and plated side dishes. A distinct cut option for foodservice menus and product selection.',
    descriptionAr:
      'قطع بطاطس صغيرة بتقطيع دقيق (Rissolées) تُقدّم كمنتج مجمد مثالي لأطباق الإفطار الفندقية والـ Hash والأطباق الجانبية المنسقة.',
    imageFile: 'tebara_foods_diced_potato_rissolees.png',
    culinaryEn: ['Breakfast hashes & skillets', 'Plated main-course sides', 'Hotel buffet stations'],
    culinaryAr: ['أطباق الإفطار الفندقية', 'الأطباق الجانبية المنسقة', 'بوفيهات الفنادق'],
    relatedSlugs: ['classic-potato-wedges', 'skin-on-potato-wedges', 'classic-potato-slices'],
    searchKeywords: ['rissolees', 'rissolées', 'diced potato', 'ريزولي', 'مكعبات صغيرة'],
  },
  {
    sku: 'TEB-POT-013',
    slug: 'potato-balls',
    category: 'Potato Specialties',
    family: 'potato-specialties',
    cutType: 'whole-potatoes',
    skinOn: false,
    attributes: ['frozen', 'peeled', 'specialty-bite'],
    nameEn: 'Potato Balls',
    nameAr: 'كرات البطاطس',
    summaryEn: 'Rounded potato pieces for buffets, appetizers and sharing plates.',
    summaryAr: 'قطع بطاطس مستديرة متناسقة مثالية للبوفيهات والمقبلات وأطباق المشاركة.',
    descriptionEn:
      'Rounded potato pieces, presented as a frozen potato product for buffets, appetizers and sharing plates. A distinct cut option for foodservice menus and product selection.',
    descriptionAr:
      'كرات بطاطس متجانسة الشكل تُقدّم كمنتج مجمد للبوفيهات والمقبلات وأطباق المشاركة والضيافة الفندقية.',
    imageFile: 'tebara_foods_frozen_potato_balls.png',
    culinaryEn: ['Banquets & hotel buffets', 'Bite-sized appetizers', 'Kids menus & sharing trays'],
    culinaryAr: ['البوفيهات والمناسبات الفندقية', 'المقبلات الساخنة', 'وجبات الأطفال وأطباق المشاركة'],
    relatedSlugs: ['classic-potato-wedges', 'skin-on-potato-wedges', 'classic-potato-slices'],
    searchKeywords: ['potato balls', 'noisette', 'rounded potato', 'كرات بطاطس'],
  },
  {
    sku: 'TEB-POT-014',
    slug: 'whole-baby-potatoes',
    category: 'Potato Specialties',
    family: 'potato-specialties',
    cutType: 'whole-potatoes',
    skinOn: false,
    attributes: ['frozen', 'peeled', 'specialty-bite'],
    nameEn: 'Whole Baby Potatoes',
    nameAr: 'بطاطس صغيرة كاملة (بيبي بوتيتو)',
    summaryEn: 'Small whole potatoes for roast-style sides and catered meals.',
    summaryAr: 'حبات بطاطس صغيرة كاملة مثالية للأطباق المحمصة وخدمات التموين والولائم.',
    descriptionEn:
      'Small whole potatoes, presented as a frozen potato product for roast-style sides and catered meals. A distinct cut option for foodservice menus and product selection.',
    descriptionAr:
      'حبات بطاطس صغيرة كاملة مختارة بعناية تُقدّم كمنتج مجمد للأطباق المحمصة والوجبات المتميزة وخدمات التموين الفندقي.',
    imageFile: 'tebara_foods_whole_baby_potatoes.png',
    culinaryEn: ['Roast-style main accompaniments', 'Catering & banquet service', 'Stew & casserole recipes'],
    culinaryAr: ['مرافقات الأطباق المشوية والمحمصة', 'خدمات التموين والولائم', 'الطواجن والأطباق الكلاسيكية'],
    relatedSlugs: ['classic-potato-wedges', 'skin-on-potato-wedges', 'classic-potato-slices'],
    searchKeywords: ['whole baby potatoes', 'baby potatoes', 'بطاطس صغيرة', 'بيبي بوتيتو', 'بطاطس كاملة'],
  },
  {
    sku: 'TEB-POT-015',
    slug: 'skin-on-dipper-fries',
    category: 'Fries',
    family: 'dipper-fries',
    cutType: 'scoop-cut',
    skinOn: true,
    attributes: ['frozen', 'skin-on', 'scoop-shape'],
    nameEn: 'Skin-On Dipper Fries',
    nameAr: 'بطاطس ديبر مقوسة بقشرها',
    summaryEn: 'Curved scoop-cut fries retaining skin for loaded fries and thick dipping sauces.',
    summaryAr: 'شرائح بطاطس مقوسة (Scoop Cut) بقشرتها مثالية للبطاطس المحملة وصلصات التغميس الكثيفة.',
    descriptionEn:
      'Curved scoop-cut fries retaining skin, presented as a frozen potato product for loaded fries and thick dipping sauces. A distinct cut option for foodservice menus and product selection.',
    descriptionAr:
      'شرائح بطاطس مقوسة بتقطيع Scoop Cut تحتفظ بقشرتها الطبيعية، مصممة خصيصاً لأطباق البطاطس المحملة وصلصات التغميس الكثيفة.',
    imageFile: 'Tebara Frozen Skin-On Dipper Fries-1.webp',
    culinaryEn: ['Loaded fries & cheese bowls', 'Thick dipping-sauce pairings', 'Signature bar & burger sides'],
    culinaryAr: ['البطاطس المحملة بالجبن والصوصات', 'التغميس مع الصلصات الكثيفة', 'مقبلات مطاعم البرجر'],
    relatedSlugs: ['straight-cut-french-fries', 'crinkle-cut-fries', 'skin-on-steakhouse-fries'],
    searchKeywords: ['skin on dipper', 'scoop cut', 'ديبر بقشرها', 'بطاطس مقوسة'],
  },
  {
    sku: 'TEB-POT-016',
    slug: 'skin-on-steakhouse-fries',
    category: 'Fries',
    family: 'steakhouse-fries',
    cutType: 'wide-cut',
    skinOn: true,
    attributes: ['frozen', 'skin-on'],
    nameEn: 'Skin-On Steakhouse Fries',
    nameAr: 'بطاطس ستيك هاوس عريضة بقشرها',
    summaryEn: 'Wide-cut fries retaining skin for steakhouse plates and hearty sandwiches.',
    summaryAr: 'أصابع بطاطس عريضة التقطيع بقشرتها مثالية لأطباق الستيك هاوس والساندوتشات الغنية.',
    descriptionEn:
      'Wide-cut fries retaining skin, presented as a frozen potato product for steakhouse plates and hearty sandwiches. A distinct cut option for foodservice menus and product selection.',
    descriptionAr:
      'أصابع بطاطس عريضة التقطيع (Steakhouse Wide Cut) بقشرتها الطبيعية، مصممة لأطباق اللحوم والستيك والساندوتشات المشبعة.',
    imageFile: 'Tebara Foods Skin-On Steakhouse Fries-2.webp',
    culinaryEn: ['Steakhouse & grill menus', 'Hearty craft burgers', 'Premium rustic side portions'],
    culinaryAr: ['قوائم الستيك هاوس والمشويات', 'البرجر الفاخر والساندوتشات', 'حصص جانبية ريفية مشبعة'],
    relatedSlugs: ['straight-cut-french-fries', 'crinkle-cut-fries', 'skin-on-dipper-fries'],
    searchKeywords: ['skin on steakhouse', 'wide cut', 'ستيك هاوس بقشرها', 'عريضة بقشرها'],
  },
  {
    sku: 'TEB-POT-017',
    slug: 'dipper-fries',
    category: 'Fries',
    family: 'dipper-fries',
    cutType: 'scoop-cut',
    skinOn: false,
    attributes: ['frozen', 'peeled', 'scoop-shape'],
    nameEn: 'Dipper Fries',
    nameAr: 'بطاطس ديبر مقوسة (Scoop Cut)',
    summaryEn: 'Curved scoop-cut potato fries for dips, loaded fries and appetizer menus.',
    summaryAr: 'شرائح بطاطس مقوسة التقطيع مصممة للتغميس وأطباق البطاطس المحملة وقوائم المقبلات.',
    descriptionEn:
      'Curved scoop-cut potato fries, presented as a frozen potato product for dips, loaded fries and appetizer menus. A distinct cut option for foodservice menus and product selection.',
    descriptionAr:
      'شرائح بطاطس مقوسة بتقطيع Scoop Cut دون قشرة، مصممة لحمل الصلصات والمقبلات وأطباق البطاطس المحملة بسلاسة.',
    imageFile: 'Tebara Foods scoop-cut dipper fries-3.webp',
    culinaryEn: ['Appetizer dipping platters', 'Loaded sauce & topping dishes', 'Shareable QSR sides'],
    culinaryAr: ['أطباق التغميس والمقبلات', 'أطباق البطاطس المحملة بالصوصات', 'وجبات المشاركة'],
    relatedSlugs: ['straight-cut-french-fries', 'crinkle-cut-fries', 'skin-on-dipper-fries'],
    searchKeywords: ['dipper fries', 'scoop cut', 'ديبر', 'بطاطس مقوسة'],
  },
  {
    sku: 'TEB-POT-018',
    slug: 'skin-on-crinkle-cut-fries',
    category: 'Fries',
    family: 'crinkle-cut-fries',
    cutType: 'crinkle-cut',
    skinOn: true,
    attributes: ['frozen', 'skin-on', 'ridged'],
    nameEn: 'Skin-On Crinkle Cut Fries',
    nameAr: 'بطاطس مموجة بقشرها',
    summaryEn: 'Ridged fries retaining skin for rustic burger sides and dipping sauces.',
    summaryAr: 'أصابع بطاطس مموجة تحتفظ بقشرتها لأطباق البرجر الريفية وصلصات التغميس.',
    descriptionEn:
      'Ridged fries retaining skin, presented as a frozen potato product for rustic burger sides and dipping sauces. A distinct cut option for foodservice menus and product selection.',
    descriptionAr:
      'أصابع بطاطس مموجة الحواف تحتفظ بقشرتها الطبيعية، تمنح وجبات البرجر والضيافة طابعاً ريفياً وقرمشة بارزة.',
    imageFile: 'Tebara Foods Skin-On Crinkle Cut Fries-4.webp',
    culinaryEn: ['Rustic burger sides', 'Saucy appetizer baskets', 'Casual dining restaurants'],
    culinaryAr: ['جوانب البرجر الريفية', 'سلال المقبلات مع الصوصات', 'المطاعم العصرية'],
    relatedSlugs: ['straight-cut-french-fries', 'crinkle-cut-fries', 'skin-on-dipper-fries'],
    searchKeywords: ['skin on crinkle', 'ridged skin on', 'مموجة بقشرها', 'كرينكل بقشرها'],
  },
  {
    sku: 'TEB-POT-019',
    slug: 'skin-on-french-fries',
    category: 'Fries',
    family: 'classic-french-fries',
    cutType: 'straight-cut',
    skinOn: true,
    attributes: ['frozen', 'skin-on'],
    nameEn: 'Skin-On French Fries',
    nameAr: 'بطاطس فرينش فرايز مستقيمة بقشرها',
    summaryEn: 'Straight potato strips retaining skin for burgers and casual dining plates.',
    summaryAr: 'أصابع بطاطس مستقيمة تحتفظ بقشرتها الطبيعية لوجبات البرجر وأطباق المطاعم العصرية.',
    descriptionEn:
      'Straight potato strips retaining skin, presented as a frozen potato product for burgers and casual dining plates. A distinct cut option for foodservice menus and product selection.',
    descriptionAr:
      'أصابع بطاطس مستقيمة بقشرتها الطبيعية، تجمع بين الشكل الكلاسيكي للفرينش فرايز والطابع الريفي المفضل في مطاعم البرجر والضيافة.',
    imageFile: 'Tebara Foods skin-on French fries-5.webp',
    culinaryEn: ['Craft burger restaurants', 'Casual dining & grill sides', 'All-day café menus'],
    culinaryAr: ['مطاعم البرجر الحرفية', 'المشويات والمطاعم العصرية', 'قوائم الكافيهات'],
    relatedSlugs: ['straight-cut-french-fries', 'crinkle-cut-fries', 'skin-on-dipper-fries'],
    searchKeywords: ['skin on french fries', 'skin on straight', 'أصابع بقشرها', 'فرينش فرايز بقشرها'],
  },
  {
    sku: 'TEB-POT-020',
    slug: 'skin-on-steak-fries',
    category: 'Fries',
    family: 'steak-fries',
    cutType: 'thick-cut',
    skinOn: true,
    attributes: ['frozen', 'skin-on'],
    nameEn: 'Skin-On Steak Fries',
    nameAr: 'بطاطس ستيك سميكة بقشرها',
    summaryEn: 'Thick potato strips retaining skin for hearty grilled meals and steak plates.',
    summaryAr: 'أصابع بطاطس ستيك سميكة بقشرتها مثالية لوجبات الشواء وأطباق الستيك.',
    descriptionEn:
      'Thick potato strips retaining skin, presented as a frozen potato product for hearty grilled meals and steak plates. A distinct cut option for foodservice menus and product selection.',
    descriptionAr:
      'أصابع بطاطس ستيك سميكة التقطيع تحتفظ بقشرتها الطبيعية، مصممة لمرافقة وجبات الشواء الدسمة وأطباق الستيك الرئيسية.',
    imageFile: 'Tebara Foods Skin-On Steak Fries-6.webp',
    culinaryEn: ['Steak & rib plates', 'Chargrilled poultry mains', 'Hearty bistro platters'],
    culinaryAr: ['أطباق الستيك والريش', 'المشويات الدسمة والدجاج المشوي', 'أطباق البيسترو المشبعة'],
    relatedSlugs: ['straight-cut-french-fries', 'crinkle-cut-fries', 'skin-on-dipper-fries'],
    searchKeywords: ['skin on steak fries', 'thick cut skin on', 'ستيك بقشرها', 'سميكة بقشرها'],
  },
  {
    sku: 'TEB-POT-021',
    slug: 'steakhouse-fries-wide-cut',
    category: 'Fries',
    family: 'steakhouse-fries',
    cutType: 'wide-cut',
    skinOn: false,
    attributes: ['frozen', 'peeled'],
    nameEn: 'Steakhouse Fries Wide Cut',
    nameAr: 'بطاطس ستيك هاوس بتقطيع عريض',
    summaryEn: 'Broad potato strips for steak plates and substantial side portions.',
    summaryAr: 'شرائح بطاطس عريضة مقشرة مثالية لأطباق الستيك والحصص الجانبية المشبعة.',
    descriptionEn:
      'Broad potato strips, presented as a frozen potato product for steak plates and substantial side portions. A distinct cut option for foodservice menus and product selection.',
    descriptionAr:
      'أصابع بطاطس عريضة التقطيع (Wide Cut) توفر امتلاءً مميزاً وتوازناً مثالياً في التقديم بجانب أطباق الستيك والمشويات الرئيسية.',
    imageFile: 'Tebara Steakhouse Fries Wide Cut-7.webp',
    culinaryEn: ['Classic steakhouse mains', 'Substantial side portions', 'Full-service dining menus'],
    culinaryAr: ['أطباق الستيك هاوس الكلاسيكية', 'حصص جانبية مشبعة', 'مطاعم الخدمة الكاملة'],
    relatedSlugs: ['straight-cut-french-fries', 'crinkle-cut-fries', 'skin-on-dipper-fries'],
    searchKeywords: ['steakhouse wide cut', 'broad fries', 'ستيك هاوس عريضة', 'تقطيع عريض'],
  },
  {
    sku: 'TEB-POT-022',
    slug: 'shoestring-fries',
    category: 'Fries',
    family: 'shoestring-fries',
    cutType: 'thin-cut',
    skinOn: false,
    attributes: ['frozen', 'peeled'],
    nameEn: 'Shoestring Fries',
    nameAr: 'بطاطس شوسترينج رفيعة',
    summaryEn: 'Very thin potato strips for sandwiches, burgers and snack portions.',
    summaryAr: 'أصابع بطاطس رفيعة جداً مثالية للساندوتشات ووجبات البرجر وحصص السناك.',
    descriptionEn:
      'Very thin potato strips, presented as a frozen potato product for sandwiches, burgers and snack portions. A distinct cut option for foodservice menus and product selection.',
    descriptionAr:
      'أصابع بطاطس رفيعة جداً (Shoestring Thin Cut) مخصصة لخدمات الوجبات السريعة والساندوتشات وحصص التقديم الخفيفة والمقرمشة.',
    imageFile: 'Tebara Foods Frozen Shoestring Fries-8.webp',
    culinaryEn: ['QSR burgers & sandwiches', 'Snack cones & side cups', 'Fast-turnover foodservice counters'],
    culinaryAr: ['البرجر والساندوتشات السريعة', 'حصص السناك الخفيفة', 'مطاعم الخدمة السريعة'],
    relatedSlugs: ['straight-cut-french-fries', 'crinkle-cut-fries', 'skin-on-dipper-fries'],
    searchKeywords: ['shoestring', 'thin cut', 'julienne fries', 'شوسترينج', 'بطاطس رفيعة'],
  },
  {
    sku: 'TEB-POT-023',
    slug: 'skin-on-shoestring-fries',
    category: 'Fries',
    family: 'shoestring-fries',
    cutType: 'thin-cut',
    skinOn: true,
    attributes: ['frozen', 'skin-on'],
    nameEn: 'Skin-On Shoestring Fries',
    nameAr: 'بطاطس شوسترينج رفيعة بقشرها',
    summaryEn: 'Very thin potato strips retaining skin for rustic burger sides and snack baskets.',
    summaryAr: 'أصابع بطاطس رفيعة جداً بقشرتها لأطباق البرجر الريفية وسلال السناك.',
    descriptionEn:
      'Very thin potato strips retaining skin, presented as a frozen potato product for rustic burger sides and snack baskets. A distinct cut option for foodservice menus and product selection.',
    descriptionAr:
      'أصابع بطاطس رفيعة جداً تحتفظ بقشرتها الطبيعية، تمنح وجبات البرجر العصرية وسلال التقديم طابعاً ريفياً مميزاً.',
    imageFile: 'Tebara Foods Skin-On Shoestring Fries-9.webp',
    culinaryEn: ['Rustic burger sides', 'Specialty snack baskets', 'Street-food & gourmet trucks'],
    culinaryAr: ['جوانب البرجر الريفية', 'سلال الوجبات الخفيفة', 'عربات الطعام والمطاعم العصرية'],
    relatedSlugs: ['straight-cut-french-fries', 'crinkle-cut-fries', 'skin-on-dipper-fries'],
    searchKeywords: ['skin on shoestring', 'thin skin on', 'شوسترينج بقشرها', 'رفيعة بقشرها'],
  },
  {
    sku: 'TEB-POT-024',
    slug: 'steak-fries-thick-cut',
    category: 'Fries',
    family: 'steak-fries',
    cutType: 'thick-cut',
    skinOn: false,
    attributes: ['frozen', 'peeled'],
    nameEn: 'Steak Fries Thick Cut',
    nameAr: 'بطاطس ستيك بتقطيع سميك',
    summaryEn: 'Thick straight potato strips for steaks, grilled chicken and hearty sides.',
    summaryAr: 'أصابع بطاطس مستقيمة سميكة التقطيع لأطباق الستيك والدجاج المشوي والوجبات المشبعة.',
    descriptionEn:
      'Thick straight potato strips, presented as a frozen potato product for steaks, grilled chicken and hearty sides. A distinct cut option for foodservice menus and product selection.',
    descriptionAr:
      'أصابع بطاطس مستقيمة بتقطيع سميك (Thick Cut) توفر قواماً داخلياً غنياً وتوازناً مثالياً بجانب الستيك والدجاج المشوي.',
    imageFile: 'Tebara Foods steak fries packshot-10.webp',
    culinaryEn: ['Steaks & grilled chicken platters', 'Traditional pub & bistro sides', 'Catering main accompaniments'],
    culinaryAr: ['أطباق الستيك والدجاج المشوي', 'أطباق المطاعم الكلاسيكية', 'مرافقات الوجبات الرئيسية'],
    relatedSlugs: ['straight-cut-french-fries', 'crinkle-cut-fries', 'skin-on-dipper-fries'],
    searchKeywords: ['steak fries', 'thick cut', 'بطاطس ستيك', 'تقطيع سميك'],
  },
];

export const SEED_PRODUCTS: ProductItem[] = CATALOG_SEEDS.map(buildProductItem);

export const ASSET_MANIFEST: AssetManifestItem[] = [
  {
    id: 'asset-brand-logo',
    path: BRAND_LOGO_PATH,
    intendedDimensions: '156x52 (min width 120px, original aspect ratio preserved)',
    altEn: 'Tebara Foods official emblem logo',
    altAr: 'شعار Tebara Foods الرسمي',
    source: 'Supplied original brand artwork',
    approvalStatus: 'brand_authoritative',
  },
  {
    id: 'asset-v4-hero-composition',
    path: '/images/v4-hero-composition.jpg',
    intendedDimensions: '1600x900 (16:9 full-bleed cinematic hero)',
    altEn: 'Crispy golden straight-cut French fries beside forest-green packaging overlooking Egyptian potato fields',
    altAr: 'بطاطس مقلية ذهبية مقرمشة بجانب عبوة خضراء تطل على حقول البطاطس المصرية',
    source: 'V4 editorial photography (staging concept)',
    approvalStatus: 'staging_concept',
  },
  {
    id: 'asset-v4-packaging-collection',
    path: '/images/v4-packaging-collection.jpg',
    intendedDimensions: '1600x900 (16:9 retail & bulk packaging studio lineup)',
    altEn: 'Forest green, apple green, and transparent foodservice frozen potato packaging lineup',
    altAr: 'مجموعة عبوات التجزئة الخضراء وكيس الهوريكا الشفاف للبطاطس المجمدة',
    source: 'V4 packaging editorial photography (staging concept)',
    approvalStatus: 'staging_concept',
  },
  {
    id: 'asset-v4-horeca-kitchen',
    path: '/images/v4-horeca-kitchen.jpg',
    intendedDimensions: '1600x900 (16:9 commercial kitchen pass)',
    altEn: 'Chef plating golden French fries and potato wedges on a stainless commercial kitchen pass',
    altAr: 'شيف يقدم البطاطس المقلية والودجز الذهبية في مطبخ تجاري احترافي',
    source: 'V4 culinary foodservice photography (staging concept)',
    approvalStatus: 'staging_concept',
  },
  {
    id: 'asset-v4-iqf-sorting',
    path: '/images/v4-iqf-sorting.jpg',
    intendedDimensions: '1600x900 (16:9 IQF sorting & stainless cold-chain belt)',
    altEn: 'Uniform potato strips moving along a stainless steel individual quick freezing conveyor line',
    altAr: 'شرائح بطاطس متجانسة على خط التجميد السريع الفردي المصنوع من الفولاذ المقاوم للصدأ',
    source: 'V4 industrial processing photography (staging concept)',
    approvalStatus: 'staging_concept',
  },
  {
    id: 'asset-sourcing-harvest',
    path: '/images/sourcing-potato-harvest.jpg',
    intendedDimensions: '1600x900 (16:9 editorial sourcing)',
    altEn: 'Freshly harvested golden potatoes in woven field crates beside green potato crops',
    altAr: 'بطاطس طازجة محصودة في صناديق خشبية بجانب حقول خضراء',
    source: 'Staging editorial sourcing visual',
    approvalStatus: 'staging_concept',
  },
  ...CATALOG_SEEDS.map((item) => ({
    id: `asset-${item.slug}`,
    path: `/images/products/${item.imageFile}`,
    intendedDimensions: '900x900 (1:1 studio packshot)',
    altEn: `${item.nameEn} original extracted PDF packshot`,
    altAr: `صورة عبوة ${item.nameAr} الأصلية المستخرجة من الكتالوج`,
    source: 'Extracted directly from Tebara_Potato_Products_38901484.pdf',
    approvalStatus: 'brand_authoritative' as const,
  })),
];

export const SEED_RESOURCES: ResourceArticle[] = [
  {
    slug: 'requesting-commercial-specifications',
    category: 'documentation',
    approvalStatus: 'staging_concept',
    publishedDate: '2026-01-15',
    title: {
      en: 'How to Request Official Product Specifications & Documentation',
      ar: 'كيفية طلب المواصفات الرسمية ووثائق المنتجات التجارية',
    },
    excerpt: {
      en: 'A practical overview of what commercial buyers should include in an RFQ to receive accurate technical sheets, packaging formats, and export documentation.',
      ar: 'دليل عملي للمشترين التجاريين حول البيانات المطلوبة في طلب عرض السعر للحصول على بطاقات المواصفات وخيارات التغليف ووثائق التصدير.',
    },
    body: {
      en: [
        'Tebara Foods handles technical data sheets, packaging specifications, and export documentation through verified commercial inquiries so every buyer receives current, destination-appropriate documentation.',
        'When submitting an inquiry, include your target channel (HoReCa, Retail, Distribution, or Export), destination country, preferred cut profiles, and indicative order cadence.',
        'Once your inquiry is committed, our commercial team reviews your destination requirements and responds with the approved documentation package.',
      ],
      ar: [
        'تتعامل Tebara Foods مع بطاقات المواصفات الفنية وتفاصيل التغليف ووثائق التصدير عبر طلبات تجارية موثقة لضمان حصول كل شريك على أحدث الوثائق المتوافقة مع سوقه.',
        'عند إرسال طلب عرض سعر، يُنصح بتوضيح قناة البيع المستهدفة (الهوريكا، التجزئة، التوزيع، أو التصدير) ودولة الوجهة ونوع التقطيع المفضل والكمية التقديرية.',
        'بعد تسجيل طلبك برقم مرجعي معتمد، يقوم الفريق التجاري بمراجعة متطلبات الوجهة ومشاركة حزمة الوثائق المعتمدة.',
      ],
    },
  },
  {
    slug: 'frozen-potato-handling-cold-chain-guide',
    category: 'guide',
    approvalStatus: 'staging_concept',
    publishedDate: '2026-01-10',
    title: {
      en: 'Cold-Chain Handling & Preparation Best Practices for Foodservice Teams',
      ar: 'أفضل ممارسات سلسلة التبريد والتحضير لفرق المطابخ التجارية',
    },
    excerpt: {
      en: 'General operational guidelines for maintaining frozen potato quality from receiving bay to fryer basket.',
      ar: 'إرشادات تشغيلية عامة للحفاظ على جودة البطاطس المجمدة من استلام الشحنة وحتى التقديم.',
    },
    body: {
      en: [
        'Consistent cold-chain management is essential for preserving texture, golden color, and yield in frozen potato products. Keep cases sealed and stored at deep-freeze temperatures until immediate kitchen prep.',
        'Avoid thawing prior to frying and avoid overloading fryer baskets so oil temperature recovers rapidly for a crisp exterior and fluffy interior.',
        'Product-specific frying times, oil temperatures, and storage instructions are provided on the official technical sheet issued for each approved SKU.',
      ],
      ar: [
        'تعد إدارة سلسلة التبريد المستمرة عاملاً أساسياً للحفاظ على القرمشة واللون الذهبي وجودة البطاطس المجمدة. يُنصح بحفظ الكراتين مغلقة في درجات التجميد العميق حتى وقت التحضير المباشر.',
        'تجنب إذابة البطاطس قبل القلي أو تكديس سلة القلي بشكل زائد للحفاظ على استقرار حرارة الزيت والحصول على قشرة ذهبية مقرمشة وقوام داخلي متوازن.',
        'تُرفق تعليمات القلي والتخزين الدقيقة الخاصة بكل منتج في ورقة المواصفات الرسمية المعتمدة لكل صنف تجاري.',
      ],
    },
  },
];
