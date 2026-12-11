// Single line icon set (Lucide, 1.75px stroke). TuPanel refers to icons by
// these keys (DRUPAL.md), so the list is fixed. Brand marks (WhatsApp,
// Instagram, Facebook) are not in Lucide and live here as plain SVG.
import {
  BadgeCheck,
  CalendarCheck,
  Camera,
  Car,
  Clock,
  Droplets,
  EyeOff,
  KeyRound,
  Layers,
  MessageCircle,
  Palette,
  Shield,
  ShieldCheck,
  Sparkles,
  Sun,
  SunDim,
  Thermometer,
  type LucideIcon,
} from 'lucide-react';
import type { SVGProps } from 'react';

const ICONS = {
  'badge-check': BadgeCheck,
  calendar: CalendarCheck,
  camera: Camera,
  car: Car,
  clock: Clock,
  droplets: Droplets,
  'eye-off': EyeOff,
  key: KeyRound,
  layers: Layers,
  message: MessageCircle,
  palette: Palette,
  shield: Shield,
  'shield-check': ShieldCheck,
  sparkles: Sparkles,
  sun: Sun,
  'sun-dim': SunDim,
  thermometer: Thermometer,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof ICONS;
export const ICON_NAMES = Object.keys(ICONS) as IconName[];

export function Icon({ name, className = 'size-6' }: { name: IconName; className?: string }) {
  const Cmp = ICONS[name];
  return <Cmp className={className} strokeWidth={1.75} aria-hidden="true" />;
}

type BrandIconProps = SVGProps<SVGSVGElement>;

export function WhatsAppIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.91-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35M12.04 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.56.93.95-3.47-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.43-9.43 2.52 0 4.89.98 6.67 2.77a9.37 9.37 0 0 1 2.76 6.67c0 5.2-4.23 9.43-9.43 9.43m8.03-17.46A11.27 11.27 0 0 0 12.04.75C5.78.75.69 5.84.69 12.1c0 2 .52 3.95 1.52 5.67L.6 23.25l5.61-1.47a11.33 11.33 0 0 0 5.42 1.38h.01c6.25 0 11.35-5.09 11.35-11.35 0-3.03-1.18-5.88-3.32-8.02" />
    </svg>
  );
}

export function InstagramIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} aria-hidden="true" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} aria-hidden="true" {...props}>
      <path d="M15 3h-2.5A4.5 4.5 0 0 0 8 7.5V10H5.5v3.5H8V21h3.5v-7.5H14l.75-3.5H11.5V7.75c0-.7.55-1.25 1.25-1.25H15z" />
    </svg>
  );
}
