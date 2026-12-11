import type { CSSProperties } from 'react';
import { WhatsAppButton } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { WhatsAppIcon } from '@/components/ui/icons';
import { SectionHeading } from '@/components/ui/SectionHeading';
import type { Section, Step } from '@/data/content';
import { ui } from '@/data/ui';

/**
 * Light section. Steps climb on desktop, joined by one diagonal line (cut 2
 * of 3). Numbers in the red octagon are large white text: 4.58:1.
 */
export function HowItWorks({ heading, intro, items, whatsappHref }: Section<Step> & { whatsappHref: string }) {
  if (!items.length) return null;
  return (
    <section
      id="como-funciona"
      aria-labelledby="como-funciona-title"
      className="relative overflow-hidden bg-coyot-white py-20 text-coyot-black md:py-28"
    >
      <Container>
        <SectionHeading id="como-funciona-title" eyebrow={ui.stepsEyebrow} heading={heading} intro={intro} tone="light" />
        <div className="relative mt-14">
          <div
            aria-hidden="true"
            className="absolute left-[6%] right-[6%] top-[60%] hidden h-0.5 origin-left -rotate-[4deg] bg-coyot-red lg:block"
          />
          <ol className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((s, i) => (
              <li
                key={s.title}
                className="lg:[transform:translateY(calc(var(--i)*-1.5rem))]"
                style={{ '--i': i } as CSSProperties}
              >
                <div className="reveal chamfer h-full bg-white p-7">
                <span
                  aria-hidden="true"
                  className="chamfer-oct grid size-12 place-items-center bg-coyot-red font-display text-xl font-bold text-white"
                >
                  {i + 1}
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold uppercase leading-snug tracking-wide">
                  <span className="sr-only">Paso {i + 1}: </span>
                  {s.title}
                </h3>
                {s.text && <p className="mt-2 text-coyot-gray-dark">{s.text}</p>}
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-12">
          <WhatsAppButton href={whatsappHref} location="steps" label={ui.stepsCta}>
            <WhatsAppIcon className="size-5" />
            {ui.stepsCta}
          </WhatsAppButton>
        </div>
      </Container>
    </section>
  );
}
