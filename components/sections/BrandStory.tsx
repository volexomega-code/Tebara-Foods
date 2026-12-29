'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, GalleryHorizontal, RotateCcw, Sprout } from 'lucide-react';
import type { Locale } from '@/lib/types';
import './brand-story.css';

// A chef's story. Each scene has a short chapter name, headline, voice and image description.
const scenes = [
  {
    file: 'chef', focus: '55% 45%',
    en: ['The chef', 'How many people made this fry?',
      'Just me? Look again. Most of the people who helped me cook today have never set foot in my kitchen.',
      'A chef holds up one golden fry with a pair of tongs.'],
    ar: ['الشيف', 'صباع البطاطس ده عمله كام واحد؟',
      'أنا لوحدي؟ طب تصدّق إن معظم اللي اشتغلوا معايا النهارده عمرهم ما دخلوا مطبخي؟',
      'شيف بيرفع صباع بطاطس ذهبي بالملقاط.'],
  },
  {
    file: 'blade', focus: '58% 54%',
    en: ['The blade', 'See that straight edge?',
      'I didn’t cut it. A blade did. And somewhere in a workshop, someone measured a sliver of steel to get that edge just right.',
      'A machinist measures a piece of steel with calipers.'],
    ar: ['السكينة', 'شايف الحرف ده مستقيم إزاي؟',
      'أنا ما قطعتوش. سكّينة قطعته. والسكّينة نفسها؟ في ورشة، فيه واحد قاس سُمك حتة صُلب بالملّي علشان الحرف ده.',
      'فنّي بيقيس قطعة صلب بدقة في ورشته.'],
  },
  {
    file: 'potato', focus: '50% 52%',
    en: ['The potato', 'And the length?',
      'Even the sharpest blade can’t cut a long fry from a short potato. For that, I need a farmer. And the farmer needs water.',
      'A grower holds a long, freshly dug potato in an Egyptian field.'],
    ar: ['الحبّة', 'طب والطول ده جه منين؟',
      'أشطر سكّينة في الدنيا مش هتطلّع صباع طويل من حبّة قصيرة. هنا ييجي دور الفلّاح. والفلّاح محتاج ميّه.',
      'حبّة بطاطس طويلة لسه طالعة من الأرض في إيد فلّاح مصري.'],
  },
  {
    file: 'pump', focus: '52% 48%',
    en: ['The pump', 'Ask him what he made for lunch.',
      '“Me? I fixed a pump.” He’s right. He got the water flowing again. He might never have touched a potato.',
      'A mechanic with a wrench beside an irrigation pump and canal.'],
    ar: ['الطلمبة', 'اسأله عملت إيه للغدا؟',
      'هيقولّك «أنا؟ أنا صلّحت طلمبة!» وعنده حق. هو رجّع الميّه للأرض، ويمكن ما لمسش حبّة بطاطس واحدة.',
      'ميكانيكي ماسك مفتاح ربط جنب طلمبة ري على الترعة.'],
  },
  {
    file: 'freeze', focus: '50% 64%',
    en: ['The cold', 'To serve these piping hot…',
      'The team at Tebara Foods freezes the fries one by one and seals the bag. A driver keeps them frozen all the way to my door.',
      'Individual straight-cut fries travel along a freezing line.'],
    ar: ['التجميد', 'علشان تاكلها سخنة كده…',
      'فريق تيبارا بيجمّد البطاطس صباع صباع، ويقفّل الكيس. وسوّاق طول السكة بيحافظ عليها متجمّدة لحد ما توصلّي.',
      'أصابع بطاطس مستقيمة ومنفصلة على سير التجميد.'],
  },
  {
    file: 'basket', focus: '50% 54%',
    en: ['The fryer', '“Just a few minutes.”',
      'That’s what I tell people when they ask how long the fries took. Funny how I only start counting when I open the bag.',
      'A basket of golden straight-cut fries drains above the fryer.'],
    ar: ['القلاية', '«دي كام دقيقة بس!»',
      'ده ردّي كل ما حد يسألني البطاطس خدت منّي قد إيه. واخد بالك؟ أنا ابتديت أحسب من ساعة ما فتحت الكيس.',
      'سلّة بطاطس ذهبية مرفوعة من القلاية.'],
  },
  {
    file: 'table', focus: '55% 45%',
    en: ['The table', 'They may never share a table.',
      'The farmer, the mechanic, the driver, the people at the factory and me. Today, we all had a hand in what’s on yours.',
      'A plate of fries passes between hands at an Egyptian breakfast table.'],
    ar: ['السفرة', 'يمكن عمرنا ما نقعد على سفرة واحدة.',
      'أنا والفلّاح والميكانيكي والسوّاق والناس اللي في المصنع. بس النهارده، حضّرنا سفرتك سوا.',
      'طبق بطاطس بيتنقّل من إيد لإيد على سفرة فطار مصرية.'],
  },
  {
    file: 'reply-fry', focus: '48% 50%',
    en: ['The reply', '“My compliments to the chef.”',
      'I look at that one fry and smile. “I’ll pass it on.”',
      'The chef smiles at a single golden fry held in his tongs.'],
    ar: ['الردّ', '«تسلم إيدك يا شيف.»',
      'ببصّ لصباع البطاطس وأبتسم. «الله يسلّمك… هوصّلهالهم.»',
      'الشيف بيبتسم وهو بيبصّ لصباع بطاطس ذهبي ماسكه بالملقاط.'],
  },
] as const;

