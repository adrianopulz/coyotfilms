'use client';

import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import Image from 'next/image';
import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import type { Work } from '@/data/content';
import { ui } from '@/data/ui';
import { BeforeAfter } from './BeforeAfter';

/**
 * Grid + lightbox on a native modal <dialog>: focus trap, Esc to close and
 * focus return come from the browser. Arrow keys move between photos.
 * Before/after pairs stay inline as a slider (no lightbox).
 */
export function Gallery({ items, placeholders }: { items: Work[]; placeholders?: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const photos = items.filter((w) => !w.before);
  const current = photos[index];

  function open(i: number) {
    setIndex(i);
    dialog.current?.showModal();
  }

  function step(delta: number) {
    setIndex((i) => (i + delta + photos.length) % photos.length);
  }

  function onKeyDown(e: KeyboardEvent<HTMLDialogElement>) {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  }

  return (
    <>
      <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
        {items.map((w) => {
          const caption = [w.title, w.service].filter(Boolean).join(' · ');
          if (w.before) {
            return (
              <li key={w.image.src} className="reveal col-span-2 md:col-span-1">
                <figure>
                  <BeforeAfter before={w.before} after={w.image} />
                  <figcaption className="mt-3 text-sm text-coyot-gray">{caption}</figcaption>
                </figure>
              </li>
            );
          }
          const i = photos.indexOf(w);
          return (
            <li key={w.image.src} className="reveal">
              <figure>
                <button
                  type="button"
                  onClick={() => open(i)}
                  aria-label={ui.worksOpen(caption || w.image.alt)}
                  className="chamfer group relative block aspect-[4/5] w-full overflow-hidden bg-coyot-graphite"
                >
                  <Image
                    src={w.image.src}
                    alt={w.image.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 50vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </button>
                {caption && <figcaption className="mt-3 text-sm text-coyot-gray">{caption}</figcaption>}
              </figure>
            </li>
          );
        })}
        {placeholders}
      </ul>

      <dialog
        ref={dialog}
        aria-label={ui.lightboxLabel}
        onKeyDown={onKeyDown}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="m-auto max-h-none max-w-none bg-transparent p-0 text-coyot-white backdrop:bg-coyot-black/90"
      >
        {current && (
          <figure className="flex w-[min(92vw,1100px)] flex-col">
            <div className="relative h-[78vh] w-full">
              <Image src={current.image.src} alt={current.image.alt} fill sizes="92vw" className="object-contain" />
            </div>
            <figcaption className="mt-3 flex items-center justify-between gap-4 text-sm">
              <span>{[current.title, current.service].filter(Boolean).join(' · ')}</span>
              <span className="text-coyot-gray">
                {index + 1} / {photos.length}
              </span>
            </figcaption>
          </figure>
        )}
        <div className="mt-4 flex justify-center gap-3">
          {photos.length > 1 && (
            <button type="button" onClick={() => step(-1)} className="chamfer-sm bg-coyot-graphite p-3" aria-label={ui.lightboxPrev}>
              <ChevronLeft className="size-6" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="chamfer-sm bg-coyot-graphite p-3"
            aria-label={ui.lightboxClose}
            autoFocus
          >
            <X className="size-6" aria-hidden="true" />
          </button>
          {photos.length > 1 && (
            <button type="button" onClick={() => step(1)} className="chamfer-sm bg-coyot-graphite p-3" aria-label={ui.lightboxNext}>
              <ChevronRight className="size-6" aria-hidden="true" />
            </button>
          )}
        </div>
      </dialog>
    </>
  );
}
