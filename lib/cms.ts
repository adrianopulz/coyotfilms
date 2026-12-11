// TuPanel access layer (main endpoint: client data + every page with its
// paragraphs). Pages read data through the getters below and always get the
// local contract types back (data/*), so section components don't know where
// the data came from. See docs/tupanel.md.
import 'server-only';
import { cacheLife, cacheTag } from 'next/cache';
import { getSiteData } from '@adrianopulz/next-cms-core/server';
import type { HeroProps } from '@/components/sections/Hero';
import { hero as staticHero } from '@/data/content';

// ---------------------------------------------------------------------------
// Raw API types (GET /api/site)
// ---------------------------------------------------------------------------

export type CmsLink = { url: string; text?: string };
/** Plain URL or `{ url, alt }` (TuPanel sends the alt from the media field). */
export type CmsImage = string | { url: string; alt?: string };

export type CmsCard = {
  title?: string;
  subtitle?: string | null;
  /** Rich text ("<p>…</p>\n"). */
  text?: string | null;
  link?: CmsLink | null;
  image?: CmsImage | null;
};

export type CmsComponent =
  | {
      type: 'hero';
      data: { title?: string; subtitle?: string; link?: CmsLink; images?: CmsImage[] };
    }
  | {
      type: 'cards';
      data: {
        title?: string;
        text?: string | null;
        /** Which section the cards are ('featured_services', 'bento', …). */
        variation?: string;
        cards?: CmsCard[];
      };
    }
  | { type: string; data: Record<string, unknown> };

export type CmsPage = { title: string; slug: string | null; components: CmsComponent[] };

export type CmsSite = {
  client: {
    name?: string;
    /** Local format, e.g. "(975) 622211": the site adds +595. */
    phone?: string;
    facebook?: string;
    instagram?: string;
    /** Full number, e.g. "595975622211". */
    whatsapp?: string;
  };
  /** Keyed by page slug ("home", …). */
  pages: Record<string, CmsPage>;
};

/** Tag sent by TuPanel to /api/invalidate-cache when content changes. */
export const SITE_DATA_TAG = 'site-data';

/**
 * Whole site payload, cached. Returns null when TuPanel is unreachable or not
 * configured, so every getter falls back to the static content.
 *
 * Caching is done only here ('use cache' + tag). The lib's own fetch cache is
 * turned off (`revalidate: 0`): it lands in .next/cache/fetch-cache, survives
 * between builds for 1h and made builds ship stale CMS content.
 */
export async function getCmsSite(): Promise<CmsSite | null> {
  'use cache';
  cacheTag(SITE_DATA_TAG);
  cacheLife('hours');
  if (!process.env.API_SITE_ENDPOINT) return null;
  try {
    return (await getSiteData({ revalidate: 0 })) as CmsSite;
  } catch (error) {
    console.error('[cms] TuPanel request failed, using static content:', error);
    return null;
  }
}

/**
 * First paragraph of a type in a page. A page can hold several paragraphs of
 * the same type (e.g. many `cards`); `variation` tells them apart.
 */
export function findComponent<T extends CmsComponent['type']>(page: CmsPage | undefined, type: T, variation?: string) {
  return page?.components.find(
    (c) => c.type === type && (variation === undefined || (c.data as { variation?: string }).variation === variation),
  ) as Extract<CmsComponent, { type: T }> | undefined;
}

// ---------------------------------------------------------------------------
// Value helpers
// ---------------------------------------------------------------------------

/** TuPanel rich text ("<p>…</p>\n") → plain text, for short intro lines. */
export function htmlToText(html: string | null | undefined) {
  if (!html) return undefined;
  const text = html
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
  return text || undefined;
}

/** "Gs. 95.000" / "<p>95.000</p>" → 95000. No number → undefined ("Consultar precio"). */
export function parseGs(text: string | null | undefined) {
  const match = htmlToText(text)?.match(/\d[\d.,]*/);
  if (!match) return undefined;
  const value = Number(match[0].replace(/[.,]/g, ''));
  return value > 0 ? value : undefined;
}

export function imageUrl(img: CmsImage) {
  return typeof img === 'string' ? img : img.url;
}

/** Normalizes a CMS image. Without an alt from TuPanel, `fallbackAlt` is used. */
export function toImage(img: CmsImage, fallbackAlt: string) {
  const { url, alt } = typeof img === 'string' ? { url: img, alt: undefined } : img;
  return { src: url, alt: alt || fallbackAlt };
}

// ---------------------------------------------------------------------------
// Section getters → local contract types (one per integrated section)
// ---------------------------------------------------------------------------

/** Home hero: TuPanel fields override the static ones; the rest stays static. */
export async function getHomeHero(): Promise<HeroProps> {
  const cms = await getCmsSite();
  const data = findComponent(cms?.pages.home, 'hero')?.data;
  if (!data) return staticHero;
  return {
    ...staticHero,
    title: data.title || staticHero.title,
    subtitle: data.subtitle || staticHero.subtitle,
    cta: data.link?.url ? { href: data.link.url, label: data.link.text || staticHero.cta.label } : staticHero.cta,
    images: data.images?.length ? data.images.map((img) => toImage(img, staticHero.title)) : staticHero.images,
  };
}
