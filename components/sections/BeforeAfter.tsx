'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { Img } from '@/data/content';
import { ui } from '@/data/ui';

/** Before/after slider. A native range input drives it, so keyboard and screen readers work. */
export function BeforeAfter({ before, after }: { before: Img; after: Img }) {
  const [pos, setPos] = useState(50);
  return (
    <div className="chamfer relative aspect-[4/5] w-full overflow-hidden bg-coyot-graphite">
      <Image src={after.src} alt={after.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={before.src} alt={before.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
      </div>
      <div aria-hidden="true" className="absolute inset-y-0 w-0.5 bg-coyot-white" style={{ left: `${pos}%` }} />
      <span className="eyebrow absolute left-3 top-3 bg-coyot-black/80 px-2 py-1 text-xs">{ui.before}</span>
      <span className="eyebrow absolute right-3 top-3 bg-coyot-black/80 px-2 py-1 text-xs">{ui.after}</span>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={ui.beforeAfter}
        className="absolute inset-0 size-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
