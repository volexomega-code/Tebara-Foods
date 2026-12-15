import { NextRequest, NextResponse } from 'next/server';
import { catalogRepository } from '@/lib/repository';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const query = searchParams.get('q') ?? undefined;
  const cut = searchParams.get('cut') ?? undefined;
  const channel = searchParams.get('channel') ?? undefined;

  const [products, settings] = await Promise.all([
    catalogRepository.listPublicProducts({ query, cut, channel }),
    catalogRepository.getSiteSettings(),
  ]);

  return NextResponse.json({
    siteMode: settings.siteMode,
    count: products.length,
    products,
  });
}
