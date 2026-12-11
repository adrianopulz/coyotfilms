import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import { PulzLabCredit } from '@/components/layout/PulzLabCredit';
import { JsonLd } from '@/components/seo/JsonLd';
import { site } from '@/data/site';
import { DEFAULT_DESCRIPTION, DEFAULT_OG_IMAGE, DEFAULT_TITLE, LOCALE, siteJsonLd } from '@/lib/seo';
import './globals.css';

// Swap for the brand fonts. Only the weights in use, display: 'swap'.
const sans = Inter({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-sans-brand', display: 'swap' });

// Site-wide defaults only. No `alternates.canonical` here: each page sets its own
// via buildMetadata (lib/seo.ts), otherwise inner pages would inherit "/".
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: DEFAULT_TITLE, template: `%s | ${site.name}` },
  description: DEFAULT_DESCRIPTION,
  applicationName: site.name,
  robots: { index: true, follow: true },
  openGraph: {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    siteName: site.name,
    locale: LOCALE,
    type: 'website',
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: { card: 'summary_large_image', title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION, images: [DEFAULT_OG_IMAGE.url] },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#000000' };

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang={site.seo.lang} className={sans.variable}>
      <body className="flex min-h-screen flex-col bg-ink font-sans text-white">
        <JsonLd data={siteJsonLd()} />
        {/* <Header /> */}
        <main className="flex-1">{children}</main>
        <footer className="border-t border-white/10">
          {/* Footer content, then the credit as the last line */}
          <PulzLabCredit className="py-8" />
        </footer>
      </body>
    </html>
  );
}
