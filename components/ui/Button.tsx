import Link from 'next/link';
import type { ReactNode } from 'react';
import { WhatsAppLink } from '@/components/whatsapp/WhatsAppLink';
import type { WaLocation } from '@/lib/whatsapp';

type Variant = 'primary' | 'outline' | 'light';

// Chamfered buttons (brand signature). White text on the red keeps AA (4.58:1);
// #F2F2F2 would not. `light` is the white button on the red band.
const base =
  'chamfer-sm group/btn inline-flex min-h-12 items-stretch font-display text-sm font-semibold uppercase tracking-[0.12em] transition-colors duration-200';
const inner = 'chamfer-sm flex flex-1 items-center justify-center gap-2.5 px-6 py-3 transition-colors duration-200';
const variants: Record<Variant, { outer: string; inner: string }> = {
  primary: { outer: 'bg-coyot-red text-white hover:bg-coyot-red-strong focus-visible:outline-white', inner: '' },
  // Outline = white chamfered frame + chamfered fill 2px inside, so the border
  // also follows the cut corners (a CSS border would be clipped there).
  outline: {
    outer: 'bg-coyot-white p-[2px] text-coyot-white hover:text-coyot-black',
    inner: 'bg-coyot-black group-hover/btn:bg-coyot-white',
  },
  light: { outer: 'bg-white text-coyot-black hover:bg-coyot-black hover:text-white focus-visible:outline-coyot-black', inner: '' },
};

export function buttonClass(variant: Variant = 'primary', extra = '') {
  return `${base} ${variants[variant].outer} ${extra}`;
}

function Inner({ variant = 'primary', children }: { variant?: Variant; children: ReactNode }) {
  return <span className={`${inner} ${variants[variant].inner}`}>{children}</span>;
}

export function ButtonLink({
  href,
  variant,
  className,
  children,
}: {
  href: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={buttonClass(variant, className)}>
      <Inner variant={variant}>{children}</Inner>
    </Link>
  );
}

export function WhatsAppButton({
  href,
  location,
  service,
  variant,
  className,
  label,
  children,
}: {
  href: string;
  location: WaLocation;
  service?: string;
  variant?: Variant;
  className?: string;
  label?: string;
  children: ReactNode;
}) {
  return (
    <WhatsAppLink href={href} location={location} service={service} label={label} className={buttonClass(variant, className)}>
      <Inner variant={variant}>{children}</Inner>
    </WhatsAppLink>
  );
}
