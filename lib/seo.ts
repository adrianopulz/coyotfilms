// SEO helpers: one place for <head> metadata and Schema.org (JSON-LD).
//
// Rules (see docs/seo.md):
// - The root layout never sets `alternates.canonical`: every page passes its own
//   path through `buildMetadata`, otherwise inner pages inherit "/".
// - Next merges metadata shallowly: a page that sets `openGraph` replaces the
//   layout's whole `openGraph` object. `buildMetadata` always returns the full
//   object (siteName, locale, type, url, images) so nothing gets lost.
// - JSON-LD only states what is visible on the page (e.g. no price in `offers`
//   if the page shows "Consultar precio").
import type { Metadata } from 'next';
import { site, staticContact, type Contact } from '@/data/site';

export const SITE_URL = site.url;
export const LOCALE = site.seo.locale;
export const DEFAULT_TITLE = site.seo.defaultTitle;
export const DEFAULT_DESCRIPTION = site.seo.defaultDescription;
export const DEFAULT_OG_IMAGE = site.seo.ogImage;

/** Ids that tie the JSON-LD nodes together (and to the PulzLab ecosystem). */
export const BUSINESS_ID = `${SITE_URL}/#business`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const PULZLAB_ORG = {
  '@type': 'Organization',
  '@id': 'https://pulzlab.com.py/#organization',
  name: 'PulzLab',
  url: 'https://pulzlab.com.py',
} as const;

export function absoluteUrl(path: string) {
  if (/^https?:\/\//.test(path)) return path;
  return path === '/' ? SITE_URL : `${SITE_URL}${path.startsWith('/') ? '' : '/'}${path}`;
}

/**
 * Joins text parts and cuts at a word boundary so the meta description stays
 * within ~160 chars (for CMS content that has no dedicated SEO field).
 */
export function metaDescription(parts: (string | undefined)[], max = 160) {
  const text = parts.filter(Boolean).join(' ').replace(/\s+/g, ' ').trim();
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,.;:]+$/, '')}…`;
}

type BuildMetadataOptions = {
  /** Route path, e.g. "/servicios". Becomes the canonical. */
  path: string;
  /** Full <title>, brand included (50–60 chars). Not passed through the layout template. */
  title: string;
  /** 140–160 chars, unique per page. */
  description: string;
  /** Social image (site-relative or absolute). Defaults to the site OG image. */
  image?: string;
  imageAlt?: string;
  type?: 'website' | 'article';
};

export function buildMetadata({ path, title, description, image, imageAlt, type = 'website' }: BuildMetadataOptions): Metadata {
  const images = image
    ? [{ url: image, alt: imageAlt ?? title }]
    : [{ ...DEFAULT_OG_IMAGE, alt: imageAlt ?? DEFAULT_OG_IMAGE.alt }];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: site.name, locale: LOCALE, type, images },
    twitter: { card: 'summary_large_image', title, description, images: images.map((i) => i.url) },
  };
}

// ---------------------------------------------------------------------------
// JSON-LD builders (render with <JsonLd data={...} />)
// ---------------------------------------------------------------------------

/**
 * Site-wide graph: the business (LocalBusiness subtype) + the website.
 * Rendered in the root layout from getContact() (TuPanel, falling back to data/site.ts).
 */
export function siteJsonLd(contact: Contact = staticContact) {
  const sameAs = Object.values(contact.social).filter((u): u is string => Boolean(u));
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': site.seo.businessType,
        '@id': BUSINESS_ID,
        name: site.name,
        alternateName: `${site.name} ${site.tagline}`,
        url: SITE_URL,
        logo: absoluteUrl('/logo.png'),
        image: absoluteUrl(DEFAULT_OG_IMAGE.url),
        description: DEFAULT_DESCRIPTION,
        telephone: contact.phoneE164,
        address: {
          '@type': 'PostalAddress',
          streetAddress: site.streetAddress,
          addressLocality: site.city,
          addressRegion: site.region,
          addressCountry: site.country,
        },
        areaServed: [
          { '@type': 'City', name: site.city },
          { '@type': 'AdministrativeArea', name: site.region },
        ],
        hasMap: contact.directionsUrl,
        ...(contact.geo ? { geo: { '@type': 'GeoCoordinates', latitude: contact.geo.lat, longitude: contact.geo.lng } } : {}),
        // TODO: confirm hours with the client (site.openingHours, e.g. "Mo-Fr 08:00-18:00").
        ...(contact.openingHours.length ? { openingHours: contact.openingHours } : {}),
        ...(sameAs.length ? { sameAs } : {}),
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: SITE_URL,
        name: site.name,
        inLanguage: site.seo.lang,
        publisher: { '@id': BUSINESS_ID },
        creator: PULZLAB_ORG,
      },
    ],
  };
}

export type BreadcrumbItem = { label: string; href?: string };

/** BreadcrumbList for the visible breadcrumb. The last item (current page) has no `item` URL. */
export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      ...(c.href && i < items.length - 1 ? { item: absoluteUrl(c.href) } : {}),
    })),
  };
}

export type ProductLd = {
  /** Page path, e.g. "/productos/<slug>". */
  path: string;
  name: string;
  description: string;
  images: string[];
  brand?: string;
  category?: string;
  /** Guaraníes. Only when the page shows it. */
  price?: number;
};

/** Product page (sites with a catalog). `offers` only when the page shows a price. */
export function productJsonLd(product: ProductLd) {
  const url = absoluteUrl(product.path);
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${url}#product`,
    name: product.name,
    description: product.description,
    image: product.images.map(absoluteUrl),
    ...(product.brand ? { brand: { '@type': 'Brand', name: product.brand } } : {}),
    ...(product.category ? { category: product.category } : {}),
    url,
    ...(product.price
      ? {
          offers: {
            '@type': 'Offer',
            url,
            price: product.price,
            priceCurrency: 'PYG',
            seller: { '@id': BUSINESS_ID },
          },
        }
      : {}),
  };
}
