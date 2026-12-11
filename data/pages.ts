// One record per page: drives both the <head> metadata and the visible
// PageHeader. Mirrors what a TuPanel page node provides (title, description,
// image + SEO fields). See docs/tupanel.md.
import type { Metadata } from 'next';
import { buildMetadata, DEFAULT_DESCRIPTION, DEFAULT_TITLE } from '@/lib/seo';

export type PageMeta = {
  path: string;
  /** Breadcrumb label */
  label: string;
  title: string;
  /** Short (≤ ~160 chars): shown under the H1 and used as meta description */
  description: string;
  image?: string;
  /** <title>, brand included, 50–60 chars. */
  seoTitle: string;
  /** Meta description, 140–160 chars. Falls back to `description`. */
  seoDescription?: string;
};

export const pages = {
  home: {
    path: '/',
    label: 'Inicio',
    title: 'Inicio',
    description: DEFAULT_DESCRIPTION,
    seoTitle: DEFAULT_TITLE,
  },
  // One entry per route, e.g.:
  // contacto: { path: '/contacto', label: 'Contacto', title: '…', description: '…', seoTitle: 'Contacto … | Nombre', seoDescription: '…' },
} satisfies Record<string, PageMeta>;

export function pageMetadata(page: PageMeta): Metadata {
  return buildMetadata({
    path: page.path,
    title: page.seoTitle,
    description: page.seoDescription ?? page.description,
    image: page.image,
  });
}
