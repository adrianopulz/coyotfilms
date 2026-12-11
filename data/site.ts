// Global site data: the only file with business facts. lib/seo.ts, the layout
// and the JSON-LD read from here. Later most of it comes from TuPanel
// (`client` in GET /api/site). Every 'TODO' must be filled before launch.

export const site = {
  name: 'TODO Nombre',
  /** Short complement shown next to the name ("Equipamientos", "Estudio Jurídico"…). */
  tagline: 'TODO',
  /** Production domain, https, no trailing slash. */
  url: 'https://TODO.com.py',
  phoneDisplay: '+595 TODO',
  phoneE164: '+595TODO',
  whatsapp: 'https://wa.me/595TODO',
  /** Full address as shown on the page. */
  address: 'TODO calle, Ciudad - Py',
  /** Schema.org PostalAddress parts. */
  streetAddress: 'TODO calle',
  city: 'TODO Ciudad',
  region: 'TODO Departamento',
  country: 'PY',
  /** Text query for the Google Maps embed / link. */
  mapsQuery: 'TODO calle, Ciudad, Paraguay',
  social: {
    facebook: null as string | null,
    instagram: null as string | null,
  },
  /** Opening hours as shown on the page; hidden while null. */
  hours: null as string | null,

  seo: {
    /** Home <title>, 50–60 chars, brand included. */
    defaultTitle: 'TODO Nombre | Qué hace en Ciudad',
    /** Home meta description, 140–160 chars. */
    defaultDescription: 'TODO',
    /** Most specific Schema.org LocalBusiness subtype (AutoPartsStore, LegalService, Restaurant…). */
    businessType: 'LocalBusiness',
    /** BCP 47 for <html lang> / inLanguage, and the Open Graph locale. */
    lang: 'es-PY',
    locale: 'es_PY',
    /** 1200×630 in public/. */
    ogImage: { url: '/og-image.jpg', width: 1200, height: 630, alt: 'TODO Nombre — qué hace en Ciudad' },
  },
};

export const menuItems = [
  { label: 'Inicio', href: '/' },
  { label: 'Contacto', href: '/contacto' },
] as const;

export function whatsappLink(message?: string) {
  return message ? `${site.whatsapp}?text=${encodeURIComponent(message)}` : site.whatsapp;
}
