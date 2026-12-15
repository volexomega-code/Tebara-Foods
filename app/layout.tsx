import type { Metadata } from 'next';
import { Inter, Readex_Pro, Sansita } from 'next/font/google';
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

const readexPro = Readex_Pro({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600'],
  variable: '--font-readex',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Tebara Foods — From field to future.',
  description:
    'Official bilingual corporate and B2B commercial inquiry website for Tebara Foods — frozen potato products from field to future.',
  openGraph: {
    title: 'Tebara Foods — From field to future.',
    description:
      'Official bilingual corporate and B2B commercial inquiry website for Tebara Foods — frozen potato products from field to future.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tebara Foods — From field to future.',
    description:
      'Official bilingual corporate and B2B commercial inquiry website for Tebara Foods — frozen potato products from field to future.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${inter.variable} ${sansita.variable} ${readexPro.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased bg-white text-[#454955]" suppressHydrationWarning>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
