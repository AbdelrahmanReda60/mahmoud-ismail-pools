import type { Metadata, Viewport } from 'next';
import { Cairo, Inter } from 'next/font/google';
import { ThemeProvider } from 'next-themes';
import { I18nProvider } from '@/lib/i18n';
import { siteConfig } from '@/config/site';
import './globals.css';

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-cairo',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0b0f17' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://mahmoudismail-pools.com'),
  title: `${siteConfig.name.ar} | ${siteConfig.roleTitle.ar}`,
  description: siteConfig.metaDescription.ar,
  keywords: [
    'حمامات سباحة مصر',
    'نافورات وشلالات مائية',
    'صيانة حمامات سباحة',
    'غرف طلمبات وفلاتر رمل',
    'محمود إسماعيل',
    'تنسيق مواقع ومسابح',
    'Swimming pools contractor Egypt',
    'Fountain installation Egypt',
    'Pool maintenance Cairo',
  ],
  authors: [{ name: siteConfig.name.en }],
  openGraph: {
    title: `${siteConfig.name.ar} — تنفيذ وإشراف حمامات السباحة والنافورات`,
    description: siteConfig.metaDescription.ar,
    locale: 'ar_EG',
    type: 'website',
    images: [
      {
        url: '/images/hero/hero_main.webp',
        width: 1200,
        height: 630,
        alt: `${siteConfig.name.ar} — حمامات سباحة ونافورات`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name.ar} | حمامات السباحة والنافورات`,
    description: siteConfig.metaDescription.ar,
    images: ['/images/hero/hero_main.webp'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning className={`${cairo.variable} ${inter.variable}`}>
      <body className="font-arabic antialiased selection:bg-cyan-500 selection:text-white">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <I18nProvider>{children}</I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
