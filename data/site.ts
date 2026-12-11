// Global site data: the only file with business facts. lib/seo.ts, the layout
// and the JSON-LD read from here. TuPanel (`client` in GET /api/site) can
// override the contact fields: see getContact() in lib/cms.ts and DRUPAL.md.
// Every 'TODO' must be filled before launch.

export const site = {
  name: 'Coyot Films',
  /** Short complement shown next to the name. */
  tagline: 'Polarizado y Envelopamiento',
  /** Production domain, https, no trailing slash. TODO: confirm the real domain. */
  url: 'https://coyotfilms.com.py',
  phoneDisplay: '+595 983 262 876',
  phoneE164: '+595983262876',
  /** wa.me number (digits only). */
  whatsappNumber: '595983262876',
  /** Full address as shown on the page. */
  address: 'Mariscal Estigarribia 1840 y Bernardino Caballero, Encarnación, Paraguay',
  /** Short version for the hero proof line. */
  addressShort: 'Mcal. Estigarribia 1840, Encarnación',
  /** Schema.org PostalAddress parts. */
  streetAddress: 'Mariscal Estigarribia 1840 y Bernardino Caballero',
  city: 'Encarnación',
  region: 'Itapúa',
  country: 'PY',
  /** Text query for the Google Maps embed / "Cómo llegar" link. */
  mapsQuery: 'Mariscal Estigarribia 1840 y Bernardino Caballero, Encarnación, Paraguay',
  /** TODO: coordinates (JSON-LD `geo`). */
  geo: null as { lat: number; lng: number } | null,
  social: {
    /** The store has no Facebook page. */
    facebook: null as string | null,
    instagram: 'https://www.instagram.com/coyot_films_polarizado_y_plote/' as string | null,
  },
  /** Opening hours as shown on the page. TODO: confirm days (the shop sign shows
   *  Mon–Fri 08:00–11:30 / 13:00–18:00 and Sat 08:00–13:00). */
  hours: '8:00 a 18:00' as string | null,
  /** TODO (needs the days): Schema.org openingHours, e.g. ["Mo-Fr 08:00-18:00"]. */
  openingHours: [] as string[],
  /** "+X años en el mercado". */
  yearsInBusiness: 5 as number | null,
  warranty: '3 meses de garantía por defectos de fabricación' as string | null,

  seo: {
    /** Home <title>, 50–60 chars, brand included. */
    defaultTitle: 'Coyot Films | Polarizado y Envelopamiento en Encarnación',
    /** Home meta description, 140–160 chars. */
    defaultDescription:
      'Polarizado de vidrios y envelopamiento automotivo en Encarnación: privacidad, menos calor y protección UV para tu auto. Pedí tu presupuesto por WhatsApp.',
    /** Most specific Schema.org LocalBusiness subtype. */
    businessType: 'AutoRepair',
    /** BCP 47 for <html lang> / inLanguage, and the Open Graph locale. */
    lang: 'es-PY',
    locale: 'es_PY',
    /** 1200×630 in public/. TODO: replace the temporary one with photo + negative logo. */
    ogImage: {
      url: '/og-image.jpg',
      width: 1200,
      height: 630,
      alt: 'Coyot Films: polarizado y envelopamiento automotivo en Encarnación',
    },
  },
};

/** Contact facts the page renders: site.ts values, overridable from TuPanel (getContact). */
export type Contact = {
  phoneDisplay: string;
  phoneE164: string;
  whatsappNumber: string;
  whatsappMessage: string;
  address: string;
  addressShort: string;
  mapsQuery: string;
  /** "Cómo llegar" link. */
  directionsUrl: string;
  geo: { lat: number; lng: number } | null;
  hours: string | null;
  openingHours: string[];
  social: { facebook: string | null; instagram: string | null };
  yearsInBusiness: number | null;
  warranty: string | null;
};

export function directionsUrl(query: string) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`;
}

export const staticContact: Contact = {
  phoneDisplay: site.phoneDisplay,
  phoneE164: site.phoneE164,
  whatsappNumber: site.whatsappNumber,
  whatsappMessage: 'Hola Coyot Films, quiero pedir un presupuesto. Mi auto es: ',
  address: site.address,
  addressShort: site.addressShort,
  mapsQuery: site.mapsQuery,
  directionsUrl: directionsUrl(site.mapsQuery),
  geo: site.geo,
  hours: site.hours,
  openingHours: site.openingHours,
  social: site.social,
  yearsInBusiness: site.yearsInBusiness,
  warranty: site.warranty,
};

/** Landing anchors (single page). */
export const menuItems = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Trabajos', href: '#trabajos' },
  { label: 'Cómo funciona', href: '#como-funciona' },
  { label: 'Ubicación', href: '#ubicacion' },
] as const;
