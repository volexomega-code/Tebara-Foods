import type { BilingualText } from './types';

export type SceneCode =
  | 'A01'
  | 'H07'
  | 'H04'
  | 'W01'
  | 'H06'
  | 'H03'
  | 'F01'
  | 'H05'
  | 'S05'
  | 'S04'
  | 'S01'
  | 'S02'
  | 'S03'
  | 'S06'
  | 'Q01'
  | 'W02'
  | 'R01'
  | 'R02';

export interface SceneDefinition {
  order: number;
  code: SceneCode;
  masterFile: string;
  webFile: string;
  webPath: string;
  route: string;
  placementNote: BilingualText;
  alt: BilingualText;
  received: boolean;
  approved: boolean;
  requiresFacilityRelease?: boolean;
}

/**
 * Centralized 18-scene registry matching the Tebara Foods Final Developer Prompt (22 Dec 2026).
 *
 * When a designer delivers and the owner approves a scene:
 * 1. Save the 1920x1080 WebP file at `public/images/tebara/<webFile>`.
 * 2. Keep the 3840x2160 PNG master (`<masterFile>`) archived for production.
 * 3. Flip `received: true` and `approved: true` for that code.
 * 4. Verify the alt text matches the actual delivered image.
 *
 * While `received` or `approved` is `false`:
 * - Preview/staging mode renders a local 16:9 frame showing code + exact filenames (ZERO network requests).
 * - Public/production mode hides the empty frame and preserves surrounding copy/links.
 */
