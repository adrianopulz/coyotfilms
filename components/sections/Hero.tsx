import { MapPin } from 'lucide-react';
import { ButtonLink, WhatsAppButton } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Icon, WhatsAppIcon } from '@/components/ui/icons';
import { Todo } from '@/components/ui/Todo';
import type { HeroContent } from '@/data/content';
import { HeroSlides } from './HeroSlides';

export type HeroProps = HeroContent & {
  whatsappHref: string;
  yearsInBusiness: number | null;
  warranty: string | null;
  addressShort: string;
};

/** Holds the page's only <h1>. Dark (graphite, so the cut shows against the black section below), ~90vh on desktop, diagonal bottom edge (cut 1 of 3). */
export function Hero({
  eyebrow,
  title,
  subtitle,
  primaryLabel,
  secondaryLabel,
  images,
  whatsappHref,
  yearsInBusiness,
  warranty,
  addressShort,
}: HeroProps) {
  return (
    <section
      aria-labelledby="hero-title"
      className="cut-bottom relative isolate flex min-h-[min(88svh,48rem)] items-center overflow-hidden bg-coyot-graphite pb-24 pt-[calc(var(--header-h)+3rem)] [--cut:3rem] md:min-h-[min(90vh,58rem)] md:[--cut:6rem]"
    >
      {images.length > 0 && (
        <div className="absolute inset-0 -z-20">
          <HeroSlides images={images} sizes="100vw" />
          {/* Black overlay (65%, heavier on the text side) keeps the text AA even over a yellow car. */}
          <div className="absolute inset-0 bg-coyot-black/65" />
          <div className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-coyot-black/60 to-transparent md:w-2/3" />
        </div>
      )}

      {/* Graphic: octagon outline (echo of the symbol) + one red vinyl stripe.
          TODO: swap the octagon for the real symbol (public/brand/) at low opacity. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <svg
          viewBox="0 0 100 100"
          className="absolute -right-24 top-1/2 size-[34rem] -translate-y-1/2 text-coyot-white/[0.06] md:right-[6%] md:size-[40rem]"
        >
          <polygon
            points="28,2 72,2 98,28 98,72 72,98 28,98 2,72 2,28"
            fill="none"
            stroke="currentColor"
            strokeWidth="5"
            vectorEffect="non-scaling-stroke"
            style={{ strokeWidth: '2.5rem' }}
          />
        </svg>
        <div className="absolute -right-10 bottom-12 h-3 w-[55%] -skew-x-[15deg] bg-coyot-red md:bottom-36" />
      </div>

      <Container>
        <div className="max-w-3xl">
          <p className="eyebrow text-coyot-white">
            <span aria-hidden="true" className="h-0.5 w-10 bg-coyot-red" />
            {eyebrow}
          </p>
          <h1
            id="hero-title"
            className="mt-6 font-display text-[2.6rem] font-bold uppercase leading-[1.02] tracking-tight text-coyot-white sm:text-6xl lg:text-7xl"
          >
            {title}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-coyot-white/85 sm:text-xl">{subtitle}</p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <WhatsAppButton href={whatsappHref} location="hero" label={primaryLabel}>
              <WhatsAppIcon className="size-5" />
              {primaryLabel}
            </WhatsAppButton>
            <ButtonLink href="#trabajos" variant="outline">
              {secondaryLabel}
            </ButtonLink>
          </div>

          <ul className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-coyot-white/85">
            <li>{yearsInBusiness ? `+${yearsInBusiness} años en el mercado` : <Todo>+X años en el mercado</Todo>}</li>
            <li className="flex items-center gap-2">
              <Icon name="badge-check" className="size-4 text-coyot-red" />
              {warranty ?? <Todo>Garantía: plazo a confirmar</Todo>}
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="size-4 text-coyot-red" strokeWidth={1.75} aria-hidden="true" />
              {addressShort}
            </li>
          </ul>
        </div>
      </Container>
    </section>
  );
}
