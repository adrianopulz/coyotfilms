// TuPanel access layer (main endpoint: client data + every page with its
// paragraphs). Pages read data through the getters below and always get the
// local contract types back (data/*), so section components don't know where
// the data came from. See docs/tupanel.md.
import 'server-only';
import { cacheLife, cacheTag } from 'next/cache';
import { getSiteData } from '@adrianopulz/next-cms-core/server';
import { ICON_NAMES, type IconName } from '@/components/ui/icons';
import * as fallback from '@/data/content';
import type { Benefit, Faq, HeroContent, Img, Section, Service, Step, Work } from '@/data/content';
import { directionsUrl, staticContact, type Contact } from '@/data/site';
import { normalize } from '@/lib/format';
import { WA_MESSAGES } from '@/lib/whatsapp';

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
  /** Optional (works): [before, after] for the comparison slider. */
  images?: CmsImage[] | null;
};

export type CmsComponent =
  | {
      type: 'hero';
      data: {
        /** Optional new field (see DRUPAL.md). */
        eyebrow?: string;
        title?: string;
        subtitle?: string;
        link?: CmsLink;
        images?: CmsImage[];
      };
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

export type CmsPage = {
  title: string;
  slug: string | null;
  /** Metatag values (optional, see DRUPAL.md). */
  seo?: { title?: string | null; description?: string | null } | null;
  components: CmsComponent[];
};

export type CmsSite = {
  client: {
    name?: string;
    /** Local format, e.g. "(975) 622211": the site adds +595. */
    phone?: string;
    facebook?: string;
    instagram?: string;
    /** Full number, e.g. "595975622211". */
    whatsapp?: string;
    // Optional fields proposed for this site (DRUPAL.md). Missing = site.ts value.
    whatsapp_message?: string | null;
    address?: string | null;
    address_short?: string | null;
    hours?: string | null;
    maps_url?: string | null;
    latitude?: number | string | null;
    longitude?: number | string | null;
    years_in_business?: number | string | null;
    warranty?: string | null;
  };
  /** Keyed by page slug ("home", …). */
  pages: Record<string, CmsPage>;
};

/**
 * Content language. TuPanel serves `es`; a second language (pt-br) would be a
 * separate endpoint/langcode passed to getSiteData. Not implemented yet.
 */
export const CMS_LANG = 'es';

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

/** Rich text → list items (<li>) as plain text. */
export function htmlListItems(html: string | null | undefined) {
  if (!html) return [];
  return [...html.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)].map((m) => htmlToText(m[1])).filter((t): t is string => !!t);
}

/** Rich text without its lists → plain text (the intro before the bullets). */
export function htmlWithoutLists(html: string | null | undefined) {
  return htmlToText(html?.replace(/<(ul|ol)[^>]*>[\s\S]*?<\/\1>/gi, ''));
}

function toNumber(v: number | string | null | undefined) {
  const n = typeof v === 'string' ? Number(v.replace(',', '.')) : v;
  return typeof n === 'number' && Number.isFinite(n) ? n : null;
}

function toIcon(name: string | null | undefined, fallbackIcon: IconName): IconName {
  return (ICON_NAMES as readonly string[]).includes(name ?? '') ? (name as IconName) : fallbackIcon;
}

/** `cards` paragraph of the home page, by variation. */
async function homeCards(variation: string) {
  const cms = await getCmsSite();
  return findComponent(cms?.pages.home, 'cards', variation)?.data;
}

/** Section heading/intro from the paragraph, items mapped; no items = static section. */
function toSection<T>(
  data: Awaited<ReturnType<typeof homeCards>>,
  staticSection: Section<T>,
  map: (card: CmsCard, index: number) => T | null,
): Section<T> {
  const items = (data?.cards ?? []).map(map).filter((i): i is T => i !== null);
  if (!items.length) return staticSection;
  return { heading: data?.title || staticSection.heading, intro: htmlToText(data?.text) ?? staticSection.intro, items };
}

// ---------------------------------------------------------------------------
// Section getters → local contract types (one per integrated section)
// ---------------------------------------------------------------------------

