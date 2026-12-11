import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Todo } from '@/components/ui/Todo';
import type { Section, Work } from '@/data/content';
import { ui } from '@/data/ui';
import { Gallery } from './Gallery';

const PLACEHOLDERS = 6;

/** Gallery of real jobs. Without photos yet, visible TODO tiles keep the layout. */
export function Works({ heading, intro, items }: Section<Work>) {
  return (
    <section id="trabajos" aria-labelledby="trabajos-title" className="bg-coyot-black py-20 md:py-28">
      <Container>
        <SectionHeading id="trabajos-title" eyebrow={ui.worksEyebrow} heading={heading} intro={intro} />
        {items.length > 0 ? (
          <Gallery items={items} />
        ) : (
          <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
            {Array.from({ length: PLACEHOLDERS }, (_, i) => (
              <li
                key={i}
                className="chamfer grid aspect-[4/3] place-items-center bg-coyot-graphite p-4 text-center text-sm text-coyot-gray"
              >
                <Todo>Foto real de trabajo (modelo + servicio)</Todo>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </section>
  );
}
