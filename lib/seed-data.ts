import type { AssetManifestItem, ProductItem, ResourceArticle, SiteSettings } from './types';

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
    source: 'V4 bespoke editorial photography (staging concept)',
    approvalStatus: 'staging_concept',
  },
  {
    id: 'asset-v4-packaging-collection',
    path: '/images/v4-packaging-collection.jpg',
    intendedDimensions: '1600x900 (16:9 retail & bulk packaging studio lineup)',
    altEn: 'Forest green, apple green, and transparent foodservice frozen potato packaging lineup',
    altAr: 'مجموعة عبوات التجزئة الخضراء وكيس الهوريكا الشفاف للبطاطس المجمدة',
    source: 'V4 bespoke packaging photography (staging concept)',
    approvalStatus: 'staging_concept',
  },
  {
    id: 'asset-v4-horeca-kitchen',
    path: '/images/v4-horeca-kitchen.jpg',
    intendedDimensions: '1600x900 (16:9 commercial kitchen pass)',
    altEn: 'Chef plating golden French fries and potato wedges on a stainless commercial kitchen pass',
    altAr: 'شيف يقدم البطاطس المقلية والودجز الذهبية في مطبخ تجاري احترافي',
    source: 'V4 bespoke culinary foodservice photography (staging concept)',
    approvalStatus: 'staging_concept',
  },
  {
    id: 'asset-v4-iqf-sorting',
    path: '/images/v4-iqf-sorting.jpg',
    intendedDimensions: '1600x900 (16:9 IQF sorting & stainless cold-chain belt)',
    altEn: 'Uniform potato strips moving along a stainless steel individual quick freezing conveyor line',
    altAr: 'شرائح بطاطس متجانسة على خط التجميد السريع الفردي المصنوع من الفولاذ المقاوم للصدأ',
    source: 'V4 bespoke industrial processing photography (staging concept)',
    approvalStatus: 'staging_concept',
  },
  {
    id: 'asset-straight-cut',
    path: '/images/product-straight-cut.jpg',
    intendedDimensions: '1200x900 (4:3 catalog visual)',
    altEn: 'Golden straight-cut frozen potato fries served on a light ceramic plate',
    altAr: 'بطاطس أصابع مستقيمة ذهبية مقرمشة على طبق خزفي فاتح',
    source: 'Staging concept visual — replace with approved commercial photography',
    approvalStatus: 'staging_concept',
  },
  {
    id: 'asset-crinkle-cut',
    path: '/images/product-crinkle-cut.jpg',
    intendedDimensions: '1200x900 (4:3 catalog visual)',
    altEn: 'Crispy ridged crinkle-cut French fries plated on neutral stone',
    altAr: 'بطاطس مموجة ذهبية مقرمشة على طبق خزفي طبيعي',
    source: 'Staging concept visual — replace with approved commercial photography',
    approvalStatus: 'staging_concept',
  },
  {
    id: 'asset-potato-wedges',
    path: '/images/product-potato-wedges.jpg',
    intendedDimensions: '1200x900 (4:3 catalog visual)',
    altEn: 'Golden skin-on potato wedges with light herbs on stoneware',
    altAr: 'بطاطس ودجز ذهبية بقشرتها مع أعشاب خفيفة على طبق خزفي',
    source: 'Staging concept visual — replace with approved commercial photography',
    approvalStatus: 'staging_concept',
  },
  {
    id: 'asset-horeca-pack',
    path: '/images/product-horeca-pack.jpg',
    intendedDimensions: '1200x900 (4:3 packaging concept)',
    altEn: 'Transparent and forest-green HoReCa frozen fries packaging concept in a commercial kitchen',
    altAr: 'نموذج عبوة هوريكا شفافة باللون الأخضر لبطاطس مجمدة في مطبخ تجاري',
    source: 'Staging packaging concept — illustrative only, not verified commercial inventory',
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
];

