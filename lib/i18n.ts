import type { InquiryType, Locale, PackagingChannel, ProductCutType } from './types';

export interface Dictionary {
  locale: Locale;
  brandName: string;
  skipToContent: string;
  stagingNotice: string;
  nav: {
    home: string;
    about: string;
    products: string;
    workWithUs: string;
    quality: string;
    resources: string;
    contact: string;
    startInquiry: string;
    inquiryShortlist: string;
    languageSwitchLabel: string;
    openMenu: string;
    closeMenu: string;
  };
  dropdowns: {
    aboutItems: Array<{ label: string; desc: string; href: string }>;
    productsItems: Array<{ label: string; desc: string; href: string }>;
    workItems: Array<{ label: string; desc: string; href: string }>;
  };
  home: {
    heroHeadline: string;
    heroSubtitle: string;
    exploreProducts: string;
    startInquiry: string;
    rangeEyebrow: string;
    rangeTitle: string;
    rangeSubtitle: string;
    viewAllProducts: string;
    sourcingEyebrow: string;
    sourcingTitle: string;
    sourcingBody: string;
    sourcingSteps: Array<{ step: string; title: string; desc: string }>;
    sourcingCta: string;
    segmentsEyebrow: string;
    segmentsTitle: string;
    segmentsSubtitle: string;
    segments: Array<{ id: string; title: string; channel: string; desc: string; href: string }>;
    qualityEyebrow: string;
    qualityTitle: string;
    qualityBody: string;
    qualityPoints: string[];
    qualityCta: string;
    ctaTitle: string;
    ctaSubtitle: string;
    ctaButton: string;
    resourcesEyebrow: string;
    resourcesTitle: string;
    readArticle: string;
  };
  catalog: {
    title: string;
    subtitle: string;
    stagingBannerTitle: string;
    stagingBannerBody: string;
    searchPlaceholder: string;
    allCuts: string;
    allChannels: string;
    resetFilters: string;
    resultsCount: (count: number) => string;
    emptyTitle: string;
    emptyBody: string;
    quickView: string;
    viewDetails: string;
    addToShortlist: string;
    addedToShortlist: string;
    conceptLabel: string;
    verifiedLabel: string;
    noApprovedTitle: string;
    noApprovedBody: string;
    specificationsTitle: string;
    packagingTitle: string;
    variantsTitle: string;
    relatedTitle: string;
    backToCatalog: string;
    requestSpecCta: string;
  };
  shortlist: {
    title: string;
    emptyTitle: string;
    emptyBody: string;
    browseProducts: string;
    proceedToRfq: string;
    clearAll: string;
    remove: string;
    qtyLabel: string;
    nonPiiNote: string;
  };
  rfq: {
    pageTitle: string;
    pageSubtitle: string;
    formTitle: string;
    selectedProductsTitle: string;
    noSelectedProducts: string;
    addProductsLink: string;
    fullName: string;
    company: string;
    businessEmail: string;
    phone: string;
    country: string;
    inquiryType: string;
    estimatedVolume: string;
    packagingPreference: string;
    orderFrequency: string;
    targetDeliveryDate: string;
    requirements: string;
    requirementsPlaceholder: string;
    privacyText: string;
    privacyLink: string;
    submitButton: string;
    submittingButton: string;
    receiptTitle: string;
    receiptSubtitle: string;
    referenceLabel: string;
    notificationPendingNote: string;
    startAnother: string;
    verifiedContactsTitle: string;
    pendingContactsNote: string;
    optionalTag: string;
  };
  cutLabels: Record<ProductCutType, string>;
  channelLabels: Record<PackagingChannel, string>;
  inquiryTypeLabels: Record<InquiryType, string>;
  footer: {
    tagline: string;
    navigationTitle: string;
    commercialTitle: string;
    legalTitle: string;
    contactTitle: string;
    privacy: string;
    terms: string;
    adminLink: string;
    pendingContactText: string;
    copyright: string;
  };
}

