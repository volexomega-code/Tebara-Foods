import { NextResponse, type NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const isArabic = pathname === '/ar' || pathname.startsWith('/ar/');
  const locale = isArabic ? 'ar' : 'en';

  const requestHeaders = new Headers(req.headers);
  requestHeaders.set('x-tebara-locale', locale);

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|icons|fonts|images|assets|media|robots.txt|sitemap.xml).*)',
  ],
};
