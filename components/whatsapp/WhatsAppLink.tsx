'use client';

import type { MouseEvent, ReactNode } from 'react';
import { ui } from '@/data/ui';
import { withUtmRef, type WaLocation } from '@/lib/whatsapp';

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

type Props = {
  /** Built on the server with waLink(). */
  href: string;
  location: WaLocation;
  service?: string;
  className?: string;
  /** Accessible name when the visible text is not enough (icon-only buttons). */
  label?: string;
  onClick?: () => void;
  children: ReactNode;
};

/**
 * Every WhatsApp CTA. The href is complete in the server HTML; on click it
 * pushes `whatsapp_click` to the dataLayer (GTM/GA/Meta: TODO ids, not
 * installed) and appends "(ref: <utm_source>)" when the visit has one.
 */
export function WhatsAppLink({ href, location, service, className, label, onClick, children }: Props) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    event.currentTarget.href = withUtmRef(href, window.location.search);
    window.dataLayer?.push({ event: 'whatsapp_click', location, service: service ?? 'general' });
    onClick?.();
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      onClick={handleClick}
      className={className}
      aria-label={label ? `${label} ${ui.newTab}` : undefined}
    >
      {children}
    </a>
  );
}