/** Contact facts: TuPanel `client` fields override data/site.ts one by one. */
export async function getContact(): Promise<Contact> {
  const c = (await getCmsSite())?.client;
  if (!c) return staticContact;
  const s = staticContact;
  const lat = toNumber(c.latitude);
  const lng = toNumber(c.longitude);
  const digits = c.whatsapp?.replace(/\D/g, '');
  return {
    ...s,
    whatsappNumber: digits || s.whatsappNumber,
    whatsappMessage: c.whatsapp_message || s.whatsappMessage,
    address: c.address || s.address,
    addressShort: c.address_short || s.addressShort,
    mapsQuery: c.address || s.mapsQuery,
    directionsUrl: c.maps_url || (c.address ? directionsUrl(c.address) : s.directionsUrl),
    geo: lat !== null && lng !== null ? { lat, lng } : s.geo,
    hours: c.hours || s.hours,
    social: { facebook: c.facebook || s.social.facebook, instagram: c.instagram || s.social.instagram },
    yearsInBusiness: toNumber(c.years_in_business) ?? s.yearsInBusiness,
    warranty: c.warranty || s.warranty,
  };
}

/** Home SEO (Metatag fields on the home node). */
export async function getHomeSeo() {
  const seo = (await getCmsSite())?.pages.home?.seo;
  return { title: seo?.title || undefined, description: seo?.description || undefined };
}

/** Home hero: TuPanel fields override the static ones; the rest stays static. */
export async function getHomeHero(): Promise<HeroContent> {
  const cms = await getCmsSite();
  const data = findComponent(cms?.pages.home, 'hero')?.data;
  const s = fallback.hero;
  if (!data) return s;
  return {
    eyebrow: data.eyebrow || s.eyebrow,
    title: data.title || s.title,
    subtitle: data.subtitle || s.subtitle,
    primaryLabel: data.link?.text || s.primaryLabel,
    secondaryLabel: s.secondaryLabel,
    images: data.images?.length ? data.images.map((img) => toImage(img, s.title)) : s.images,
  };
}

/**
 * `cards` / `services`: title, subtitle = icon key, text = summary <p> + <ul>
 * of benefits, link.text = prefilled WhatsApp message (optional).
 */
export async function getServices(): Promise<Section<Service>> {
  return toSection(await homeCards('services'), fallback.services, (card, i) => {
    if (!card.title) return null;
    return {
      id: normalize(card.title).replace(/[^a-z0-9]+/g, '-'),
      title: card.title,
      icon: toIcon(card.subtitle, i % 2 ? 'layers' : 'sun-dim'),
      summary: htmlWithoutLists(card.text) ?? '',
      benefits: htmlListItems(card.text),
      whatsappMessage: card.link?.text || WA_MESSAGES.service(card.title),
    };
  });
}

/** `cards` / `benefits`: title, subtitle = icon key. */
export async function getBenefits(): Promise<Section<Benefit>> {
  return toSection(await homeCards('benefits'), fallback.benefits, (card) =>
    card.title ? { title: card.title, icon: toIcon(card.subtitle, 'shield-check') } : null,
  );
}

/** `cards` / `works`: title = car model, subtitle = service, image (or images = [before, after]). */
export async function getWorks(): Promise<Section<Work>> {
  return toSection(await homeCards('works'), fallback.works, (card) => {
    const alt = [card.title, card.subtitle].filter(Boolean).join(' · ');
    const pair = card.images?.length === 2 ? card.images : null;
    const main = pair ? pair[1] : card.image;
    if (!main) return null;
    const image: Img = toImage(main, alt);
    return {
      title: card.title ?? '',
      service: card.subtitle ?? '',
      image,
      ...(pair ? { before: toImage(pair[0], `${alt} (antes)`) } : {}),
    };
  });
}

/** `cards` / `steps`: title, text (optional). */
export async function getSteps(): Promise<Section<Step>> {
  return toSection(await homeCards('steps'), fallback.steps, (card) =>
    card.title ? { title: card.title, text: htmlToText(card.text) } : null,
  );
}

/** `cards` / `faq`: title = question, text = answer. */
export async function getFaqs(): Promise<Section<Faq>> {
  return toSection(await homeCards('faq'), fallback.faqs, (card) => {
    const answer = htmlToText(card.text);
    return card.title && answer ? { question: card.title, answer } : null;
  });
}