const en: Dictionary = {
  locale: 'en',
  brandName: 'Tebara Foods',
  skipToContent: 'Skip to main content',
  stagingNotice:
    'Staging Preview — Concept product visuals and packaging directions are shown for brand review and do not represent confirmed commercial inventory.',
  nav: {
    home: 'Home',
    about: 'About',
    products: 'Products',
    workWithUs: 'Work with us',
    quality: 'Quality',
    resources: 'Resources',
    contact: 'Contact',
    startInquiry: 'Start an Inquiry',
    inquiryShortlist: 'Inquiry Shortlist',
    languageSwitchLabel: 'العربية',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
  },
  dropdowns: {
    aboutItems: [
      {
        label: 'Brand Story & Identity',
        desc: 'Egyptian-inspired agricultural identity and commercial philosophy.',
        href: '/en/about',
      },
      {
        label: 'Field-to-Freezer Flow',
        desc: 'How potato selection, cutting, freezing, and cold-chain handling align.',
        href: '/en/about#sourcing',
      },
      {
        label: 'Resources & Guides',
        desc: 'Commercial documentation guidance and operational best practices.',
        href: '/en/resources',
      },
    ],
    productsItems: [
      {
        label: 'All Frozen Potato Products',
        desc: 'Explore cuts, packaging concepts, and build an inquiry shortlist.',
        href: '/en/products',
      },
      {
        label: 'Straight Cut Fries',
        desc: 'Classic straight-cut strips for foodservice, retail, and export.',
        href: '/en/products/straight-cut-fries',
      },
      {
        label: 'Crinkle Cut Fries',
        desc: 'Ridged frozen potato cut with elevated texture and crispness.',
        href: '/en/products/crinkle-cut-fries',
      },
      {
        label: 'Potato Wedges',
        desc: 'Hearty wedge cuts suited for casual dining and modern retail.',
        href: '/en/products/potato-wedges',
      },
    ],
    workItems: [
      {
        label: 'HoReCa & Foodservice',
        desc: 'Consistent frozen potato supply tailored for kitchens and hospitality.',
        href: '/en/work-with-us#horeca',
      },
      {
        label: 'Retail Chains',
        desc: 'Consumer-facing frozen potato ranges and commercial assortment support.',
        href: '/en/work-with-us#retail',
      },
      {
        label: 'Distribution & Export',
        desc: 'Regional distribution partnerships and cross-border export inquiries.',
        href: '/en/work-with-us#export',
      },
    ],
  },
  home: {
    heroHeadline: 'From field to future.',
    heroSubtitle:
      'Explore Tebara Foods frozen potato products built for commercial kitchens, retail assortments, and international distribution partners. Select cuts, review packaging directions, and submit a tailored B2B inquiry.',
    exploreProducts: 'Explore Products',
    startInquiry: 'Start an Inquiry',
    rangeEyebrow: 'Product Portfolio',
    rangeTitle: 'Frozen potato cuts built for commercial consistency',
    rangeSubtitle:
      'Discover our core frozen potato portfolio—from classic straight-cut strips to crinkle-cut fries, wedges, and transparent foodservice pack concepts.',
    viewAllProducts: 'Explore full catalog',
    sourcingEyebrow: 'Agricultural Rhythm',
    sourcingTitle: 'Rooted in disciplined potato sourcing and cold-chain care',
    sourcingBody:
      'Inspired by Egypt’s deep agricultural heritage, Tebara Foods organizes its product journey around careful raw material selection, uniform cutting, rapid freezing, and transparent commercial documentation.',
    sourcingSteps: [
      {
        step: '01',
        title: 'Variety Selection',
        desc: 'Evaluating potato dry-matter and sugar balance suited for uniform frying performance.',
      },
      {
        step: '02',
        title: 'Precision Cutting & Blanching',
        desc: 'Uniform cut geometry designed for dependable portion control and golden frying color.',
      },
      {
        step: '03',
        title: 'Individual Quick Freezing',
        desc: 'Rapid freezing steps intended to protect internal texture and exterior crispness.',
      },
      {
        step: '04',
        title: 'Cold-Chain Commercial Dispatch',
        desc: 'Structured specification sheets and B2B coordination for domestic and export buyers.',
      },
    ],
    sourcingCta: 'Read our brand story',
    segmentsEyebrow: 'Work With Us',
    segmentsTitle: 'Structured commercial pathways for every buyer segment',
    segmentsSubtitle:
      'Whether you manage multi-unit restaurant kitchens, retail frozen aisles, regional distribution, or export logistics, start with a clear commercial brief.',
    segments: [
      {
        id: 'horeca',
        title: 'HoReCa & Foodservice',
        channel: 'Restaurants, Hotels & Catering',
        desc: 'Bulk foodservice packaging concepts and consistent frying performance for professional kitchens.',
        href: '/en/work-with-us#horeca',
      },
      {
        id: 'retail',
        title: 'Retail & Supermarkets',
        channel: 'Modern Trade & Grocery',
        desc: 'Distinctive retail packaging direction built for shelf clarity and everyday household appeal.',
        href: '/en/work-with-us#retail',
      },
      {
        id: 'distribution',
        title: 'Regional Distribution',
        channel: 'Wholesale & Cold-Chain Partners',
        desc: 'Reliable commercial coordination, pallet planning, and clear specification documentation.',
        href: '/en/work-with-us#distribution',
      },
      {
        id: 'export',
        title: 'International Export',
        channel: 'Cross-Border Trade',
        desc: 'Destination-aligned documentation guidance and structured RFQ intake for export markets.',
        href: '/en/work-with-us#export',
      },
    ],
    qualityEyebrow: 'Quality & Documentation',
    qualityTitle: 'Transparent specifications—zero unverified claims',
    qualityBody:
      'Commercial food buyers require verifiable documentation rather than marketing slogans. Tebara Foods shares official technical specifications, packaging sheets, and approved certificates directly upon commercial verification.',
    qualityPoints: [
      'Official product technical sheets issued per approved SKU',
      'Verified quality & export certificates published only once formally audited',
      'Dedicated B2B inquiry tracking with unique RFQ reference numbers',
    ],
    qualityCta: 'View quality & documentation',
    ctaTitle: 'Ready to discuss your frozen potato requirements?',
    ctaSubtitle:
      'Build a product shortlist from our catalog or submit your channel, destination, and packaging needs directly to the Tebara Foods commercial team.',
    ctaButton: 'Start an Inquiry',
    resourcesEyebrow: 'Commercial Resources',
    resourcesTitle: 'Guides & documentation overview',
    readArticle: 'Read guide',
  },
  catalog: {
    title: 'Frozen Potato Products',
    subtitle:
      'Browse cut profiles, inspect packaging directions, and add items to your non-binding B2B inquiry shortlist.',
    stagingBannerTitle: 'Staging Concept Catalog',
    stagingBannerBody:
      'The products displayed below are staging-only brand concepts prepared for design and commercial workflow review. Pack sizes, cut specs, and availability are confirmed via formal specification sheets.',
    searchPlaceholder: 'Search products by cut or channel...',
    allCuts: 'All Cuts',
    allChannels: 'All Channels',
    resetFilters: 'Reset filters',
    resultsCount: (count: number) => `${count} ${count === 1 ? 'product' : 'products'} shown`,
    emptyTitle: 'No matching products found',
    emptyBody: 'Try adjusting your search keywords or resetting the cut and channel filters.',
    quickView: 'Quick View',
    viewDetails: 'View Details',
    addToShortlist: 'Add to Shortlist',
    addedToShortlist: 'Added to Shortlist',
    conceptLabel: 'Staging Concept',
    verifiedLabel: 'Approved SKU',
    noApprovedTitle: 'Official Commercial Catalog Under Final Release',
    noApprovedBody:
      'Verified commercial SKUs are currently being finalized for public listing. Submit a direct B2B inquiry to request approved product specifications and sample coordination.',
    specificationsTitle: 'Indicative Specifications',
    packagingTitle: 'Packaging Direction',
    variantsTitle: 'Available Concept Formats',
    relatedTitle: 'Related Cuts & Formats',
    backToCatalog: 'Back to all products',
    requestSpecCta: 'Request Specifications & Quote',
  },
  shortlist: {
    title: 'Inquiry Shortlist',
    emptyTitle: 'Your inquiry shortlist is empty',
    emptyBody:
      'Add frozen potato cuts or packaging formats from our catalog to pre-fill your B2B RFQ.',
    browseProducts: 'Explore Products',
    proceedToRfq: 'Proceed to RFQ Form',
    clearAll: 'Clear all',
    remove: 'Remove',
    qtyLabel: 'Indicative units / cases',
    nonPiiNote: 'Saved locally in your browser using product identifiers only (no personal data stored).',
  },
  rfq: {
    pageTitle: 'Start a Commercial Inquiry',
    pageSubtitle:
      'Share your buyer profile, destination market, and selected products. Your inquiry is recorded with a unique RFQ reference for our commercial team.',
    formTitle: 'B2B Request for Quotation (RFQ)',
    selectedProductsTitle: 'Selected Products from Shortlist',
    noSelectedProducts: 'No specific products selected yet — you can submit a general commercial inquiry or add items from our catalog.',
    addProductsLink: 'Browse product catalog',
    fullName: 'Full Name',
    company: 'Company / Organization',
    businessEmail: 'Business Email',
    phone: 'Phone / WhatsApp',
    country: 'Destination Country / Market',
    inquiryType: 'Inquiry Type',
    estimatedVolume: 'Estimated Volume / Cadence',
    packagingPreference: 'Packaging Preference',
    orderFrequency: 'Expected Order Frequency',
    targetDeliveryDate: 'Target Delivery Window',
    requirements: 'Commercial Requirements & Notes',
    requirementsPlaceholder:
      'Share target cut specifications, destination port or city, required documentation, or sample requests...',
    privacyText:
      'I acknowledge that Tebara Foods will process these commercial inquiry details solely to respond to my B2B request in accordance with the',
    privacyLink: 'Privacy Policy draft',
    submitButton: 'Submit Commercial Inquiry',
    submittingButton: 'Recording inquiry...',
    receiptTitle: 'Commercial Inquiry Recorded',
    receiptSubtitle:
      'Your RFQ has been committed to Tebara Foods commercial operations. Keep your reference number below for follow-up.',
    referenceLabel: 'RFQ Reference Number',
    notificationPendingNote:
      'Notification dispatch is queued in our delivery outbox. Because verified SMTP/email delivery is configured during production launch, your inquiry remains safely stored in our staff CRM queue.',
    startAnother: 'Submit another inquiry',
    verifiedContactsTitle: 'Verified Corporate Channels',
    pendingContactsNote:
      'Official telephone, corporate email, and headquarters address will be published here once formally verified by Tebara Foods management. Please use the B2B inquiry form to reach the team directly.',
    optionalTag: '(Optional)',
  },
  cutLabels: {
    'straight-cut': 'Straight Cut',
    'crinkle-cut': 'Crinkle Cut',
    wedges: 'Potato Wedges',
    'foodservice-pack': 'HoReCa Pack',
  },
  channelLabels: {
    horeca: 'HoReCa',
    retail: 'Retail',
    distribution: 'Distribution',
    export: 'Export',
  },
  inquiryTypeLabels: {
    horeca_supply: 'HoReCa / Foodservice Supply',
    retail_supply: 'Retail / Supermarket Supply',
    distribution: 'Regional Distribution Partnership',
    export_inquiry: 'International Export Inquiry',
    specifications_samples: 'Technical Specifications & Samples',
    general_inquiry: 'General Commercial Inquiry',
  },
  footer: {
    tagline: 'From field to future. Frozen potato products for commercial kitchens, retail, and export partners.',
    navigationTitle: 'Navigation',
    commercialTitle: 'Commercial Pathways',
    legalTitle: 'Governance & Legal',
    contactTitle: 'Commercial Contact',
    privacy: 'Privacy Policy (Draft)',
    terms: 'Terms of Use (Draft)',
    adminLink: 'Staff Portal',
    pendingContactText:
      'Verified phone, email, and office details will be published upon official corporate release. Submit an inquiry online at any time.',
    copyright: `© ${new Date().getFullYear()} Tebara Foods. All rights reserved.`,
  },
};

