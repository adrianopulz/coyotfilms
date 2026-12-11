import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Todo } from '@/components/ui/Todo';
import type { Section, Work } from '@/data/content';
import { ui } from '@/data/ui';
import { Gallery } from './Gallery';

/** Brief: at least 6 photos. Missing ones show as visible TODO tiles. */
const MIN_TILES = 6;

/** Gallery of real jobs. */
export function Works({ heading, intro, items }: Section<Work>) {
  return (
    <section id="trabajos" aria-labelledby="trabajos-title" className="bg-coyot-black py-20 md:py-28">
      <Container>
        <SectionHeading id="trabajos-title" eyebrow={ui.worksEyebrow} heading={heading} intro={intro} />
        <Gallery
          items={items}
          placeholders={Array.from({ length: Math.max(0, MIN_TILES - items.length) }, (_, i) => (
            <li
              key={`todo-${i}`}
              className="chamfer grid aspect-[4/5] place-items-center bg-coyot-graphite p-4 text-center text-sm text-coyot-gray"
            >
              <Todo>Foto real de trabajo (modelo + servicio)</Todo>
            </li>
          ))}
        />
      </Container>
    </section>
  );
}
