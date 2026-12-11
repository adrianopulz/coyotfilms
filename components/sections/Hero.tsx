import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { HeroSlides, type HeroImage } from './HeroSlides';

// Neutral starting point: holds the page's only <h1>. Redesign freely, keep
// the props (they are the contract with the TuPanel `hero` paragraph).
export type HeroProps = {
  title: string;
  subtitle: string;
  cta: { label: string; href: string };
  /** One or more photos; several rotate every ~5.5s. */
  images: HeroImage[];
};

export function Hero({ title, subtitle, cta, images }: HeroProps) {
  return (
    <section className="py-12 md:py-20">
      <Container className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">{title}</h1>
          <p className="mt-6 max-w-md text-xl opacity-80">{subtitle}</p>
          <Link
            href={cta.href}
            className="mt-8 inline-flex rounded-md bg-brand-strong px-6 py-3 font-medium text-white transition hover:bg-brand-stronger"
          >
            {cta.label}
          </Link>
        </div>
        {images.length > 0 && (
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
            <HeroSlides images={images} />
          </div>
        )}
      </Container>
    </section>
  );
}
