import type { Metadata, Viewport } from 'next';
import { Chakra_Petch, Inter } from 'next/font/google';
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { JsonLd } from '@/components/seo/JsonLd';
import { site } from '@/data/site';
import { getContact } from '@/lib/cms';
import { DEFAULT_DESCRIPTION, DEFAULT_OG_IMAGE, DEFAULT_TITLE, LOCALE, siteJsonLd } from '@/lib/seo';
import { waLink } from '@/lib/whatsapp';
import './globals.css';

// Titles: Chakra Petch (TODO: the real wordmark font, if licensed for web).
// Only the title font is preloaded (brief §5).
const display = Chakra_Petch({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-chakra',
  display: 'swap',
});
const sans = Inter({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-inter', display: 'swap', preload: false });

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

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#121212' };

export default async function RootLayout({ children }: LayoutProps<'/'>) {
  const contact = await getContact();
  const whatsappHref = waLink(contact.whatsappMessage, contact.whatsappNumber);
  return (
    <html lang={site.seo.lang} className={`${display.variable} ${sans.variable}`}>
      <body className="flex min-h-screen flex-col bg-coyot-black font-sans text-coyot-white antialiased">
        <JsonLd data={siteJsonLd(contact)} />
        <Header whatsappHref={whatsappHref} />
        <main id="contenido" className="flex-1">
          {children}
        </main>
        <Footer contact={contact} />
        <FloatingWhatsApp href={whatsappHref} />
      </body>
    </html>
  );
}
