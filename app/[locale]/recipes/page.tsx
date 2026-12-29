import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Rail } from '@/components/shop/Rail';
import { isValidLocale } from '@/lib/i18n';
import { pageMetadata, siteOrigin, jsonLd } from '@/lib/seo';
import { recipes } from '@/lib/recipes';
import { catalogRepository } from '@/lib/repository';

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const ar = locale === 'ar';
  return pageMetadata(
    locale,
    '/recipes',
    ar ? 'وصفات بطاطس وأفكار تقديم مصرية' : 'Fries & Wedge Recipes from Egypt',
    ar
      ? 'جرّب ويدجز بالطحينة مع الفول والطعمية، أو مموّجة مع صوص العسل والمستردة. ست وصفات بالمقادير وخطوات التقديم.'
      : 'Serve wedges with lemon tahini or crinkle fries with honey mustard. Explore six Egyptian kitchen ideas with ingredients and simple steps.',
    recipes[2].img,
  );
}

export default async function Recipes({ params }: Props) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const ar = locale === 'ar';
  const products = await catalogRepository.listPublicProducts();
  const path = '/' + locale + '/recipes/';
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: recipes.map((r, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: siteOrigin + path + r.slug,
    })),
  };
  return (
    <div className="tb-shop">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ld) }} />
      <section className="tb-pair tb-feature">
        <div>
          <span className="tb-tag">{ar ? 'وصفات من المطبخ المصري' : 'From the Egyptian kitchen'}</span>
          <h1 className="font-editorial">{ar ? 'مين هياخد آخر قطعة؟' : 'Who gets the last wedge?'}</h1>
          <p>
            {ar
              ? 'الفول لسه سخن، والطعمية لسه طالعة. سيب مكان لطبق ويدجز وطحينة بالليمون في نص السفرة.'
              : 'The ful is warm and the taameya just came out of the pan. Make room for a plate of wedges and lemon tahini.'}
          </p>
          <Link className="tb-button" href={path + recipes[2].slug}>
            {ar ? 'جرّب وصفة الفطار' : 'Make this breakfast'}
          </Link>
        </div>
        <Image
          src={recipes[2].img}
          alt={recipes[2][locale].title}
          width={512}
          height={512}
          priority
          unoptimized
        />
      </section>
      <div className="tb-intro">
        <span className="tb-tag">{ar ? 'ست تقطيعات • ست وصفات' : 'Six cuts • Six recipes'}</span>
        <h2 className="font-editorial">{ar ? 'هناكل إيه النهارده؟' : 'What’s on the table?'}</h2>
      </div>
      <Rail id="dishes" locale={locale} title={ar ? 'من المطبخ' : 'Serving ideas'}>
        {recipes.map((r) => (
          <article key={r.slug} className="tb-card">
            <Link href={path + r.slug}>
              <Image unoptimized src={r.img} alt={r[locale].title} width={512} height={512} />
              <h3 className="font-editorial">{r[locale].title}</h3>
            </Link>
            <p>{products.find((p) => p.slug === r.product)?.name[locale]}</p>
            <Link className="tb-link" href={path + r.slug}>
              {ar ? 'افتح الوصفة' : 'View recipe'}
            </Link>
          </article>
        ))}
      </Rail>
    </div>
  );
}
