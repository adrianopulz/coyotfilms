import { Check } from 'lucide-react';
import { WhatsAppButton } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Icon, WhatsAppIcon } from '@/components/ui/icons';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Todo } from '@/components/ui/Todo';
import type { Section, Service } from '@/data/content';
import { ui } from '@/data/ui';
import { waLink } from '@/lib/whatsapp';

export function Services({ heading, intro, items, whatsappNumber }: Section<Service> & { whatsappNumber: string }) {
  if (!items.length) return null;
  return (
    <section id="servicios" aria-labelledby="servicios-title" className="bg-coyot-black py-20 md:py-28">
      <Container>
        <SectionHeading id="servicios-title" eyebrow={ui.servicesEyebrow} heading={heading} intro={intro} />
        <ul className={`mt-12 grid gap-6 md:grid-cols-2 ${items.length > 2 ? 'lg:grid-cols-3' : 'max-w-5xl'}`}>
          {items.map((s) => (
            <li key={s.id} className="reveal chamfer flex flex-col bg-coyot-graphite p-7 sm:p-9">
              <span className="chamfer-oct grid size-14 place-items-center bg-coyot-black text-coyot-red">
                <Icon name={s.icon} className="size-7" />
              </span>
              <h3 className="mt-6 font-display text-2xl font-bold uppercase tracking-wide">{s.title}</h3>
              {s.summary && <p className="mt-3 text-coyot-gray">{s.summary}</p>}
              {s.benefits.length > 0 && (
                <ul className="mt-6 space-y-3">
                  {s.benefits.map((b) => (
                    <li key={b} className="flex gap-3">
                      <Check className="mt-1 size-4 shrink-0 text-coyot-red" strokeWidth={2} aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
              {s.todo && (
                <p className="mt-5 text-sm text-coyot-gray">
                  <Todo>{s.todo}</Todo>
                </p>
              )}
              <div className="mt-auto pt-8">
                <WhatsAppButton
                  href={waLink(s.whatsappMessage, whatsappNumber)}
                  location="services"
                  service={s.id}
                  label={ui.consultAbout(s.title)}
                  className="w-full sm:w-auto"
                >
                  <WhatsAppIcon className="size-5" />
                  {ui.consult}
                </WhatsAppButton>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
