import type {
  InquiryType,
  Locale,
  PackagingChannel,
  ProductAttribute,
  ProductCategory,
  ProductCutType,
  ProductFamily,
} from './types';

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
    featuredSelectionLabel: string;
    discoverCutsTitle: string;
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
    primaryCategoryLabel: string;
    stagingBannerTitle: string;
    stagingBannerBody: string;
    searchPlaceholder: string;
    allCategories: string;
    allFamilies: string;
    allCuts: string;
    allSkinOptions: string;
    skinOnOnly: string;
    peeledOnly: string;
    allAttributes: string;
    allChannels: string;
    categoryFilterLabel: string;
    familyFilterLabel: string;
    cutFilterLabel: string;
    skinFilterLabel: string;
    attributeFilterLabel: string;
    channelFilterLabel: string;
    activeFiltersLabel: string;
    resetFilters: string;
    resultsCount: (count: number) => string;
    emptyTitle: string;
    emptyBody: string;
    quickView: string;
    viewDetails: string;
    addToShortlist: string;
    addedToShortlist: string;
    requestQuoteCta: string;
    requestInfoCta: string;
    contactSalesCta: string;
    specDownloadPendingTitle: string;
    specDownloadPendingNote: string;
    conceptLabel: string;
    verifiedLabel: string;
    noApprovedTitle: string;
    noApprovedBody: string;
    specificationsTitle: string;
    packagingTitle: string;
    culinaryApplicationsTitle: string;
    customerSegmentsTitle: string;
    variantsTitle: string;
    relatedTitle: string;
    alternativeCutsTitle: string;
    backToCatalog: string;
    requestSpecCta: string;
    foodserviceBannerTitle: string;
    foodserviceBannerBody: string;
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
    quickAddProductLabel: string;
    quickAddPlaceholder: string;
    quickAddButton: string;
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
  categoryLabels: Record<ProductCategory, string>;
  familyLabels: Record<ProductFamily, string>;
  cutLabels: Record<ProductCutType, string>;
  attributeLabels: Record<ProductAttribute, string>;
  channelLabels: Record<PackagingChannel, string>;
  inquiryTypeLabels: Record<InquiryType, string>;
  footer: {
    tagline: string;
    navigationTitle: string;
    categoriesTitle: string;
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
    'Staging Preview — Packaging packshots and commercial product presentation are displayed for catalogue review. Unverified specifications and net weights require formal commercial confirmation.',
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
        label: 'All 24 Frozen Potato Products',
        desc: 'Browse the complete catalogue across Fries, Wedges, Slices, and Specialties.',
        href: '/en/products',
      },
      {
        label: 'Fries Collection (12 Products)',
        desc: 'Classic Straight, Crinkle, Shoestring, Dipper, Steak & Steakhouse cuts.',
        href: '/en/products?category=Fries',
      },
      {
        label: 'Potato Wedges (4 Products)',
        desc: 'Classic, Skin-On, Crinkle, and Skin-On Crinkle wedge profiles.',
        href: '/en/products?category=Wedges',
      },
      {
        label: 'Potato Slices (4 Products)',
        desc: 'Round classic, skin-on, and crinkle-sliced formats.',
        href: '/en/products?category=Slices',
      },
      {
        label: 'Potato Specialties (4 Products)',
        desc: 'Blanched Cubes, Potato Rissolees, Potato Balls, and Whole Baby Potatoes.',
        href: '/en/products?category=Potato+Specialties',
      },
      {
        label: 'Skin-On Potato Selection',
        desc: 'Filter rustic skin-on cuts across fries, wedges, and slices.',
        href: '/en/products?skinOn=skin-on',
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
      'Explore Tebara Foods 24-product frozen potato catalogue built for commercial kitchens, retail assortments, and international distribution partners. Compare cuts, filter by skin-on or specialty format, and submit a tailored B2B inquiry.',
    exploreProducts: 'Explore Products',
    startInquiry: 'Start an Inquiry',
    rangeEyebrow: 'Explore Our Potato Range',
    rangeTitle: 'Frozen potato cuts built for commercial consistency',
    rangeSubtitle:
      'Discover 24 specialized cuts spanning classic French fries, crinkle, shoestring, scoop-cut dipper fries, wide-cut steakhouse fries, wedges, slices, and specialty formats.',
    featuredSelectionLabel: 'Featured Product Selection',
    discoverCutsTitle: 'Discover Different Cuts',
    viewAllProducts: 'Explore full 24-product catalogue',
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
        desc: 'Products for foodservice kitchens seeking uniform cuts and consistent frying performance.',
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
      'Build a product shortlist from our 24-SKU catalogue or submit your channel, destination, and packaging needs directly to the Tebara Foods commercial team.',
    ctaButton: 'Start an Inquiry',
    resourcesEyebrow: 'Commercial Resources',
    resourcesTitle: 'Guides & documentation overview',
    readArticle: 'Read guide',
  },
  catalog: {
    title: 'Frozen Potato Catalogue',
    subtitle:
      'Explore all 24 Tebara Foods frozen potato products across Fries, Wedges, Slices, and Potato Specialties. Filter by family, cut profile, or skin finish and build your B2B inquiry list.',
    primaryCategoryLabel: 'Frozen Potatoes',
    stagingBannerTitle: 'Commercial Review & Unverified Specifications Notice',
    stagingBannerBody:
      'All 24 canonical Tebara Foods packshots are integrated below. Artwork displays an illustrative 2.5 kg label; confirmed net weights, nutrition tables, cooking parameters, storage temperatures, and shelf-life values require formal commercial specification release via RFQ.',
    searchPlaceholder: 'Search by product name, cut, French fries, skin-on, Arabic or English...',
    allCategories: 'All Categories',
    allFamilies: 'All Families',
    allCuts: 'All Cut Types',
    allSkinOptions: 'All Skin Finishes',
    skinOnOnly: 'Skin-On',
    peeledOnly: 'Peeled / Classic',
    allAttributes: 'All Attributes',
    allChannels: 'All Segments',
    categoryFilterLabel: 'Category',
    familyFilterLabel: 'Product Family',
    cutFilterLabel: 'Cut Profile',
    skinFilterLabel: 'Skin Profile',
    attributeFilterLabel: 'Attribute',
    channelFilterLabel: 'Customer Segment',
    activeFiltersLabel: 'Active filters',
    resetFilters: 'Clear all filters',
    resultsCount: (count: number) => `Showing ${count} of 24 products`,
    emptyTitle: 'No matching potato products found',
    emptyBody:
      'Try clearing one or more filters or searching with broader cut names such as fries, wedges, slices, or skin-on.',
    quickView: 'Quick View',
    viewDetails: 'View Product',
    addToShortlist: 'Add to Enquiry List',
    addedToShortlist: 'Added to Enquiry List',
    requestQuoteCta: 'Request a Quote',
    requestInfoCta: 'Request Product Information',
    contactSalesCta: 'Contact Sales',
    specDownloadPendingTitle: 'Downloadable Technical Sheet',
    specDownloadPendingNote:
      'Technical PDF specification sheets are issued individually upon verified B2B request to ensure destination compliance (not yet published for open download).',
    conceptLabel: 'Commercial Spec Pending',
    verifiedLabel: 'Approved SKU',
    noApprovedTitle: 'Official Commercial Catalog Under Final Release',
    noApprovedBody:
      'Verified commercial SKUs are currently being finalized for public listing. Submit a direct B2B inquiry to request approved product specifications and sample coordination.',
    specificationsTitle: 'Commercial & Specification Overview',
    packagingTitle: 'Packaging & Verification Disclosure',
    culinaryApplicationsTitle: 'Suggested Culinary & Menu Applications',
    customerSegmentsTitle: 'Target Buyer Segments',
    variantsTitle: 'Available Supply Formats',
    relatedTitle: 'Recommended Related Cuts',
    alternativeCutsTitle: 'Alternative Cuts in This Range',
    backToCatalog: 'Return to product catalogue',
    requestSpecCta: 'Request Quote & Specifications',
    foodserviceBannerTitle: 'Products for Foodservice & Multi-Channel Buyers',
    foodserviceBannerBody:
      'Need multiple cuts for burgers, grilled mains, breakfast service, or retail freezers? Add any combination of SKUs to your enquiry list and submit one consolidated RFQ.',
  },
  shortlist: {
    title: 'Multi-Product Enquiry List',
    emptyTitle: 'Your enquiry list is empty',
    emptyBody:
      'Add frozen potato products from the 24-item catalogue to pre-fill your B2B quotation request.',
    browseProducts: 'Explore Products',
    proceedToRfq: 'Proceed to Request a Quote',
    clearAll: 'Clear all',
    remove: 'Remove',
    qtyLabel: 'Indicative units / cases',
    nonPiiNote: 'Saved locally in your browser using product identifiers only (no personal data stored).',
  },
  rfq: {
    pageTitle: 'Start a Commercial Inquiry',
    pageSubtitle:
      'Share your buyer profile, destination market, and selected frozen potato products. Your inquiry is recorded with a unique RFQ reference for our commercial team.',
    formTitle: 'B2B Request for Quotation (RFQ)',
    selectedProductsTitle: 'Selected Products for Quotation',
    noSelectedProducts:
      'No specific products selected yet — choose items from the dropdown below or add products directly from our catalogue.',
    addProductsLink: 'Browse 24-product catalogue',
    quickAddProductLabel: 'Add a product to this enquiry',
    quickAddPlaceholder: 'Select a frozen potato product...',
    quickAddButton: 'Add Product',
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
  categoryLabels: {
    Fries: 'Fries',
    Wedges: 'Wedges',
    Slices: 'Slices',
    'Potato Specialties': 'Potato Specialties',
  },
  familyLabels: {
    'classic-french-fries': 'Classic French Fries',
    'crinkle-cut-fries': 'Crinkle Cut Fries',
    'shoestring-fries': 'Shoestring Fries',
    'steak-fries': 'Steak Fries',
    'steakhouse-fries': 'Steakhouse Fries',
    'dipper-fries': 'Dipper Fries',
    'potato-wedges': 'Potato Wedges',
    'potato-slices': 'Potato Slices',
    'potato-specialties': 'Potato Specialties',
  },
  cutLabels: {
    'classic-cut': 'Classic Cut',
    'straight-cut': 'Straight Cut',
    'crinkle-cut': 'Crinkle Cut',
    'thin-cut': 'Thin Cut',
    'thick-cut': 'Thick Cut',
    'wide-cut': 'Wide Cut',
    'scoop-cut': 'Scoop Cut',
    'wedge-cut': 'Wedge Cut',
    'round-cut': 'Round Cut',
    'diced-cut': 'Diced Cut',
    'cubed-cut': 'Cubed Cut (Blanched)',
    'whole-potatoes': 'Whole Potatoes',
  },
  attributeLabels: {
    frozen: 'Frozen',
    'skin-on': 'Skin-On',
    peeled: 'Peeled',
    blanched: 'Blanched',
    ridged: 'Ridged',
    'scoop-shape': 'Scoop Shape',
    'specialty-bite': 'Specialty Bite',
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
    tagline:
      'From field to future. 24 frozen potato varieties built for commercial kitchens, retail shelves, and export partners.',
    navigationTitle: 'Navigation',
    categoriesTitle: 'Potato Categories',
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
    'نسخة معاينة تجريبية — تُعرض عبوات المنتجات الـ 24 لأغراض مراجعة الكتالوج وسير العمل التجاري، وتخضع الأوزان والمواصفات النهائية للاعتماد الرسمي.',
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
        label: 'جميع منتجات البطاطس المجمدة (24 منتجاً)',
        desc: 'تصفح الكتالوج الكامل عبر الأصابع والودجز والشرائح والأصناف المتخصصة.',
        href: '/ar/products',
      },
      {
        label: 'أصابع البطاطس (12 منتجاً)',
        desc: 'الكلاسيكية والمموجة والشوسترينج والديبر والستيك والستيك هاوس.',
        href: '/ar/products?category=Fries',
      },
      {
        label: 'البطاطس الودجز (4 منتجات)',
        desc: 'كلاسيك، بقشرها، مموجة، ومموجة بقشرها.',
        href: '/ar/products?category=Wedges',
      },
      {
        label: 'شرائح البطاطس (4 منتجات)',
        desc: 'شرائح دائرية كلاسيكية وبقشرها ومموجة.',
        href: '/ar/products?category=Slices',
      },
      {
        label: 'الأصناف المتخصصة (4 منتجات)',
        desc: 'مكعبات مسلوقة جزئياً، ريزولي، كرات البطاطس، وبطاطس صغيرة كاملة.',
        href: '/ar/products?category=Potato+Specialties',
      },
      {
        label: 'تشكيلة البطاطس بقشرها (Skin-On)',
        desc: 'استعرض جميع الأصناف التي تحتفظ بالقشرة الطبيعية.',
        href: '/ar/products?skinOn=skin-on',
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
      'استكشف كتالوج Tebara Foods الكامل المكوّن من 24 صنفاً من البطاطس المجمدة المصممة للمطابخ التجارية وسلاسل التجزئة وشركاء التوزيع والتصدير. قارن التقطيعات وأرسل طلب عرض سعر مخصصاً.',
    exploreProducts: 'استكشف المنتجات',
    startInquiry: 'ابدأ طلب عرض سعر',
    rangeEyebrow: 'استكشف تشكيلة البطاطس',
    rangeTitle: 'تشكيلة بطاطس مجمدة مصممة للثبات التجاري',
    rangeSubtitle:
      'تعرّف على 24 تقطيعاً متخصصاً يشمل الأصابع الكلاسيكية والمموجة والشوسترينج والديبر والستيك هاوس والودجز والشرائح والأصناف المتخصصة.',
    featuredSelectionLabel: 'مختارات من تشكيلة المنتجات',
    discoverCutsTitle: 'اكتشف التقطيعات المختلفة',
    viewAllProducts: 'استكشاف الكتالوج الكامل (24 منتجاً)',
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
        desc: 'منتجات مخصصة لخدمات الطعام والمطابخ الاحترافية بأداء متوازن وتنوع في التقطيعات.',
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
      'اختر المنتجات المطلوبة من الكتالوج المكوّن من 24 صنفاً أو أرسل تفاصيل قطاع عملك والوجهة مباشرة إلى الفريق التجاري في Tebara Foods.',
    ctaButton: 'ابدأ طلب عرض سعر',
    resourcesEyebrow: 'مصادر تجارية',
    resourcesTitle: 'الأدلة والوثائق الاسترشادية',
    readArticle: 'اقرأ الدليل',
  },
  catalog: {
    title: 'كتالوج منتجات البطاطس المجمدة',
    subtitle:
      'تصفح جميع منتجات Tebara Foods الـ 24 عبر الأصابع والودجز والشرائح والأصناف المتخصصة، وقم بالتصفية حسب العائلة أو التقطيع أو القشرة لبناء طلب عرض السعر.',
    primaryCategoryLabel: 'البطاطس المجمدة',
    stagingBannerTitle: 'تنبيه المراجعة التجارية والمواصفات غير المعتمدة بعد',
    stagingBannerBody:
      'تُعرض جميع صور العبوات الأصلية الـ 24 من كتالوج Tebara Foods أدناه. يظهر على التصميم وزن استرشادي 2.5 كجم فقط، بينما تخضع الأوزان المعتمدة والقيم الغذائية وتعليمات الطهي والتخزين والصلاحية للإصدار الرسمي عبر طلب عرض السعر.',
    searchPlaceholder: 'ابحث باسم المنتج أو التقطيع أو بقشرها أو بالإنجليزية...',
    allCategories: 'جميع الفئات',
    allFamilies: 'جميع العائلات',
    allCuts: 'جميع التقطيعات',
    allSkinOptions: 'القشرة: الكل',
    skinOnOnly: 'بقشرها (Skin-On)',
    peeledOnly: 'مقشرة / كلاسيك',
    allAttributes: 'جميع الخصائص',
    allChannels: 'جميع القطاعات',
    categoryFilterLabel: 'الفئة',
    familyFilterLabel: 'عائلة المنتج',
    cutFilterLabel: 'نوع التقطيع',
    skinFilterLabel: 'حالة القشرة',
    attributeFilterLabel: 'الخاصية',
    channelFilterLabel: 'القطاع المستهدف',
    activeFiltersLabel: 'التصفيات النشطة',
    resetFilters: 'مسح جميع التصفيات',
    resultsCount: (count: number) => `عرض ${count} من أصل 24 منتجاً`,
    emptyTitle: 'لا توجد منتجات مطابقة للتصفية',
    emptyBody: 'جرّب مسح بعض الفلاتر أو البحث بمصطلحات أوسع مثل أصابع أو ودجز أو شرائح أو بقشرها.',
    quickView: 'معاينة سريعة',
    viewDetails: 'عرض المنتج',
    addToShortlist: 'أضف لقائمة الاستفسار',
    addedToShortlist: 'تمت الإضافة للقائمة',
    requestQuoteCta: 'اطلب عرض سعر',
    requestInfoCta: 'اطلب معلومات المنتج',
    contactSalesCta: 'تواصل مع المبيعات',
    specDownloadPendingTitle: 'ملف المواصفات الفنية PDF',
    specDownloadPendingNote:
      'تُرسل أوراق المواصفات الفنية المعتمدة عند الطلب التجاري لضمان التوافق مع سوق الوجهة، وهي غير متاحة للتحميل المباشر قبل الاعتماد النهائي.',
    conceptLabel: 'مواصفات قيد الاعتماد',
    verifiedLabel: 'صنف معتمد',
    noApprovedTitle: 'جاري اعتماد الكتالوج التجاري الرسمي',
    noApprovedBody:
      'يتم حالياً استكمال اعتماد الأصناف التجارية الرسمية للنشر العام. يمكنك إرسال طلب تجاري مباشر للحصول على المواصفات المعتمدة.',
    specificationsTitle: 'نظرة عامة على المواصفات التجارية',
    packagingTitle: 'بيان التغليف والتحقق',
    culinaryApplicationsTitle: 'الاستخدامات المطبخية والتطبيقات المقترحة',
    customerSegmentsTitle: 'القطاعات التجارية المستهدفة',
    variantsTitle: 'خيارات التوريد المتاحة',
    relatedTitle: 'تقطيعات موصى بها ذات صلة',
    alternativeCutsTitle: 'خيارات تقطيع بديلة في هذه المجموعة',
    backToCatalog: 'العودة إلى كتالوج المنتجات',
    requestSpecCta: 'طلب المواصفات وعرض السعر',
    foodserviceBannerTitle: 'منتجات لخدمات الطعام والمشترين التجاريين',
    foodserviceBannerBody:
      'هل تحتاج إلى عدة تقطيعات للبرجر والمشويات والإفطار أو أرفف التجزئة؟ أضف الأصناف المطلوبة إلى قائمة الاستفسار وأرسل طلباً موحداً.',
  },
  shortlist: {
    title: 'قائمة الاستفسار متعدد المنتجات',
    emptyTitle: 'قائمة الاستفسار فارغة حالياً',
    emptyBody: 'أضف أصناف البطاطس المجمدة من الكتالوج لتعبئة طلب عرض السعر التجاري تلقائياً.',
    browseProducts: 'استكشف المنتجات',
    proceedToRfq: 'المتابعة إلى طلب عرض السعر',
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
    selectedProductsTitle: 'المنتجات المختارة في الاستفسار',
    noSelectedProducts:
      'لم تختر منتجات محددة بعد — يمكنك إضافة صنف من القائمة أدناه أو تصفح الكتالوج.',
    addProductsLink: 'تصفح كتالوج المنتجات (24 صنفاً)',
    quickAddProductLabel: 'أضف منتجاً إلى هذا الطلب',
    quickAddPlaceholder: 'اختر منتج بطاطس مجمدة...',
    quickAddButton: 'إضافة المنتج',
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
  categoryLabels: {
    Fries: 'أصابع البطاطس (Fries)',
    Wedges: 'البطاطس الودجز',
    Slices: 'شرائح البطاطس',
    'Potato Specialties': 'الأصناف المتخصصة',
  },
  familyLabels: {
    'classic-french-fries': 'فرينش فرايز الكلاسيكية',
    'crinkle-cut-fries': 'أصابع البطاطس المموجة',
    'shoestring-fries': 'بطاطس شوسترينج الرفيعة',
    'steak-fries': 'بطاطس ستيك السميكة',
    'steakhouse-fries': 'بطاطس ستيك هاوس العريضة',
    'dipper-fries': 'بطاطس ديبر المقوسة',
    'potato-wedges': 'بطاطس ودجز',
    'potato-slices': 'شرائح البطاطس',
    'potato-specialties': 'الأصناف المتخصصة',
  },
  cutLabels: {
    'classic-cut': 'تقطيع كلاسيكي',
    'straight-cut': 'أصابع مستقيمة',
    'crinkle-cut': 'تقطيع مموج',
    'thin-cut': 'تقطيع رفيع',
    'thick-cut': 'تقطيع سميك',
    'wide-cut': 'تقطيع عريض',
    'scoop-cut': 'تقطيع مقوس (Scoop)',
    'wedge-cut': 'تقطيع ودجز',
    'round-cut': 'شرائح دائرية',
    'diced-cut': 'مكعبات صغيرة',
    'cubed-cut': 'مكعبات مسلوقة جزئياً',
    'whole-potatoes': 'بطاطس كاملة',
  },
  attributeLabels: {
    frozen: 'مجمد',
    'skin-on': 'بقشرها',
    peeled: 'مقشرة',
    blanched: 'مسلوقة جزئياً',
    ridged: 'مموجة الحواف',
    'scoop-shape': 'شكل مقوس للتغميس',
    'specialty-bite': 'أصناف متخصصة',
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
    tagline:
      'من الحقل إلى المستقبل. 24 صنفاً من البطاطس المجمدة للمطابخ التجارية وقطاع التجزئة وشركاء التصدير.',
    navigationTitle: 'التنقل',
    categoriesTitle: 'فئات المنتجات',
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
