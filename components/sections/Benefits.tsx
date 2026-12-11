import { Container } from '@/components/ui/Container';
import { Icon } from '@/components/ui/icons';
import { Todo } from '@/components/ui/Todo';
import type { Benefit, Section } from '@/data/content';
import { ui } from '@/data/ui';

/** Compact band, 4 items. The heading is visually hidden (the icons say it). */
export function Benefits({ items, warranty }: Section<Benefit> & { warranty: string | null }) {
  if (!items.length) return null;
  return (
    <section aria-labelledby="beneficios-title" className="border-y border-line bg-coyot-graphite py-12 md:py-14">
      <h2 id="beneficios-title" className="sr-only">
        {ui.benefitsHeading}
      </h2>
      <Container>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {items.map((b) => (
            <li key={b.title} className="reveal flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <span className="chamfer-oct grid size-12 shrink-0 place-items-center bg-coyot-black text-coyot-red">
                <Icon name={b.icon} className="size-6" />
              </span>
              <span>
                <span className="block font-display text-lg font-semibold uppercase tracking-wide">{b.title}</span>
                {b.icon === 'badge-check' && warranty ? (
                  <span className="mt-1 block text-sm text-coyot-gray">{warranty}</span>
                ) : (
                  b.todo && (
                    <span className="mt-1 block text-sm text-coyot-gray">
                      <Todo>{b.todo}</Todo>
                    </span>
                  )
                )}
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