export const SCENE_REGISTRY: Record<SceneCode, SceneDefinition> = {
  A01: {
    order: 1,
    code: 'A01',
    masterFile: 'a01-master-4k.png',
    webFile: 'a01-wide.webp',
    webPath: '/images/tebara/a01-wide.webp',
    route: '/about',
    placementNote: {
      en: 'Story opener beside A01 intro, before the three principles.',
      ar: 'صورة افتتاح القصة بجوار مقدمة A01 وقبل المبادئ الثلاثة.',
    },
    alt: {
      en: 'A tractor in a potato field beside a farmer lifting a harvest crate.',
      ar: 'جرار في حقل بطاطس وبجواره مزارع يحمل صندوق الحصاد.',
    },
    received: true,
    approved: true,
  },
  H07: {
    order: 2,
    code: 'H07',
    masterFile: 'h07-master-4k.png',
    webFile: 'h07-wide.webp',
    webPath: '/images/tebara/h07-wide.webp',
    route: '/',
    placementNote: {
      en: 'Beside IQF explainer on Home; reused on /about#sourcing (stage 3: Individual freezing).',
      ar: 'بجوار شرح IQF في الرئيسية؛ تُستخدم أيضاً في /about#sourcing (مرحلة التجميد الثالثة).',
    },
    alt: {
      en: 'Potato strips spread across a metal conveyor as a worker monitors the line.',
      ar: 'أصابع بطاطس موزعة على سير معدني أمام عاملة تتابع الخط.',
    },
    received: true,
    approved: true,
    requiresFacilityRelease: true,
  },
  H04: {
    order: 3,
    code: 'H04',
    masterFile: 'h04-master-4k.png',
    webFile: 'h04-wide.webp',
    webPath: '/images/tebara/h04-wide.webp',
    route: '/',
    placementNote: {
      en: 'Beside "In an Egyptian kitchen" between field selection and breakfast.',
      ar: 'بجوار «في المطبخ المصري»، بين اختيار البطاطس والفطور.',
    },
    alt: {
      en: 'A home cook lifts fries from a pan with the pack on the counter.',
      ar: 'سيدة ترفع أصابع البطاطس من المقلاة والعبوة على الرخامة.',
    },
    received: true,
    approved: true,
  },
  W01: {
    order: 4,
    code: 'W01',
    masterFile: 'w01-master-4k.png',
    webFile: 'w01-wide.webp',
    webPath: '/images/tebara/w01-wide.webp',
    route: '/work-with-us#horeca',
    placementNote: {
      en: 'HoReCa channel beside channel description and enquiry CTA.',
      ar: 'قناة المطاعم والفنادق بجوار وصف القناة وزر الاستفسار.',
    },
    alt: {
      en: 'A cook portions shoestring fries beside a burger and a Tebara Foods pack.',
      ar: 'طاهٍ يضع أصابع البطاطس الرفيعة بجوار البرجر وعبوة Tebara Foods.',
    },
    received: true,
    approved: true,
  },
  H06: {
    order: 5,
    code: 'H06',
    masterFile: 'h06-steak-wedges.png',
    webFile: 'h06-steak-wedges.webp',
    webPath: '/images/tebara/h06-steak-wedges.webp',
    route: '/',
    placementNote: {
      en: 'Beside foodservice solutions copy after breakfast section.',
      ar: 'بجوار نص حلول المطاعم والفنادق وبعد الفطور.',
    },
    alt: {
      en: 'A chef places a potato wedge beside a steak at the kitchen pass.',
      ar: 'شيف يضع قطعة ودجز بجانب الستيك عند تجهيز الطبق للتقديم.',
    },
    received: true,
    approved: true,
  },
  H03: {
    order: 6,
    code: 'H03',
    masterFile: 'h03-master-4k.png',
    webFile: 'h03-wide.webp',
    webPath: '/images/tebara/h03-wide.webp',
    route: '/',
    placementNote: {
      en: 'Below catalog beside "The cut starts in the field"; reused on /about#sourcing (stage 1: Selection).',
      ar: 'أسفل الكتالوج بجوار «من الحقل تبدأ التقطيعة»؛ تُستخدم أيضاً في /about#sourcing (مرحلة الاختيار الأولى).',
    },
    alt: {
      en: 'A grower inspects a potato over a crate in the field.',
      ar: 'مزارع يفحص حبة بطاطس فوق صندوق في الحقل.',
    },
    received: true,
    approved: true,
  },
  F01: {
    order: 7,
    code: 'F01',
    masterFile: 'f01-master-4k.png',
    webFile: 'f01-wide.webp',
    webPath: '/images/tebara/f01-wide.webp',
    route: '/about#sourcing',
    placementNote: {
      en: 'Stage 2 (Cutting & processing) between Selection and Individual freezing.',
      ar: 'مرحلة التجهيز والتقطيع الثانية بين الاختيار والتجميد.',
    },
    alt: {
      en: 'An operator follows the potatoes along the processing line.',
      ar: 'عامل يتابع مرور البطاطس على خط التجهيز.',
    },
    received: true,
    approved: true,
    requiresFacilityRelease: true,
  },
  H05: {
    order: 8,
    code: 'H05',
    masterFile: 'h05-master-4k.png',
    webFile: 'h05-wide.webp',
    webPath: '/images/tebara/h05-wide.webp',
    route: '/',
    placementNote: {
      en: 'Beside Egyptian breakfast table section, between home kitchen and foodservice.',
      ar: 'بجوار مائدة الفطور، بين البيت والمطاعم.',
    },
    alt: {
      en: 'Hands pass a dish of wedges across an Egyptian breakfast table with cheese and bread.',
      ar: 'طبق ودجز تتناقله الأيدي على مائدة فطور مصرية مع الجبن والخبز.',
    },
    received: true,
    approved: true,
  },
  S05: {
    order: 9,
    code: 'S05',
    masterFile: 's05-master-4k.png',
    webFile: 's05-wide.webp',
    webPath: '/images/tebara/s05-wide.webp',
    route: '/products/crinkle-cut-fries',
    placementNote: {
      en: 'Serving card 5 in Home H08; reused beside Serving idea on P05 detail page.',
      ar: 'بطاقة التقديم 5 داخل H08 في الرئيسية؛ تُستخدم في صفحة P05 بجوار «على المائدة».',
    },
    alt: {
      en: 'A worker hands a customer fried chicken with crinkle fries.',
      ar: 'عامل يسلّم زبوناً وجبة دجاج مقلي مع بطاطس مموّجة.',
    },
    received: true,
    approved: true,
  },
  S04: {
    order: 10,
    code: 'S04',
    masterFile: 's04-master-4k.png',
    webFile: 's04-wide.webp',
    webPath: '/images/tebara/s04-wide.webp',
    route: '/products/seasoned-potato-wedges',
    placementNote: {
      en: 'Serving card 4 in Home H08; reused beside Serving idea on P04 detail page.',
      ar: 'بطاقة التقديم 4 داخل H08 في الرئيسية؛ تُستخدم في صفحة P04 بجوار «على المائدة».',
    },
    alt: {
      en: 'Friends share pizza and seasoned wedges at a café.',
      ar: 'أصدقاء يتشاركون البيتزا والودجز المتبّلة في مقهى.',
    },
    received: true,
    approved: true,
  },
  S01: {
    order: 11,
    code: 'S01',
    masterFile: 's01-master-4k.png',
    webFile: 's01-wide.webp',
    webPath: '/images/tebara/s01-wide.webp',
    route: '/products/shoestring-fries',
    placementNote: {
      en: 'Serving card 1 in Home H08; reused beside Serving idea on P01 detail page.',
      ar: 'بطاقة التقديم 1 داخل H08 في الرئيسية؛ تُستخدم في صفحة P01 بجوار «على المائدة».',
    },
    alt: {
      en: 'A diner holds a burger while a friend takes a shoestring fry from the tray.',
      ar: 'زبون يحمل برجر وصديقه يلتقط إصبع بطاطس رفيعاً من الصينية.',
    },
    received: true,
    approved: true,
  },
  S02: {
    order: 12,
    code: 'S02',
    masterFile: 's02-master-4k.png',
    webFile: 's02-wide.webp',
    webPath: '/images/tebara/s02-wide.webp',
    route: '/products/straight-cut-french-fries',
    placementNote: {
      en: 'Serving card 2 in Home H08; reused beside Serving idea on P02 detail page.',
      ar: 'بطاقة التقديم 2 داخل H08 في الرئيسية؛ تُستخدم في صفحة P02 بجوار «على المائدة».',
    },
    alt: {
      en: 'A chicken pane sandwich cut in half beside a plate of straight fries.',
      ar: 'ساندويتش بانيه مقسوم إلى نصفين بجوار طبق بطاطس.',
    },
    received: true,
    approved: true,
  },
  S03: {
    order: 13,
    code: 'S03',
    masterFile: 's03-master-4k.png',
    webFile: 's03-wide.webp',
    webPath: '/images/tebara/s03-wide.webp',
    route: '/products/classic-potato-wedges',
    placementNote: {
      en: 'Serving card 3 in Home H08; reused beside Serving idea on P03 detail page.',
      ar: 'بطاقة التقديم 3 داخل H08 في الرئيسية؛ تُستخدم في صفحة P03 بجوار «على المائدة».',
    },
    alt: {
      en: 'A vendor serves ful beside baladi bread, taamiya and classic wedges.',
      ar: 'بائع يقدّم الفول وبجوار الخبز طبق طعمية وودجز كلاسيكية.',
    },
    received: true,
    approved: true,
  },
  S06: {
    order: 14,
    code: 'S06',
    masterFile: 's06-master-4k.png',
    webFile: 's06-wide.webp',
    webPath: '/images/tebara/s06-wide.webp',
    route: '/products/coated-fries-7mm',
    placementNote: {
      en: 'Serving card 6 in Home H08; reused beside Serving idea on P06 detail page.',
      ar: 'بطاقة التقديم 6 داخل H08 في الرئيسية؛ تُستخدم في صفحة P06 بجوار «على المائدة».',
    },
    alt: {
      en: 'A cook slides a savoury crêpe onto a tray beside coated fries.',
      ar: 'طاهٍ ينقل الكريب المالح إلى صينية بجوار البطاطس المغلّفة.',
    },
    received: true,
    approved: true,
  },
  Q01: {
    order: 15,
    code: 'Q01',
    masterFile: 'q01-master-4k.png',
    webFile: 'q01-wide.webp',
    webPath: '/images/tebara/q01-wide.webp',
    route: '/quality',
    placementNote: {
      en: 'Quality opener beside intro and before documents/certifications.',
      ar: 'صورة افتتاح الجودة بجوار المقدمة وقبل مستندات الجودة والشهادات.',
    },
    alt: {
      en: 'An operator checks a potato sample at the inspection station.',
      ar: 'عامل يفحص عينة من البطاطس في محطة الفحص.',
    },
    received: true,
    approved: true,
    requiresFacilityRelease: true,
  },
  W02: {
    order: 16,
    code: 'W02',
    masterFile: 'w02-master-4k.png',
    webFile: 'w02-wide.webp',
    webPath: '/images/tebara/w02-wide.webp',
    route: '/work-with-us#retail',
    placementNote: {
      en: 'Retail channel beside supermarket supply description.',
      ar: 'صورة قناة التجزئة بجوار وصف التوريد للمتاجر.',
    },
    alt: {
      en: 'A shopper selects a Tebara Foods pack from a freezer shelf.',
      ar: 'متسوّق يختار عبوة Tebara Foods من رفّ الفريزر.',
    },
    received: true,
    approved: true,
  },
  R01: {
    order: 17,
    code: 'R01',
    masterFile: 'r01-master-4k.png',
    webFile: 'r01-wide.webp',
    webPath: '/images/tebara/r01-wide.webp',
    route: '/resources/requesting-commercial-specifications',
    placementNote: {
      en: 'Cover card in /resources and header visual inside R01 article.',
      ar: 'غلاف بطاقة دليل المواصفات في /resources وصورة صدر المقال بعد مقدمته.',
    },
    alt: {
      en: 'A chef and buyer examine a potato sample beside its pack.',
      ar: 'شيف ومشتري مطعم يراجعان عينة بطاطس بجوار العبوة.',
    },
    received: true,
    approved: true,
  },
  R02: {
    order: 18,
    code: 'R02',
    masterFile: 'r02-master-4k.png',
    webFile: 'r02-wide.webp',
    webPath: '/images/tebara/r02-wide.webp',
    route: '/resources/frozen-potato-handling-cold-chain-guide',
    placementNote: {
      en: 'Cover card in /resources and header visual inside R02 article.',
      ar: 'غلاف بطاقة دليل الاستلام في /resources وصورة صدر المقال بعد مقدمته.',
    },
    alt: {
      en: 'A restaurant worker checks a potato pack while lifting it from a delivery carton.',
      ar: 'موظف يراجع عبوة بطاطس أثناء إخراجها من كرتونة التوريد.',
    },
    received: true,
    approved: true,
  },
};