export const SEED_PRODUCTS: ProductItem[] = [
  {
    id: 'prod-straight-cut-fries',
    slug: 'straight-cut-fries',
    family: 'frozen-potato',
    cutType: 'straight-cut',
    status: 'published',
    approvalStatus: 'staging_concept',
    name: { en: 'Straight Cut Fries', ar: 'بطاطس أصابع مستقيمة' },
    summary: {
      en: 'Classic straight-cut frozen potato strips developed for consistent frying performance across foodservice, retail, and export channels.',
      ar: 'بطاطس أصابع مستقيمة مجمدة مطورة لأداء قلي متجانس لقطاعات الفنادق والمطاعم والتجزئة والتصدير.',
    },
    description: {
      en: 'Designed as the core frozen potato line for Tebara Foods commercial partners. Exact cut dimensions, coating options, carton dimensions, and shelf-life sheets are confirmed upon commercial specification request.',
      ar: 'تم تصميم هذا الصنف ليكون المنتج الأساسي لشركاء Tebara Foods التجاريين. يتم تأكيد مقاسات التقطيع وخيارات التغليف وبيانات الصلاحية عبر طلب المواصفات الرسمية.',
    },
    imageUrl: '/images/product-straight-cut.jpg',
    imageAlt: {
      en: 'Golden straight-cut fries plated in natural light (staging concept)',
      ar: 'بطاطس أصابع مستقيمة ذهبية في إضاءة طبيعية (نموذج تجريبي)',
    },
    gallery: [
      {
        url: '/images/product-straight-cut.jpg',
        alt: {
          en: 'Straight Cut Fries culinary serving concept',
          ar: 'تقديم بطاطس أصابع مستقيمة — نموذج تجريبي',
        },
      },
      {
        url: '/images/v4-packaging-collection.jpg',
        alt: {
          en: 'Retail and bulk packaging collection concept',
          ar: 'تشكيلة عبوات التجزئة والهوريكا — نموذج تجريبي',
        },
      },
    ],
    channels: ['horeca', 'retail', 'distribution', 'export'],
    packagingNote: {
      en: 'Illustrative concept formats (retail pouch & transparent HoReCa bag). Final pack weights and pallet configurations are confirmed per commercial agreement.',
      ar: 'أشكال تغليف استرشادية لمرحلة المعاينة (عبوات تجزئة وأكياس هوريكا شفافة). تُعتمد الأوزان والمواصفات النهائية عند التعاقد.',
    },
    specifications: [
      {
        label: { en: 'Product Family', ar: 'عائلة المنتج' },
        value: { en: 'Frozen Potato Products', ar: 'منتجات البطاطس المجمدة' },
      },
      {
        label: { en: 'Cut Style', ar: 'نوع التقطيع' },
        value: { en: 'Straight Cut', ar: 'أصابع مستقيمة' },
      },
      {
        label: { en: 'Target Channels', ar: 'القنوات المستهدفة' },
        value: { en: 'HoReCa, Retail, Distribution, Export', ar: 'الهوريكا، التجزئة، التوزيع، التصدير' },
      },
      {
        label: { en: 'Commercial Specification Sheet', ar: 'ورقة المواصفات الفنية' },
        value: { en: 'Issued upon verified B2B inquiry', ar: 'تُرسل عند تقديم طلب تجاري معتمد' },
      },
    ],
    variants: [
      {
        id: 'var-sc-horeca',
        code: 'CONCEPT-SC-HORECA',
        label: { en: 'Foodservice Bulk Concept', ar: 'نموذج تغليف الجملة والهوريكا' },
        channel: 'horeca',
        packConcept: {
          en: 'Transparent foodservice pouch concept (final net weight confirmed on spec sheet)',
          ar: 'نموذج كيس شفاف لخدمات الطعام (يُحدد الوزن الصافي في ورقة المواصفات)',
        },
        approvalStatus: 'staging_concept',
      },
      {
        id: 'var-sc-retail',
        code: 'CONCEPT-SC-RETAIL',
        label: { en: 'Retail Pack Concept', ar: 'نموذج عبوة التجزئة' },
        channel: 'retail',
        packConcept: {
          en: 'Green-and-white retail pouch concept (pack sizes subject to final approval)',
          ar: 'نموذج عبوة تجزئة باللونين الأخضر والأبيض (تخضع الأوزان للاعتماد النهائي)',
        },
        approvalStatus: 'staging_concept',
      },
    ],
    updatedAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'prod-crinkle-cut-fries',
    slug: 'crinkle-cut-fries',
    family: 'frozen-potato',
    cutType: 'crinkle-cut',
    status: 'published',
    approvalStatus: 'staging_concept',
    name: { en: 'Crinkle Cut Fries', ar: 'بطاطس مموجة' },
    summary: {
      en: 'Distinctive ridged frozen potato cut offering extra surface texture for retail assortments and commercial kitchen menus.',
      ar: 'بطاطس مموجة مجمدة ذات حواف مقرمشة تمنح قواماً مميزاً لقوائم المطاعم وأرفف التجزئة.',
    },
    description: {
      en: 'Crinkle Cut Fries expand menu presentation and sauce retention for casual dining, QSR concepts, and retail frozen aisles. Commercial cut specs, case counts, and export documentation are shared directly with qualified buyers.',
      ar: 'تمنح البطاطس المموجة تنوعاً مميزاً للمطاعم وسلاسل الوجبات السريعة وقطاع التجزئة. تُشارك المواصفات الفنية وتفاصيل الكراتين ووثائق التصدير مباشرة مع المشترين التجاريين.',
    },
    imageUrl: '/images/product-crinkle-cut.jpg',
    imageAlt: {
      en: 'Crispy golden crinkle-cut fries on stoneware (staging concept)',
      ar: 'بطاطس مموجة ذهبية مقرمشة على طبق خزفي (نموذج تجريبي)',
    },
    gallery: [
      {
        url: '/images/product-crinkle-cut.jpg',
        alt: {
          en: 'Crinkle Cut Fries serving concept',
          ar: 'تقديم بطاطس مموجة — نموذج تجريبي',
        },
      },
      {
        url: '/images/v4-packaging-collection.jpg',
        alt: {
          en: 'Retail frozen pouch lineup concept',
          ar: 'تشكيلة عبوات التجزئة — نموذج تجريبي',
        },
      },
    ],
    channels: ['horeca', 'retail', 'distribution', 'export'],
    packagingNote: {
      en: 'Staging catalog concept. Retail and foodservice packaging options are finalized during commercial onboarding.',
      ar: 'نموذج كتالوج تجريبي. يتم اعتماد خيارات التغليف للتجزئة والهوريكا أثناء التنسيق التجاري.',
    },
    specifications: [
      {
        label: { en: 'Product Family', ar: 'عائلة المنتج' },
        value: { en: 'Frozen Potato Products', ar: 'منتجات البطاطس المجمدة' },
      },
      {
        label: { en: 'Cut Style', ar: 'نوع التقطيع' },
        value: { en: 'Crinkle Cut', ar: 'تقطيع مموج' },
      },
      {
        label: { en: 'Target Channels', ar: 'القنوات المستهدفة' },
        value: { en: 'HoReCa, Retail, Distribution, Export', ar: 'الهوريكا، التجزئة، التوزيع، التصدير' },
      },
      {
        label: { en: 'Commercial Specification Sheet', ar: 'ورقة المواصفات الفنية' },
        value: { en: 'Issued upon verified B2B inquiry', ar: 'تُرسل عند تقديم طلب تجاري معتمد' },
      },
    ],
    variants: [
      {
        id: 'var-cc-retail',
        code: 'CONCEPT-CC-RETAIL',
        label: { en: 'Retail Pack Concept', ar: 'نموذج عبوة التجزئة' },
        channel: 'retail',
        packConcept: {
          en: 'Retail frozen pouch concept (final dimensions confirmed upon launch)',
          ar: 'نموذج كيس تجزئة مجمد (تُعتمد الأبعاد والأوزان عند الإطلاق)',
        },
        approvalStatus: 'staging_concept',
      },
      {
        id: 'var-cc-horeca',
        code: 'CONCEPT-CC-HORECA',
        label: { en: 'Foodservice Bulk Concept', ar: 'نموذج تغليف الجملة والهوريكا' },
        channel: 'horeca',
        packConcept: {
          en: 'Commercial kitchen bulk format concept',
          ar: 'نموذج عبوة جملة للمطابخ التجارية',
        },
        approvalStatus: 'staging_concept',
      },
    ],
    updatedAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'prod-potato-wedges',
    slug: 'potato-wedges',
    family: 'frozen-potato',
    cutType: 'wedges',
    status: 'published',
    approvalStatus: 'staging_concept',
    name: { en: 'Potato Wedges', ar: 'بطاطس ودجز' },
    summary: {
      en: 'Hearty wedge-cut frozen potatoes suited for casual dining, hotel room service, catering, and modern retail ranges.',
      ar: 'بطاطس ودجز مجمدة ذات قوام غني مثالية للمطاعم والفنادق وخدمات الضيافة ومتاجر التجزئة الحديثة.',
    },
    description: {
      en: 'Prepared as a versatile companion to Straight Cut and Crinkle Cut lines. Skin-on or seasoned profiles, cooking parameters, and export packaging specs are tailored to approved commercial specifications.',
      ar: 'صنف مكمل لمجموعة الأصابع المستقيمة والمموجة، وتُحدد خيارات التتبيل والقشرة ومعايير الطهي والتغليف وفقاً للمواصفات التجارية المعتمدة.',
    },
    imageUrl: '/images/product-potato-wedges.jpg',
    imageAlt: {
      en: 'Golden potato wedges plated in natural morning light (staging concept)',
      ar: 'بطاطس ودجز ذهبية في إضاءة طبيعية (نموذج تجريبي)',
    },
    gallery: [
      {
        url: '/images/product-potato-wedges.jpg',
        alt: {
          en: 'Potato Wedges serving concept',
          ar: 'تقديم بطاطس ودجز — نموذج تجريبي',
        },
      },
      {
        url: '/images/v4-horeca-kitchen.jpg',
        alt: {
          en: 'HoReCa kitchen service presentation concept',
          ar: 'تقديم بطاطس ودجز في مطبخ الضيافة — نموذج تجريبي',
        },
      },
    ],
    channels: ['horeca', 'retail', 'export'],
    packagingNote: {
      en: 'Staging concept entry. Exact seasoning, skin-on/peeled spec, and net weights are verified in formal technical sheets.',
      ar: 'صنف تجريبي للمعاينة. يتم تأكيد خيارات التتبيل والوزن الصافي في بطاقات المواصفات الفنية الرسمية.',
    },
    specifications: [
      {
        label: { en: 'Product Family', ar: 'عائلة المنتج' },
        value: { en: 'Frozen Potato Products', ar: 'منتجات البطاطس المجمدة' },
      },
      {
        label: { en: 'Cut Style', ar: 'نوع التقطيع' },
        value: { en: 'Wedges', ar: 'ودجز' },
      },
      {
        label: { en: 'Target Channels', ar: 'القنوات المستهدفة' },
        value: { en: 'HoReCa, Retail, Export', ar: 'الهوريكا، التجزئة، التصدير' },
      },
      {
        label: { en: 'Commercial Specification Sheet', ar: 'ورقة المواصفات الفنية' },
        value: { en: 'Issued upon verified B2B inquiry', ar: 'تُرسل عند تقديم طلب تجاري معتمد' },
      },
    ],
    variants: [
      {
        id: 'var-wd-horeca',
        code: 'CONCEPT-WD-HORECA',
        label: { en: 'HoReCa Bulk Concept', ar: 'نموذج تغليف الهوريكا' },
        channel: 'horeca',
        packConcept: {
          en: 'Foodservice master-carton concept (details provided in spec sheet)',
          ar: 'نموذج كرتون جملة لخدمات الطعام (التفاصيل في ورقة المواصفات)',
        },
        approvalStatus: 'staging_concept',
      },
      {
        id: 'var-wd-retail',
        code: 'CONCEPT-WD-RETAIL',
        label: { en: 'Retail Pack Concept', ar: 'نموذج عبوة التجزئة' },
        channel: 'retail',
        packConcept: {
          en: 'Consumer retail pouch concept (subject to commercial approval)',
          ar: 'نموذج عبوة تجزئة للمستهلك (خاضع للاعتماد التجاري)',
        },
        approvalStatus: 'staging_concept',
      },
    ],
    updatedAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'prod-horeca-transparent-pack',
    slug: 'horeca-transparent-pack-concept',
    family: 'frozen-potato',
    cutType: 'foodservice-pack',
    status: 'published',
    approvalStatus: 'staging_concept',
    name: { en: 'HoReCa Foodservice Pack Concept', ar: 'نموذج عبوة الهوريكا الشفافة' },
    summary: {
      en: 'Illustrative transparent bulk packaging direction enabling quick visual inspection of cut uniformity in professional kitchens.',
      ar: 'توجه تغليف استرشادي شفاف للجملة يتيح للفرق المطبخية فحص تجانس التقطيع بسهولة وسرعة.',
    },
    description: {
      en: 'Presented strictly as a staging packaging concept guided by the Tebara Foods brand direction. Final bag material, case weights, cold-chain labeling, and palletization are confirmed with buyers once commercial SKUs are released.',
      ar: 'يُعرض هذا الصنف كنموذج تغليف تجريبي وفق الهوية البصرية لـ Tebara Foods. يتم تأكيد خامات العبوة والأوزان وملصقات سلسلة التبريد والطبليات مع المشترين عند طرح الأصناف التجارية الرسمية.',
    },
    imageUrl: '/images/product-horeca-pack.jpg',
    imageAlt: {
      en: 'Unbranded transparent green-accented foodservice frozen fries bag concept',
      ar: 'نموذج كيس شفاف بلمسة خضراء لبطاطس مجمدة لقطاع الهوريكا',
    },
    gallery: [
      {
        url: '/images/product-horeca-pack.jpg',
        alt: {
          en: 'Transparent HoReCa pack concept on stainless prep counter',
          ar: 'نموذج عبوة الهوريكا الشفافة في مطبخ تجهيز تجاري',
        },
      },
      {
        url: '/images/v4-packaging-collection.jpg',
        alt: {
          en: 'Foodservice and retail pouch packaging collection concept',
          ar: 'مجموعة عبوات الجملة والتجزئة — نموذج تجريبي',
        },
      },
    ],
    channels: ['horeca', 'distribution', 'export'],
    packagingNote: {
      en: 'Concept packaging only — not confirmed commercial inventory or verified pack weight.',
      ar: 'نموذج تغليف تجريبي فقط — لا يمثل مخزوناً تجارياً مؤكداً أو وزناً معتمداً.',
    },
    specifications: [
      {
        label: { en: 'Packaging Direction', ar: 'توجه التغليف' },
        value: { en: 'Transparent window foodservice pouch (concept)', ar: 'كيس شفاف لخدمات الطعام (نموذج تجريبي)' },
      },
      {
        label: { en: 'Target Channels', ar: 'القنوات المستهدفة' },
        value: { en: 'HoReCa, Regional Distribution, Export', ar: 'الهوريكا، التوزيع الإقليمي، التصدير' },
      },
      {
        label: { en: 'Status', ar: 'الحالة' },
        value: { en: 'Staging Concept — Specifications on Request', ar: 'نموذج معاينة — المواصفات عند الطلب' },
      },
    ],
    variants: [
      {
        id: 'var-hp-bulk',
        code: 'CONCEPT-HP-BULK',
        label: { en: 'Transparent Bulk Bag Concept', ar: 'نموذج كيس الجملة الشفاف' },
        channel: 'horeca',
        packConcept: {
          en: 'Illustrative transparent foodservice bag direction (net weight confirmed upon commercial release)',
          ar: 'توجه استرشادي لكيس هوريكا شفاف (يُعتمد الوزن الصافي عند الإطلاق التجاري)',
        },
        approvalStatus: 'staging_concept',
      },
    ],
    updatedAt: '2026-01-01T00:00:00.000Z',
  },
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
