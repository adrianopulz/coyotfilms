import { Plus } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Todo } from '@/components/ui/Todo';
import type { Faq as FaqItem, Section } from '@/data/content';
import { ui } from '@/data/ui';

/**
 * Accordion on native <details>/<summary>: keyboard and screen readers work
 * without JS, and the answers stay in the HTML (SEO).
 */
export function Faq({ heading, intro, items }: Section<FaqItem>) {
  if (!items.length) return null;
  return (
    <section id="preguntas" aria-labelledby="preguntas-title" className="bg-coyot-black py-20 md:py-28">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <SectionHeading id="preguntas-title" eyebrow={ui.faqEyebrow} heading={heading} intro={intro} />
        <div className="divide-y divide-line border-y border-line">
          {items.map((f) => (
            <details key={f.question} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {f.question}
                <Plus
                  className="size-5 shrink-0 text-coyot-red transition-transform duration-200 group-open:rotate-45"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </summary>
              <div className="pb-6 text-coyot-gray">
                <p>{f.answer}</p>
                {f.draft && (
                  <p className="mt-3 text-sm">
                    <Todo>Borrador: validar con el cliente</Todo>
                  </p>
                )}
              </div>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