export const SCENE_LIST: SceneDefinition[] = Object.values(SCENE_REGISTRY).sort(
  (a, b) => a.order - b.order
);

/**
 * Hero video configuration (separate from the 18 scenes above).
 * Fill `videoSrc` and `posterSrc` once delivered by Osama.
 */
export const HERO_MEDIA = {
  videoSrc: '',
  posterSrc: '/images/v4-hero-composition.jpg',
  received: false,
  approved: false,
  code: 'H01-VIDEO',
  expectedVideo: 'tebara-hero-pasta.mp4',
  expectedPoster: '/images/v4-hero-composition.jpg',
  alt: {
    en: 'Crispy golden fries and Tebara Foods packaging overlooking Egyptian potato fields',
    ar: 'أصابع بطاطس ذهبية مقرمشة مع عبوة Tebara Foods أمام حقول البطاطس المصرية',
  },
};

export function getScene(code: SceneCode): SceneDefinition {
  return SCENE_REGISTRY[code];
}

export function isSceneReady(code: SceneCode): boolean {
  const scene = SCENE_REGISTRY[code];
  return scene.received && scene.approved;
}

/**
 * Determines whether pending 16:9 scene placeholder frames should be visible.
 * Visible only in staging/preview builds — hidden on public production sites.
 */
export function showPreviewPlaceholders(siteMode?: 'staging' | 'production'): boolean {
  if (siteMode === 'production') return false;
  if (process.env.NEXT_PUBLIC_PREVIEW_SCENES === 'false') return false;
  return true;
}