const number = (n: number) => String(n).padStart(2, '0');
const photo = (file: string) => '/images/tebara/story/' + file + '.webp';

export function BrandStory({ locale }: { locale: Locale }) {
  const ar = locale === 'ar';
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const Forward = ar ? ArrowLeft : ArrowRight;
  const Back = ar ? ArrowRight : ArrowLeft;
  const last = index === scenes.length - 1;
  const move = (by: number) => setIndex(i => (i + by + scenes.length) % scenes.length);
  const collapse = () => {
    setExpanded(false);
    toggle.current?.focus({ preventScroll: true });
    toggle.current?.closest('section')?.scrollIntoView({ block: 'start' });
  };

  return (
    <section id="our-story" className="fry-story" dir={ar ? 'rtl' : 'ltr'} aria-labelledby="fry-heading"
      onKeyDown={e => {
        if (expanded || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        move((e.key === 'ArrowRight') !== ar ? 1 : -1);
      }}>
      <div className="fry-wrap">
        <div className="fry-top">
          <h2 id="fry-heading"><Sprout aria-hidden="true" />{ar ? 'حكاية تيبارا' : 'Our Brand Story'}</h2>
          <button type="button" ref={toggle} aria-expanded={expanded} aria-controls="fry-chapters"
            onClick={() => setExpanded(open => !open)}>
            {expanded ? <GalleryHorizontal aria-hidden="true" /> : <BookOpen aria-hidden="true" />}
            {expanded ? (ar ? 'مشهد بمشهد' : 'Scene by scene') : (ar ? 'اقرأ الحكاية كاملة' : 'Read the full story')}
          </button>
        </div>
        <div id="fry-chapters" data-mode={expanded ? 'all' : 'single'}
          onTouchStart={e => {
            const point = e.touches[0];
            start.current = !expanded && e.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
          }}
          onTouchCancel={() => { start.current = null; }}
          onTouchEnd={e => {
            const origin = start.current;
            start.current = null;
            if (expanded || !origin || e.touches.length) return;
            const dx = e.changedTouches[0].clientX - origin.x;
            const dy = e.changedTouches[0].clientY - origin.y;
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) move((dx < 0) !== ar ? 1 : -1);
          }}>
          {scenes.map((scene, i) => {
            const [name, title, body, alt] = scene[locale];
            return (
              <article key={scene.file} className="fry-scene" aria-hidden={!expanded && index !== i}>
                <div className="fry-photo">
                  <Image src={photo(scene.file)} fill unoptimized alt={alt} draggable={false}
                    style={{objectPosition:scene.focus}} />
                </div>
                <div className="fry-text">
                  <div className="fry-mark"><bdi dir="ltr">{number(i + 1)} / {number(scenes.length)}</bdi>{name}</div>
                  <h3 className="font-editorial">{title}</h3>
                  <p>{body}</p>
                </div>
              </article>
            );
          })}
          {!expanded && <div className="fry-actions">
            <button type="button" onClick={() => move(-1)} aria-label={ar ? 'المشهد السابق' : 'Previous scene'}><Back aria-hidden="true" /></button>
            <button type="button" onClick={() => move(1)}>
              {last ? (ar ? 'من الأول' : 'Start again') : index === 0 ? (ar ? 'كمّل الحكاية' : 'Follow the fry') : (ar ? 'المشهد التالي' : 'Next scene')}
              {last ? <RotateCcw aria-hidden="true" /> : <Forward aria-hidden="true" />}
            </button>
          </div>}
        </div>
        {!expanded && <>
          <div className="sr-only" aria-live="polite" aria-atomic="true">
            {index+1} / {scenes.length}. {scenes[index][locale][1]} {scenes[index][locale][2]}
          </div>
          <div className="fry-strip" role="group" aria-label={ar ? 'اختار مشهد' : 'Choose a scene'}>
            {scenes.map((scene, i) => (
              <button type="button" key={scene.file} onClick={() => setIndex(i)}
                aria-current={index === i ? 'step' : undefined} aria-label={number(i+1) + ' · ' + scene[locale][0]}>
                <span><Image src={photo(scene.file)} alt="" fill unoptimized draggable={false} style={{objectPosition:scene.focus}} /></span>
                <small>{scene[locale][0]}</small>
              </button>
            ))}
          </div>
        </>}
        <div className="fry-links">
          {expanded && <button type="button" className="journey-link" onClick={collapse}>
            <GalleryHorizontal aria-hidden="true" />{ar ? 'مشهد بمشهد' : 'Scene by scene'}
          </button>}
          <Link className="journey-link" href={'/' + locale + '/about'}>{ar ? 'عن تيبارا' : 'About Tebara Foods'} <Forward aria-hidden="true" /></Link>
          <Link className="journey-link" href={'/' + locale + '/quality'}>{ar ? 'الجودة والتجميد السريع' : 'Quality and freezing'} <Forward aria-hidden="true" /></Link>
          {(last || expanded) && <Link className="journey-link" href={'/' + locale + '/products/straight-cut-french-fries'}>
            {ar ? 'اكتشف البطاطس المستقيمة' : 'Explore straight cut fries'} <Forward aria-hidden="true" />
          </Link>}
        </div>
      </div>
    </section>
  );
}
