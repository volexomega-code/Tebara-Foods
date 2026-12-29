import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { recipes } from '@/lib/recipes';
import { isValidLocale } from '@/lib/i18n';
import { jsonLd, siteOrigin, pageMetadata } from '@/lib/seo';
import { catalogRepository } from '@/lib/repository';

type Props = { params: Promise<{ locale: string; slug: string }> };
export function generateStaticParams() {
  return recipes.map(({ slug }) => ({ slug }));
}
async function resolve({ params }: Props) {
  const { locale, slug } = await params;
  const r = recipes.find((item) => item.slug === slug);
  if (!isValidLocale(locale) || !r) notFound();
  return { locale, r, copy: r[locale], ar: locale === 'ar' };
}
export async function generateMetadata(props: Props) {
  const { locale, r, copy, ar } = await resolve(props);
  return pageMetadata(
    locale,
    '/recipes/' + r.slug,
    (ar ? 'وصفة ' : '') + copy.title,
    copy.reason + ' ' + copy.steps[1],
    r.img,
  );
}
export default async function Recipe(props: Props) {
  const { locale, r, copy, ar } = await resolve(props);
  const product = await catalogRepository.getProductBySlug(r.product);
  const root = '/' + locale;
  const url = siteOrigin + root + '/recipes/' + r.slug;
  const ingredients = copy.ingredients.replace(/\.$/, '').split(/[,،] /);
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: copy.title,
    description: copy.reason,
    image: [siteOrigin + r.img],
    url,
    inLanguage: locale,
    author: { '@type': 'Organization', name: 'Tebara Foods', url: siteOrigin },
    recipeIngredient: ingredients,
    recipeInstructions: copy.steps.map((text, i) => ({
      '@type': 'HowToStep',
      text,
      url: url + '#step-' + (i + 1),
    })),
  };
  return (
    <article className="tb-shop">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ld) }} />
      <section className="tb-pair tb-feature">
        <div>
          <Link href={root + '/recipes'} className="tb-link">
            {ar ? 'كل الوصفات' : 'All recipes'}
          </Link>
          <h1 className="font-editorial">{copy.title}</h1>
          <p>{copy.reason}</p>
          {product && (
            <Link href={root + '/products/' + product.slug} className="tb-button">
              {product.name[locale]}
            </Link>
          )}
        </div>
        <Image priority unoptimized src={r.img} width={512} height={512} alt={copy.title} />
      </section>
      <section className="tb-pair tb-method">
        <div>
          <h2 className="font-editorial">{ar ? 'المكونات' : 'Ingredients'}</h2>
          <ul>
            {ingredients.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-editorial">{ar ? 'طريقة التقديم' : 'How to serve'}</h2>
          <ol>
            {copy.steps.map((step, i) => (
              <li id={'step-' + (i + 1)} key={i}>
                {step}
              </li>
            ))}
          </ol>
          <div className="tb-actions">
            {product && (
              <Link className="tb-button" href={root + '/contact?product=' + product.slug + '#rfq-form'}>
                {ar ? 'اطلب عرض سعر' : 'Request a quote'}
              </Link>
            )}
            <Link className="tb-link" href={root + '/products#cuts'}>
              {ar ? 'قارن التقطيعات' : 'Compare cuts'}
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