const ar: Dictionary = {
  locale: 'ar',
  brandName: 'Tebara Foods',
  skipToContent: 'الانتقال إلى المحتوى الرئيسي',
  stagingNotice:
    'نسخة معاينة تجريبية — تُعرض صور المنتجات وتوجهات التغليف لأغراض مراجعة الهوية وسير العمل ولا تمثل مخزوناً تجارياً مؤكداً.',
  nav: {
    home: 'الرئيسية',
    about: 'عن الشركة',
    products: 'المنتجات',
    workWithUs: 'اعمل معنا',
    quality: 'الجودة',
    resources: 'المصادر',
    contact: 'اتصل بنا',
    startInquiry: 'ابدأ طلب عرض سعر',
    inquiryShortlist: 'قائمة الاستفسار',
    languageSwitchLabel: 'English',
    openMenu: 'فتح قائمة التنقل',
    closeMenu: 'إغلاق قائمة التنقل',
  },
  dropdowns: {
    aboutItems: [
      {
        label: 'قصة العلامة والهوية',
        desc: 'هوية زراعية مستوحاة من الأصالة المصرية ورؤية تجارية حديثة.',
        href: '/ar/about',
      },
      {
        label: 'مسار التوريد والتجميد',
        desc: 'كيف تتكامل مراحل انتقاء البطاطس والتقطيع والتجميد وسلسلة التبريد.',
        href: '/ar/about#sourcing',
      },
      {
        label: 'المصادر والأدلة',
        desc: 'إرشادات طلب المواصفات الرسمية وأفضل ممارسات التحضير.',
        href: '/ar/resources',
      },
    ],
    productsItems: [
      {
        label: 'جميع منتجات البطاطس المجمدة',
        desc: 'استكشف أنواع التقطيع وتوجهات التغليف وأضفها لقائمة الاستفسار.',
        href: '/ar/products',
      },
      {
        label: 'بطاطس أصابع مستقيمة',
        desc: 'تقطيع كلاسيكي متجانس لقطاعات الهوريكا والتجزئة والتصدير.',
        href: '/ar/products/straight-cut-fries',
      },
      {
        label: 'بطاطس مموجة',
        desc: 'شرائح مموجة بقرمشة بارزة لقوائم المطاعم ومتاجر التجزئة.',
        href: '/ar/products/crinkle-cut-fries',
      },
      {
        label: 'بطاطس ودجز',
        desc: 'قطع ودجز غنية ومثالية للمطاعم والفنادق ومتاجر التجزئة.',
        href: '/ar/products/potato-wedges',
      },
    ],
    workItems: [
      {
        label: 'الفنادق والمطاعم والضيافة (HoReCa)',
        desc: 'توريد بطاطس مجمدة بأداء قلي ثابت للمطابخ التجارية.',
        href: '/ar/work-with-us#horeca',
      },
      {
        label: 'سلاسل التجزئة والسوبر ماركت',
        desc: 'تشكيلة بطاطس مجمدة بهوية واضحة وجذابة لأرفف البيع بالتجزئة.',
        href: '/ar/work-with-us#retail',
      },
      {
        label: 'التوزيع الإقليمي والتصدير',
        desc: 'شراكات توزيع وطلبات تصدير دولية بوثائق منظمة.',
        href: '/ar/work-with-us#export',
      },
    ],
  },
  home: {
    heroHeadline: 'من الحقل إلى المستقبل',
    heroSubtitle:
      'استكشف منتجات البطاطس المجمدة من Tebara Foods المصممة للمطابخ التجارية وسلاسل التجزئة وشركاء التوزيع والتصدير. اختر الأصناف المناسبة وأرسل طلب عرض سعر مخصصاً لمتطلبات عملك.',
    exploreProducts: 'استكشف المنتجات',
    startInquiry: 'ابدأ طلب عرض سعر',
    rangeEyebrow: 'مجموعة المنتجات',
    rangeTitle: 'تشكيلة بطاطس مجمدة مصممة للثبات التجاري',
    rangeSubtitle:
      'تعرّف على تشكيلة منتجات البطاطس المجمدة الأساسية — من الأصابع المستقيمة والبطاطس المموجة إلى الودجز ونماذج تغليف الهوريكا الشفافة.',
    viewAllProducts: 'عرض الكتالوج الكامل',
    sourcingEyebrow: 'الإيقاع الزراعي',
    sourcingTitle: 'منهجية منضبطة في انتقاء البطاطس والعناية بسلسلة التبريد',
    sourcingBody:
      'بإلهام من الإرث الزراعي المصري، تبني Tebara Foods رحلة منتجاتها على اختيار الأصناف الملائمة للقلي، والتقطيع الدقيق، والتجميد السريع، والشفافية الكاملة في الوثائق التجارية.',
    sourcingSteps: [
      {
        step: '01',
        title: 'انتقاء الأصناف الزراعية',
        desc: 'تقييم نسبة المادة الجافة وتوازن السكريات بما يلائم القلي التجاري المتجانس.',
      },
      {
        step: '02',
        title: 'التقطيع الدقيق والسلق الجزئي',
        desc: 'تجانس في مقاسات الشرائح يمنح ثباتاً في التقديم ولوناً ذهبياً متوازناً.',
      },
      {
        step: '03',
        title: 'التجميد السريع الفردي',
        desc: 'مراحل تجميد مدروسة للحفاظ على القرمشة الخارجية والقوام الداخلي الطري.',
      },
      {
        step: '04',
        title: 'التجهيز والتوريد التجاري',
        desc: 'بطاقات مواصفات منظمة وتنسيق تجاري مباشر لعملاء السوق المحلي والتصدير.',
      },
    ],
    sourcingCta: 'اقرأ قصة العلامة التجارية',
    segmentsEyebrow: 'اعمل معنا',
    segmentsTitle: 'مسارات تجارية واضحة لكل قطاع أعمال',
    segmentsSubtitle:
      'سواء كنت تدير مطابخ مطاعم وفنادق، أو أرفف تجميد في سلاسل التجزئة، أو عمليات توزيع وتصدير، نبدأ معك بمواصفات واضحة.',
    segments: [
      {
        id: 'horeca',
        title: 'الفنادق والمطاعم والضيافة',
        channel: 'المطاعم والفنادق وخدمات التموين',
        desc: 'توجهات تغليف للجملة وأداء قلي متسق يلبي وتيرة المطابخ الاحترافية.',
        href: '/ar/work-with-us#horeca',
      },
      {
        id: 'retail',
        title: 'سلاسل التجزئة والسوبر ماركت',
        channel: 'التجارة الحديثة ومتاجر الأغذية',
        desc: 'تصميم عبوات تجزئة واضحة الهوية وجذابة على أرفف المجمدات.',
        href: '/ar/work-with-us#retail',
      },
      {
        id: 'distribution',
        title: 'التوزيع الإقليمي',
        channel: 'الموزعون وشركاء التبريد',
        desc: 'تنسيق تجاري منظم ووثائق فنية واضحة لعمليات التوريد بالجملة.',
        href: '/ar/work-with-us#distribution',
      },
      {
        id: 'export',
        title: 'التصدير الدولي',
        channel: 'التجارة العابرة للحدود',
        desc: 'استقبال منظم لطلبات التصدير وتوجيه الوثائق وفق متطلبات دولة الوجهة.',
        href: '/ar/work-with-us#export',
      },
    ],
    qualityEyebrow: 'الجودة والوثائق',
    qualityTitle: 'مواصفات شفافة دون ادعاءات غير موثقة',
    qualityBody:
      'يعتمد المشترون التجاريون على الوثائق المعتمدة لا الشعارات العامة. تشارك Tebara Foods بطاقات المواصفات الرسمية والشهادات المعتمدة فقط عند توثيقها وإصدارها رسمياً.',
    qualityPoints: [
      'إصدار بطاقات مواصفات فنية رسمية لكل صنف تجاري معتمد',
      'نشر شهادات الجودة والتصدير فقط بعد استكمال الاعتماد الرسمي',
      'متابعة منظمة لطلبات عروض الأسعار عبر أرقام مرجعية فريدة',
    ],
    qualityCta: 'استعراض الجودة والوثائق',
    ctaTitle: 'هل أنت مستعد لمناقشة احتياجاتك من البطاطس المجمدة؟',
    ctaSubtitle:
      'اختر المنتجات المطلوبة من الكتالوج أو أرسل تفاصيل قطاع عملك والوجهة والتغليف مباشرة إلى الفريق التجاري في Tebara Foods.',
    ctaButton: 'ابدأ طلب عرض سعر',
    resourcesEyebrow: 'مصادر تجارية',
    resourcesTitle: 'الأدلة والوثائق الاسترشادية',
    readArticle: 'اقرأ الدليل',
  },
  catalog: {
    title: 'منتجات البطاطس المجمدة',
    subtitle:
      'تصفح أنواع التقطيع وتوجهات التغليف، وأضف الأصناف المناسبة إلى قائمة الاستفسار التجاري.',
    stagingBannerTitle: 'كتالوج تجريبي للمعاينة',
    stagingBannerBody:
      'الأصناف المعروضة أدناه هي نماذج أولية للمعاينة ومراجعة الهوية وسير العمل التجاري، ولا تمثل مخزوناً نهائياً أو أوزاناً معتمدة. يتم تأكيد المواصفات الرسمية عبر طلب عرض السعر.',
    searchPlaceholder: 'ابحث باسم الصنف أو نوع التقطيع...',
    allCuts: 'جميع الأنواع',
    allChannels: 'جميع القنوات',
    resetFilters: 'إعادة تعيين التصفية',
    resultsCount: (count: number) => `عرض ${count} ${count === 1 ? 'منتج' : 'منتجات'}`,
    emptyTitle: 'لا توجد منتجات مطابقة',
    emptyBody: 'جرّب تعديل كلمات البحث أو إعادة تعيين خيارات التصفية.',
    quickView: 'معاينة سريعة',
    viewDetails: 'عرض التفاصيل',
    addToShortlist: 'أضف إلى قائمة الاستفسار',
    addedToShortlist: 'تمت الإضافة للقائمة',
    conceptLabel: 'نموذج معاينة',
    verifiedLabel: 'صنف معتمد',
    noApprovedTitle: 'جاري اعتماد الكتالوج التجاري الرسمي',
    noApprovedBody:
      'يتم حالياً استكمال اعتماد الأصناف التجارية الرسمية للنشر العام. يمكنك إرسال طلب تجاري مباشر للحصول على المواصفات المعتمدة.',
    specificationsTitle: 'المواصفات الاسترشادية',
    packagingTitle: 'توجه التغليف',
    variantsTitle: 'خيارات النماذج المتاحة',
    relatedTitle: 'أصناف أخرى ذات صلة',
    backToCatalog: 'العودة إلى جميع المنتجات',
    requestSpecCta: 'طلب المواصفات وعرض السعر',
  },
  shortlist: {
    title: 'قائمة الاستفسار التجاري',
    emptyTitle: 'قائمة الاستفسار فارغة حالياً',
    emptyBody: 'أضف أصناف البطاطس المجمدة من الكتالوج لتعبئة طلب عرض السعر التجاري تلقائياً.',
    browseProducts: 'استكشف المنتجات',
    proceedToRfq: 'المتابعة إلى نموذج الطلب',
    clearAll: 'مسح القائمة',
    remove: 'إزالة',
    qtyLabel: 'الكمية التقديرية / الكراتين',
    nonPiiNote: 'يتم حفظ اختيارات المنتجات فقط محلياً في المتصفح دون تخزين أي بيانات شخصية.',
  },
  rfq: {
    pageTitle: 'ابدأ طلب عرض سعر تجاري',
    pageSubtitle:
      'شاركنا بيانات شركتك والسوق المستهدف والمنتجات المختارة، وسيتم تسجيل طلبك برقم مرجعي فريد للمتابعة مع فريقنا التجاري.',
    formTitle: 'نموذج طلب عرض السعر (B2B RFQ)',
    selectedProductsTitle: 'المنتجات المختارة من القائمة',
    noSelectedProducts:
      'لم تختر منتجات محددة بعد — يمكنك إرسال استفسار تجاري عام أو اختيار أصناف من الكتالوج.',
    addProductsLink: 'تصفح كتالوج المنتجات',
    fullName: 'الاسم الكامل',
    company: 'اسم الشركة أو المؤسسة',
    businessEmail: 'البريد الإلكتروني الرسمي للعمل',
    phone: 'رقم الهاتف أو واتساب',
    country: 'دولة الوجهة / السوق المستهدف',
    inquiryType: 'نوع الطلب التجاري',
    estimatedVolume: 'الكمية التقديرية',
    packagingPreference: 'تفضيل التغليف',
    orderFrequency: 'تكرار الطلب المتوقع',
    targetDeliveryDate: 'موعد التوريد المستهدف',
    requirements: 'تفاصيل المتطلبات التجارية والملاحظات',
    requirementsPlaceholder:
      'اذكر نوع التقطيع المطلوب، الميناء أو المدينة المستهدفة، الوثائق المطلوبة، أو طلب العينات...',
    privacyText:
      'أقرّ بأن Tebara Foods ستعالج بيانات هذا الاستفسار التجاري حصرياً للرد على طلبي وفقاً لـ',
    privacyLink: 'مسودة سياسة الخصوصية',
    submitButton: 'إرسال الطلب التجاري',
    submittingButton: 'جاري تسجيل الطلب...',
    receiptTitle: 'تم تسجيل طلب عرض السعر بنجاح',
    receiptSubtitle:
      'تم حفظ طلبك التجاري في نظام Tebara Foods. احتفظ بالرقم المرجعي أدناه للمتابعة مع الفريق المختص.',
    referenceLabel: 'الرقم المرجعي للطلب',
    notificationPendingNote:
      'تم إدراج إشعار الطلب في قائمة الإرسال. وحتى تفعيل بريد الإشعارات الإنتاجي، يبقى طلبك محفوظاً بالكامل في لوحة المتابعة الداخلية.',
    startAnother: 'إرسال طلب جديد',
    verifiedContactsTitle: 'قنوات التواصل الرسمية الموثقة',
    pendingContactsNote:
      'سيتم نشر أرقام الهاتف والبريد المؤسسي وعنوان المقر الرسمي هنا فور اعتمادها نهائياً من إدارة Tebara Foods. يرجى استخدام نموذج الطلب التجاري للتواصل المباشر.',
    optionalTag: '(اختياري)',
  },
  cutLabels: {
    'straight-cut': 'أصابع مستقيمة',
    'crinkle-cut': 'بطاطس مموجة',
    wedges: 'بطاطس ودجز',
    'foodservice-pack': 'عبوة هوريكا',
  },
  channelLabels: {
    horeca: 'الهوريكا',
    retail: 'التجزئة',
    distribution: 'التوزيع',
    export: 'التصدير',
  },
  inquiryTypeLabels: {
    horeca_supply: 'توريد الفنادق والمطاعم (HoReCa)',
    retail_supply: 'توريد سلاسل التجزئة والسوبر ماركت',
    distribution: 'شراكة توزيع إقليمي',
    export_inquiry: 'طلب تصدير دولي',
    specifications_samples: 'طلب المواصفات الفنية والعينات',
    general_inquiry: 'استفسار تجاري عام',
  },
  footer: {
    tagline: 'من الحقل إلى المستقبل. منتجات بطاطس مجمدة للمطابخ التجارية وقطاع التجزئة وشركاء التصدير.',
    navigationTitle: 'التنقل',
    commercialTitle: 'المسارات التجارية',
    legalTitle: 'الحوكمة والسياسات',
    contactTitle: 'التواصل التجاري',
    privacy: 'سياسة الخصوصية (مسودة)',
    terms: 'شروط الاستخدام (مسودة)',
    adminLink: 'بوابة الإدارة',
    pendingContactText:
      'سيتم نشر بيانات الهاتف والبريد والعنوان الموثقة فور الإطلاق المؤسسي الرسمي. يمكنك إرسال طلبك التجاري إلكترونياً في أي وقت.',
    copyright: `© ${new Date().getFullYear()} Tebara Foods. جميع الحقوق محفوظة.`,
  },
};

export function isValidLocale(value: string): value is Locale {
  return value === 'en' || value === 'ar';
}

export function getDictionary(locale: Locale): Dictionary {
  return locale === 'ar' ? ar : en;
}
