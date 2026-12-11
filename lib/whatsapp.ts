// WhatsApp link helper: every CTA on the site goes through waLink(). Safe to
// import from client components (no server-only deps).

export const WA_FALLBACK_NUMBER = '595983262876';

export const WA_MESSAGES = {
  general: 'Hola Coyot Films, quiero pedir un presupuesto. Mi auto es: ',
  /** Used when a service has no message of its own in TuPanel. */
  service: (service: string) => `Hola, quiero presupuesto de ${service.toLowerCase()}. Mi auto es: `,
} as const;

/** Where a click happened, for the `whatsapp_click` dataLayer event. */
export type WaLocation =
  | 'header'
  | 'mobile_menu'
  | 'hero'
  | 'services'
  | 'steps'
  | 'location'
  | 'final_cta'
  | 'footer'
  | 'floating';

/** https://wa.me/<number>?text=<message>. `number` falls back to the store's number. */
export function waLink(message: string = WA_MESSAGES.general, number?: string | null) {
  const digits = (number ?? '').replace(/\D/g, '') || WA_FALLBACK_NUMBER;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/** Appends " (ref: <utm_source>)" to the link's text when the visit has one. */
export function withUtmRef(href: string, search: string) {
  const source = new URLSearchParams(search).get('utm_source');
  if (!source) return href;
  const url = new URL(href);
  const text = url.searchParams.get('text') ?? '';
  url.searchParams.set('text', `${text} (ref: ${source})`);
  return url.toString();
}
