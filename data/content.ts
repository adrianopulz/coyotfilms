// Static section content: the contract for what each TuPanel paragraph
// provides, and the fallback while TuPanel is offline or a section is not
// there yet. Components only know these types.
import type { HeroProps } from '@/components/sections/Hero';

export const hero: HeroProps = {
  title: 'TODO título principal de la home',
  subtitle: 'TODO subtítulo',
  cta: { label: 'Contactanos', href: '/contacto' },
  images: [],
};
