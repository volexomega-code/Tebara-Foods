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
    jobs: string;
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
    rangeTitle: string;
    rangeSubtitle: string;
    viewAllProducts: string;
    fieldTitle: string;
    fieldBody: string;
    fieldCta: string;
    kitchenTitle: string;
    kitchenBody: string;
    kitchenCta: string;
    breakfastTitle: string;
    breakfastBody: string;
    breakfastCta: string;
    horecaTitle: string;
    horecaBody: string;
    horecaCta: string;
    iqfTitle: string;
    iqfBody: string;
    iqfCta: string;
    servingTitle: string;
    servingSubtitle: string;
    guidesTitle: string;
    guidesBody: string;
    guidesCta: string;
    readArticle: string;
    ctaTitle: string;
    ctaSubtitle: string;
    ctaButton: string;
  };
  catalog: {
    title: string;
    subtitle: string;
    primaryCategoryLabel: string;
    searchPlaceholder: string;
    allCategories: string;
    resetFilters: string;
    resultsCount: (count: number) => string;
    emptyTitle: string;
    emptyBody: string;
    quickView: string;
    viewDetails: string;
    addToShortlist: string;
    addedToShortlist: string;
    requestQuoteCta: string;
    requestSheetCta: string;
    contactSalesCta: string;
    servingIdeaTitle: string;
    specificationsTitle: string;
    packagingNote: string;
    comparisonTitle: string;
    noApprovedTitle: string;
    noApprovedBody: string;
    conceptLabel: string;
    verifiedLabel: string;
    backToCatalog: string;
    faqTitle: string;
    faqItems: Array<{ q: string; a: string }>;
    p06Faq: { q: string; a: string };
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
    validationNotice: string;
    errorNotice: string;
    addedNotice: string;
    viewListLabel: string;
    receiptTitle: string;
    receiptBody: (reference: string) => string;
    referenceLabel: string;
    notificationPendingNote: string;
    startAnother: string;
    salesContactsTitle: string;
    hrTitle: string;
    hrNote: string;
    consumerNote: string;
    optionalTag: string;
    faqQ: string;
    faqA: string;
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
    certificationsTitle: string;
    contactTitle: string;
    careersLabel: string;
    privacy: string;
    terms: string;
    adminLink: string;
    copyright: string;
    previewLabel: string;
  };
  system: {
    notFoundText: string;
    errorText: string;
    retry: string;
    backHome: string;
    browseRange: string;
  };
}

