import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { Inter, Sansita } from 'next/font/google';
import { AppProviders } from '@/components/providers/AppProviders';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const sansita = Sansita({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-sansita',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL || 'https://tebarafoods.com'),
  title: 'Tebara Foods',
  description:
    'Explore Tebara Foods frozen fries and wedges, compare cuts and serving ideas, and contact sales about supply.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icons/favicon-16.png', sizes: '16x16', type: 'image/png' },
      { url: '/icons/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icons/favicon-48.png', sizes: '48x48', type: 'image/png' },
    ],
    apple: [{ url: '/icons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    title: 'Frozen Fries and Potato Wedges | Tebara Foods',
    description:
      'Explore Tebara Foods frozen fries and wedges, compare cuts and serving ideas, and contact sales about supply.',
    type: 'website',
    images: [{ url: '/images/tebara/h04-wide.webp', width: 1920, height: 1080, alt: 'Tebara Foods' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Frozen Fries and Potato Wedges | Tebara Foods',
    description:
      'Explore Tebara Foods frozen fries and wedges, compare cuts and serving ideas, and contact sales about supply.',
    images: ['/images/tebara/h04-wide.webp'],
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const headerList = await headers();
  const locale = headerList.get('x-tebara-locale') === 'ar' ? 'ar' : 'en';
  const dir = locale === 'ar' ? 'rtl' : 'ltr';

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${inter.variable} ${sansita.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased bg-white text-[#454955]" suppressHydrationWarning>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
