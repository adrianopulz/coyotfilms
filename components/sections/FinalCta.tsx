import { WhatsAppButton } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { WhatsAppIcon } from '@/components/ui/icons';

/** The page's only large red block, with diagonal edges (cut 3 of 3). White text on red: 4.58:1. */
export function FinalCta({ heading, label, whatsappHref }: { heading: string; label: string; whatsappHref: string }) {
  return (
    <section aria-labelledby="cta-title" className="bg-coyot-graphite">
      <div className="cut-both bg-coyot-red py-24 text-white [--cut:2.5rem] md:py-28 md:[--cut:4.5rem]">
        <Container className="flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
          <h2 id="cta-title" className="max-w-2xl font-display text-3xl font-bold uppercase leading-tight sm:text-5xl">
            {heading}
          </h2>
          <WhatsAppButton href={whatsappHref} location="final_cta" variant="light" label={label} className="shrink-0">
            <WhatsAppIcon className="size-5" />
            {label}
          </WhatsAppButton>
        </Container>
      </div>
    </section>
  );
}