const en: Dictionary = {
  locale: 'en',
  brandName: 'Tebara Foods',
  skipToContent: 'Skip to main content',
  stagingNotice:
    'Preview Mode — All 6 launch packs and 18 scenes are installed for review. Hero video, facility image release, commercial pack specs, and legal drafts await final sign-off.',
  nav: {
    home: 'Home',
    about: 'About',
    products: 'Products',
    workWithUs: 'Business supply',
    quality: 'Quality',
    resources: 'Guides',
    jobs: 'Jobs',
    contact: 'Contact',
    startInquiry: 'Request a quote',
    inquiryShortlist: 'Enquiry list',
    languageSwitchLabel: 'العربية',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
  },
  dropdowns: {
    aboutItems: [
      {
        label: 'Our story',
        desc: 'Tebara Foods, rooted in the Egyptian table.',
        href: '/en/about',
      },
      {
        label: 'The journey of a potato',
        desc: 'Selection, cutting, individual freezing, and packing.',
        href: '/en/about#sourcing',
      },
    ],
    productsItems: [
      {
        label: 'All cuts',
        desc: 'Compare frozen fries and potato wedges.',
        href: '/en/products',
      },
      {
        label: 'Fries',
        desc: 'Shoestring, straight, crinkle, and coated 7 mm fries.',
        href: '/en/products?category=Fries',
      },
      {
        label: 'Wedges',
        desc: 'Classic and seasoned potato wedges.',
        href: '/en/products?category=Wedges',
      },
    ],
    workItems: [
      {
        label: 'Restaurants and hotels',
        desc: 'Shoestring fries for burgers or wedges for plated mains.',
        href: '/en/work-with-us#horeca',
      },
      {
        label: 'Retail and supermarkets',
        desc: 'Each pack identifies its cut by name and colour.',
        href: '/en/work-with-us#retail',
      },
      {
        label: 'For distributors',
        desc: 'Discuss coverage area, channels, and order frequency.',
        href: '/en/work-with-us#distribution',
      },
      {
        label: 'For import enquiries',
        desc: 'Share destination, volume, packaging, and documentation.',
        href: '/en/work-with-us#export',
      },
    ],
  },
  home: {
    heroHeadline: "Egyptian potatoes. From field to table.",
    heroSubtitle:
      "Thin fries beside a burger. A dish of wedges passed around at breakfast. Six frozen cuts for the way you cook.",
    exploreProducts: 'Explore the cuts',
    startInquiry: 'Contact sales',
    rangeTitle: "What’s on the menu?",
    rangeSubtitle: "Start with the dish. Choose slender fries for a sandwich, ridged fries for dipping, or thick wedges to share.",
    viewAllProducts: 'View all cuts',
    fieldTitle: "Before the first cut.",
    fieldBody: "A grower turns a potato in his hand. At the factory, the whole potato takes a different shape depending on the dish it is destined for. Follow it from selection to the frozen pack.",
    fieldCta: 'Explore our story',
    kitchenTitle: "Last out of the pan. First off the plate.",
    kitchenBody:
      "The bread is open and the chicken is ready. All that’s missing from lunch is a plate of straight-cut fries to tuck into a sandwich or eat on the side.",
    kitchenCta: 'Explore straight fries',
    breakfastTitle: "Pass the wedges.",
    breakfastBody:
      "Set the wedges between the ful and the warm bread. Their broad sides make them easy to pick up and dip while the tea goes round.",
    breakfastCta: 'Explore classic wedges',
    horecaTitle: "The side is part of the order.",
    horecaBody:
      "At the pass, a chef settles a wedge beside a steak. At the burger counter, thin fries fill the tray. Choose the cut for your menu, then talk packs and quantities with sales.",
    horecaCta: 'Foodservice enquiries',
    iqfTitle: "Pour out just what you need.",
    iqfBody:
      "On the freezing line, each piece is quick-frozen individually. That’s what IQF means on the pack. Portion out fries for one burger or wedges for the table, then follow the storage directions on the bag.",
    iqfCta: "Explore freezing and product specifications",
    servingTitle: "Six cuts, served six ways.",
    servingSubtitle: 'Pick a dish and explore the cut that goes with it.',
    guidesTitle: 'Buyer and kitchen guides.',
    guidesBody: 'Prepare a specification request or review the steps for receiving frozen potatoes.',
    guidesCta: 'Browse guides',
    readArticle: 'Read guide',
    ctaTitle: "Which cut does your kitchen need?",
    ctaSubtitle: 'Share your cut, volume and delivery destination with our sales team.',
    ctaButton: 'Request a quote',
  },
  catalog: {
    title: 'Frozen fries and potato wedges',
    subtitle: 'Compare six frozen potato cuts by shape and serving style. Choose classic or seasoned wedges for sharing, or explore four fries, including thin shoestring and coated 7 mm.',
    primaryCategoryLabel: 'Frozen Potatoes',
    searchPlaceholder: 'Search cuts in English or Arabic...',
    allCategories: 'All',
    resetFilters: 'Clear filters',
    resultsCount: (count: number) => `${count} ${count === 1 ? 'cut' : 'cuts'}`,
    emptyTitle: 'No cuts match these filters.',
    emptyBody: 'Clear filters to see the range.',
    quickView: 'Quick view',
    viewDetails: 'Product details',
    addToShortlist: 'Add to enquiry',
    addedToShortlist: 'Product added to your enquiry.',
    requestQuoteCta: 'Request a quote',
    requestSheetCta: 'Request this product sheet',
    contactSalesCta: 'Contact sales',
    servingIdeaTitle: 'Serving idea',
    specificationsTitle: 'Product specifications',
    packagingNote: 'Ask sales for this cut’s ingredients and available pack sizes.',
    comparisonTitle: 'Compare another cut',
    noApprovedTitle: 'No cuts published yet.',
    noApprovedBody: 'Contact sales for available cuts.',
    conceptLabel: 'Preview',
    verifiedLabel: 'Approved',
    backToCatalog: 'Back to all cuts',
    faqTitle: 'Quick answers',
    faqItems: [
      {
        q: 'How do shoestring and crinkle fries differ?',
        a: 'Shoestring fries are slender and straight. Crinkle fries have ridges along their length.',
      },
      {
        q: 'How do the two wedges differ?',
        a: 'Both have a wedge shape. The seasoned cut has a layer of seasoning. Request the ingredients sheet when comparing them.',
      },
    ],
    p06Faq: {
      q: 'What does 7 mm mean?',
      a: 'It describes the width of the cut. These fries have an outer coating; preparation instructions are on the pack.',
    },
  },
  shortlist: {
    title: 'Enquiry list',
    emptyTitle: 'No cuts selected yet.',
    emptyBody: 'Browse the range or describe your enquiry.',
    browseProducts: 'Browse cuts',
    proceedToRfq: 'Request a quote',
    clearAll: 'Clear list',
    remove: 'Remove',
    qtyLabel: 'Qty',
    nonPiiNote: 'Only product codes are kept in this browser — no personal data is stored.',
  },
  rfq: {
    pageTitle: "Contact sales and careers",
    pageSubtitle: "For frozen potato supply, send the cut, estimated quantity and delivery city. Comparing two products? Add both to your enquiry so sales can discuss them together. Job applications go directly to HR.",
    formTitle: 'Request a supply quote',
    selectedProductsTitle: 'Requested cuts',
    noSelectedProducts: 'No cuts selected yet. Browse the range or describe your enquiry.',
    addProductsLink: 'Browse cuts',
    quickAddProductLabel: 'Add a cut to this request',
    quickAddPlaceholder: 'Choose a cut...',
    quickAddButton: 'Add',
    fullName: 'Full name',
    company: 'Company',
    businessEmail: 'Business email',
    phone: 'Phone (optional)',
    country: 'Destination country',
    inquiryType: 'Enquiry type',
    estimatedVolume: 'Estimated volume',
    packagingPreference: 'Pack preference',
    orderFrequency: 'Order frequency',
    targetDeliveryDate: 'Target delivery date',
    requirements: 'Requirements',
    requirementsPlaceholder: 'Share the cuts, quantities, destination, and any specifications you need.',
    privacyText: 'I have read the',
    privacyLink: 'privacy policy.',
    submitButton: 'Send quote request',
    submittingButton: 'Sending your enquiry…',
    validationNotice: 'Please check the highlighted fields before sending.',
    errorNotice: 'We could not send your enquiry. Your details are still in the form. Try again or email sales.',
    addedNotice: 'Product added to your enquiry.',
    viewListLabel: 'View list.',
    receiptTitle: 'Enquiry received',
    receiptBody: (reference: string) =>
      `Your enquiry has been received. Keep reference ${reference} when following up with sales.`,
    referenceLabel: 'Reference',
    notificationPendingNote: 'Your request is saved with a reference number. Email dispatch is pending server mail configuration.',
    startAnother: 'Send another enquiry',
    salesContactsTitle: 'Sales',
    hrTitle: 'Careers',
    hrNote: 'For careers, email our HR team directly.',
    consumerNote: 'This form is for business enquiries. Consumers can call or email sales with product questions.',
    optionalTag: '(optional)',
    faqQ: 'How do I request a quote?',
    faqA: 'Select a cut, add volume and destination, then submit the form. Use the reference to follow up.',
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
    'cubed-cut': 'Cubed Cut',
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
    horeca: 'Restaurants & hotels',
    retail: 'Retail & supermarkets',
    distribution: 'Distribution',
    export: 'Import / Export',
  },
  inquiryTypeLabels: {
    horeca_supply: 'Restaurants & hotels',
    retail_supply: 'Retail & supermarkets',
    distribution: 'Distribution',
    export_inquiry: 'Import enquiry',
    specifications_samples: 'Product sheet & samples',
    general_inquiry: 'General enquiry',
  },
  footer: {
    tagline: 'Frozen potato cuts for Egyptian tables and foodservice kitchens.',
    navigationTitle: 'Explore',
    categoriesTitle: 'Cuts',
    commercialTitle: 'Business supply',
    certificationsTitle: 'Certification progress',
    contactTitle: 'Sales & HR',
    careersLabel: 'Careers',
    privacy: 'Enquiry privacy',
    terms: 'Website terms',
    adminLink: 'Staff portal',
    copyright: '© Tebara Foods',
    previewLabel: 'Preview build',
  },
  system: {
    notFoundText: 'Page not found. Browse the range or return home.',
    errorText: 'This page could not load. Please try again.',
    retry: 'Try again',
    backHome: 'Return home',
    browseRange: 'Browse the range',
  },
};

const ar: Dictionary = {
  locale: 'ar',
  brandName: 'Tebara Foods',
  skipToContent: 'انتقل إلى المحتوى الرئيسي',
  stagingNotice:
    'نسخة معاينة — تم تركيب صور العبوات الست والمشاهد الـ18 للمراجعة. فيديو الهيرو وإجازة صور المصنع وبيانات العبوات التجارية ومسودات القانونية بانتظار الاعتماد النهائي.',
  nav: {
    home: 'الرئيسية',
    about: 'عن الشركة',
    products: 'المنتجات',
    workWithUs: 'حلول التوريد',
    quality: 'الجودة',
    resources: 'الأدلة',
    jobs: 'الوظائف',
    contact: 'تواصل معنا',
    startInquiry: 'اطلب عرض سعر',
    inquiryShortlist: 'قائمة الاستفسار',
    languageSwitchLabel: 'English',
    openMenu: 'افتح القائمة',
    closeMenu: 'أغلق القائمة',
  },
  dropdowns: {
    aboutItems: [
      {
        label: 'قصة Tebara Foods',
        desc: 'قصة العلامة انطلاقاً من المائدة المصرية.',
        href: '/ar/about',
      },
      {
        label: 'رحلة حبة البطاطس',
        desc: 'الاختيار والتقطيع والتجميد الفردي والتعبئة.',
        href: '/ar/about#sourcing',
      },
    ],
    productsItems: [
      {
        label: 'عرض كل التقطيعات',
        desc: 'قارن بين أصابع البطاطس والودجز.',
        href: '/ar/products',
      },
      {
        label: 'أصابع البطاطس',
        desc: 'الرفيعة، الكلاسيكية، المموّجة، والمغلّفة 7 مم.',
        href: '/ar/products?category=Fries',
      },
      {
        label: 'ودجز',
        desc: 'الودجز الكلاسيكية والمتبّلة.',
        href: '/ar/products?category=Wedges',
      },
    ],
    workItems: [
      {
        label: 'للمطاعم والفنادق',
        desc: 'أصابع رفيعة للبرجر أو ودجز لتقديم الشيف.',
        href: '/ar/work-with-us#horeca',
      },
      {
        label: 'للتجزئة والسوبرماركت',
        desc: 'يحمل كل صنف اسم التقطيعة ولوناً يميّزه على الرف.',
        href: '/ar/work-with-us#retail',
      },
      {
        label: 'للموزّعين',
        desc: 'حدّد نطاق التغطية والعملاء ودورية الطلب.',
        href: '/ar/work-with-us#distribution',
      },
      {
        label: 'لاستفسارات الاستيراد',
        desc: 'أرسل بلد الوصول والكمية ومتطلبات العبوة والمستندات.',
        href: '/ar/work-with-us#export',
      },
    ],
  },
  home: {
    heroHeadline: "بطاطس مصرية، من الحقل للسفرة.",
    heroSubtitle:
      "أصابع رفيعة جنب البرجر، وطبق ودجز بيلفّ على سفرة الفطار. ست تقطيعات بطاطس مجمّدة تختار منها لطبختك.",
    exploreProducts: 'اكتشف التقطيعات',
    startInquiry: 'تواصل مع المبيعات',
    rangeTitle: "هتقدّم البطاطس مع إيه؟",
    rangeSubtitle: "ابدأ بالطبق. للساندويتش أصابع رفيعة، وللتغميس بطاطس مموّجة، ولوسط السفرة ودجز سميكة.",
    viewAllProducts: 'عرض كل التقطيعات',
    fieldTitle: "قبل أول تقطيعة.",
    fieldBody: "في الحقل، المزارع بيقلّب الحبة في إيده. وفي المصنع، نفس الحبة ممكن تاخد شكل إصبع رفيع أو قطعة ودجز. شوف الرحلة من اختيار البطاطس لحدّ التعبئة.",
    fieldCta: 'اكتشف قصتنا',
    kitchenTitle: "آخر حاجة تطلع من الطاسة. أول حاجة تخلص.",
    kitchenBody:
      "العيش اتفتح والبانيه جاهز. فاضل طبق البطاطس الكلاسيكية، وكل واحد يختار يحطّها في الساندويتش أو ياكلها جنبه.",
    kitchenCta: 'اكتشف الأصابع الكلاسيكية',
    breakfastTitle: "ناولني طبق الودجز.",
    breakfastBody:
      "وسط الفول والطعمية والعيش السخن، للودجز مكان. القطعة عريضة وسهل تمسكها وتغمّسها وإنت مستني كوباية الشاي.",
    breakfastCta: 'اكتشف الودجز الكلاسيكية',
    horecaTitle: "الطبق الجانبي جزء من الطلب.",
    horecaBody:
      "عند شباك المطبخ، الشيف بيرصّ الودجز جنب الستيك. وعلى صينية البرجر، الأصابع الرفيعة بتكمّل الطلب. اختار تقطيعة المنيو وراجع العبوات والكميات مع المبيعات.",
    horecaCta: 'حلول المطاعم والفنادق',
    iqfTitle: "طلّع من الكيس على قدّ الوجبة.",
    iqfBody:
      "على خط التجميد، كل قطعة بتتجمّد لوحدها. ده معنى IQF اللي على العبوة. خد كمية البرجر أو طبق الودجز، واحفظ باقي الكيس حسب التعليمات المدونة عليه.",
    iqfCta: "اعرف أكتر عن التجميد ومواصفات الصنف",
    servingTitle: "ست تقطيعات في ست أكلات.",
    servingSubtitle: 'اختر طبقاً لتكتشف التقطيعة التي تناسبه.',
    guidesTitle: 'أدلة للمشتري والمطبخ.',
    guidesBody: 'استعد لطلب المواصفات وتعرّف على خطوات استلام البطاطس المجمّدة.',
    guidesCta: 'تصفّح الأدلة',
    readArticle: 'اقرأ الدليل',
    ctaTitle: "مطبخك محتاج أنهي تقطيعة؟",
    ctaSubtitle: 'أرسل التقطيعة والكمية ووجهة التسليم ليراجع فريق المبيعات طلبك.',
    ctaButton: 'اطلب عرض سعر',
  },
  catalog: {
    title: 'تقطيعات البطاطس المجمّدة',
    subtitle: 'قارن ست تقطيعات بطاطس مجمّدة حسب شكلها واستخدامها. اختار ودجز كلاسيكية أو متبّلة للمشاركة، أو شوف أنواع الأصابع الأربعة ومنها الرفيعة والمغلّفة ٧ مم.',
    primaryCategoryLabel: 'البطاطس المجمّدة',
    searchPlaceholder: 'ابحث باسم التقطيعة بالعربية أو الإنجليزية...',
    allCategories: 'الكل',
    resetFilters: 'مسح عوامل التصفية',
    resultsCount: (count: number) => `${count} ${count === 1 ? 'صنف' : count === 2 ? 'صنفان' : 'أصناف'}`,
    emptyTitle: 'لا توجد تقطيعات تطابق اختيارك.',
    emptyBody: 'امسح عوامل التصفية لعرض المجموعة.',
    quickView: 'عرض سريع',
    viewDetails: 'تفاصيل الصنف',
    addToShortlist: 'أضف إلى الاستفسار',
    addedToShortlist: 'أُضيف الصنف إلى قائمة الاستفسار.',
    requestQuoteCta: 'اطلب عرض سعر',
    requestSheetCta: 'اطلب بطاقة هذا الصنف',
    contactSalesCta: 'تواصل مع المبيعات',
    servingIdeaTitle: 'على المائدة',
    specificationsTitle: 'مواصفات الصنف',
    packagingNote: 'تواصل مع المبيعات لطلب المكونات ومقاسات العبوات المتاحة لهذا الصنف.',
    comparisonTitle: 'مقارنة مع صنف آخر',
    noApprovedTitle: 'لا توجد أصناف منشورة حالياً.',
    noApprovedBody: 'تواصل مع المبيعات للاستفسار عن التقطيعات المتاحة.',
    conceptLabel: 'معاينة',
    verifiedLabel: 'معتمد',
    backToCatalog: 'العودة إلى كل التقطيعات',
    faqTitle: 'إجابات سريعة',
    faqItems: [
      {
        q: 'ما الفرق بين الأصابع الرفيعة والمموّجة؟',
        a: 'الرفيعة أصابع نحيلة ومستقيمة. للمموّجة سطح ذو تعرّجات ظاهرة على طول الإصبع.',
      },
      {
        q: 'ما الفرق بين نوعي الودجز؟',
        a: 'يشترك الصنفان في التقطيع الإسفيني، ويتميز الودجز المتبّل بطبقة التوابل. اطلب بطاقة المكونات عند المقارنة.',
      },
    ],
    p06Faq: {
      q: 'ماذا تعني 7 مم؟',
      a: 'الرقم يصف عرض التقطيعة. يحمل الصنف طبقة تغليف خارجية، وتوجد تعليمات تحضيره على العبوة.',
    },
  },
  shortlist: {
    title: 'قائمة الاستفسار',
    emptyTitle: 'لم تضف صنفاً بعد.',
    emptyBody: 'اختر من الكتالوج أو اكتب استفسارك.',
    browseProducts: 'تصفّح التقطيعات',
    proceedToRfq: 'اطلب عرض سعر',
    clearAll: 'مسح القائمة',
    remove: 'إزالة',
    qtyLabel: 'الكمية',
    nonPiiNote: 'يُحفظ في المتصفح معرّفات الأصناف فقط دون أي بيانات شخصية.',
  },
  rfq: {
    pageTitle: "تواصل مع المبيعات والتوظيف",
    pageSubtitle: "لطلب توريد بطاطس مجمّدة، ابعت اسم التقطيعة والكمية التقريبية ومدينة التسليم. لو بتقارن بين صنفين، ضيفهم لنفس الاستفسار علشان المبيعات تراجعهم معاك. طلبات التوظيف بتروح مباشرة للموارد البشرية.",
    formTitle: 'اطلب عرض سعر للتوريد',
    selectedProductsTitle: 'الأصناف المطلوبة',
    noSelectedProducts: 'لم تضف صنفاً بعد. اختر من الكتالوج أو اكتب استفسارك.',
    addProductsLink: 'تصفّح التقطيعات',
    quickAddProductLabel: 'أضف صنفاً إلى الطلب',
    quickAddPlaceholder: 'اختر صنفاً...',
    quickAddButton: 'إضافة',
    fullName: 'الاسم الكامل',
    company: 'الشركة',
    businessEmail: 'بريد العمل',
    phone: 'الهاتف (اختياري)',
    country: 'دولة التسليم',
    inquiryType: 'نوع الاستفسار',
    estimatedVolume: 'الكمية التقديرية',
    packagingPreference: 'تفضيل العبوة',
    orderFrequency: 'دورية الطلب',
    targetDeliveryDate: 'تاريخ التسليم المستهدف',
    requirements: 'تفاصيل الطلب',
    requirementsPlaceholder: 'اكتب التقطيعات المطلوبة والكمية والوجهة وأي مواصفات تحتاجها.',
    privacyText: 'اطّلعت على',
    privacyLink: 'سياسة الخصوصية.',
    submitButton: 'إرسال طلب عرض السعر',
    submittingButton: 'جارٍ إرسال طلبك…',
    validationNotice: 'راجع الحقول المحددة قبل الإرسال.',
    errorNotice: 'تعذّر إرسال طلبك. بياناتك ما زالت في النموذج. أعد المحاولة أو راسل المبيعات.',
    addedNotice: 'أُضيف الصنف إلى قائمة الاستفسار.',
    viewListLabel: 'عرض القائمة.',
    receiptTitle: 'تم استلام طلبك',
    receiptBody: (reference: string) =>
      `استلمنا طلبك. احتفظ بالرقم المرجعي ${reference} عند المتابعة مع المبيعات.`,
    referenceLabel: 'الرقم المرجعي',
    notificationPendingNote: 'تم حفظ طلبك برقم مرجعي. إرسال البريد ينتظر تفعيل إعدادات الخادم.',
    startAnother: 'أرسل استفساراً آخر',
    salesContactsTitle: 'المبيعات',
    hrTitle: 'الوظائف',
    hrNote: 'لطلبات التوظيف، راسل فريق الموارد البشرية مباشرة.',
    consumerNote: 'نموذج طلب عرض السعر للأعمال؛ يمكن للمستهلك استخدام الهاتف أو البريد لسؤال عن المنتج.',
    optionalTag: '(اختياري)',
    faqQ: 'كيف أطلب عرض سعر؟',
    faqA: 'حدّد الصنف والكمية وبلد التسليم وأرسل النموذج، ثم استخدم الرقم المرجعي للمتابعة.',
  },
  categoryLabels: {
    Fries: 'أصابع البطاطس',
    Wedges: 'ودجز',
    Slices: 'شرائح',
    'Potato Specialties': 'الأصناف المتخصصة',
  },
  familyLabels: {
    'classic-french-fries': 'أصابع بطاطس كلاسيكية',
    'crinkle-cut-fries': 'أصابع بطاطس مموّجة',
    'shoestring-fries': 'أصابع بطاطس رفيعة',
    'steak-fries': 'بطاطس ستيك',
    'steakhouse-fries': 'بطاطس ستيك هاوس',
    'dipper-fries': 'بطاطس ديبر',
    'potato-wedges': 'ودجز بطاطس',
    'potato-slices': 'شرائح بطاطس',
    'potato-specialties': 'الأصناف المتخصصة',
  },
  cutLabels: {
    'classic-cut': 'تقطيع كلاسيكي',
    'straight-cut': 'أصابع مستقيمة',
    'crinkle-cut': 'تقطيع مموّج',
    'thin-cut': 'تقطيع رفيع',
    'thick-cut': 'تقطيع سميك',
    'wide-cut': 'تقطيع عريض',
    'scoop-cut': 'تقطيع مقوس',
    'wedge-cut': 'تقطيع ودجز',
    'round-cut': 'شرائح دائرية',
    'diced-cut': 'مكعبات صغيرة',
    'cubed-cut': 'مكعبات',
    'whole-potatoes': 'بطاطس كاملة',
  },
  attributeLabels: {
    frozen: 'مجمّدة',
    'skin-on': 'بقشرها',
    peeled: 'مقشّرة',
    blanched: 'مسلوقة جزئياً',
    ridged: 'مموّجة',
    'scoop-shape': 'مقوسة',
    'specialty-bite': 'أصناف متخصصة',
  },
  channelLabels: {
    horeca: 'المطاعم والفنادق',
    retail: 'التجزئة والسوبرماركت',
    distribution: 'التوزيع',
    export: 'الاستيراد / التصدير',
  },
  inquiryTypeLabels: {
    horeca_supply: 'المطاعم والفنادق',
    retail_supply: 'التجزئة والسوبرماركت',
    distribution: 'التوزيع',
    export_inquiry: 'استفسار استيراد',
    specifications_samples: 'بطاقة الصنف والعينات',
    general_inquiry: 'استفسار عام',
  },
  footer: {
    tagline: 'تقطيعات بطاطس مجمّدة للمائدة المصرية ومطابخ المطاعم.',
    navigationTitle: 'روابط الموقع',
    categoriesTitle: 'التقطيعات',
    commercialTitle: 'حلول التوريد',
    certificationsTitle: 'حالة الشهادات',
    contactTitle: 'المبيعات والتوظيف',
    careersLabel: 'الوظائف',
    privacy: 'خصوصية الاستفسارات',
    terms: 'شروط استخدام الموقع',
    adminLink: 'بوابة الموظفين',
    copyright: '© Tebara Foods',
    previewLabel: 'نسخة معاينة',
  },
  system: {
    notFoundText: 'لم نعثر على هذه الصفحة. تصفّح المنتجات أو ارجع إلى الرئيسية.',
    errorText: 'تعذّر تحميل الصفحة. حاول مجدداً.',
    retry: 'حاول مجدداً',
    backHome: 'العودة إلى الرئيسية',
    browseRange: 'تصفّح المنتجات',
  },
};

export function isValidLocale(val: string): val is Locale {
  return val === 'en' || val === 'ar';
}

export function getDictionary(locale: Locale): Dictionary {
  return locale === 'ar' ? ar : en;
}
