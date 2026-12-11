'use client';

import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { buttonClass } from '@/components/ui/Button';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { Container } from '@/components/ui/Container';
import { WhatsAppIcon } from '@/components/ui/icons';
import { WhatsAppLink } from '@/components/whatsapp/WhatsAppLink';
import { menuItems } from '@/data/site';
import { ui } from '@/data/ui';

/**
 * Fixed header: black, slightly translucent once the page scrolls. Mobile
 * keeps logo + WhatsApp visible and moves the anchors into a menu.
 */
export function Header({ whatsappHref }: { whatsappHref: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        solid ? 'bg-coyot-black/90 backdrop-blur-md' : 'bg-coyot-black'
      }`}
    >
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-coyot-white focus:px-4 focus:py-2 focus:text-coyot-black"
      >
        {ui.skipToContent}
      </a>
      <Container className="flex h-[var(--header-h)] items-center justify-between gap-4">
        <Link href="/" aria-label={ui.homeLink} className="text-coyot-white">
          <BrandLogo />
        </Link>

        <nav aria-label={ui.mainNav} className="hidden lg:block">
          <ul className="flex items-center gap-8 font-display text-sm font-medium uppercase tracking-[0.15em]">
            {menuItems.map((m) => (
              <li key={m.href}>
                <a href={m.href} className="py-2 text-coyot-white/85 transition-colors hover:text-coyot-white">
                  {m.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <WhatsAppLink
            href={whatsappHref}
            location="header"
            label={ui.whatsappHeader}
            className={buttonClass('primary', 'min-h-11 [&>span]:px-4 sm:[&>span]:px-5')}
          >
            <span className="chamfer-sm flex flex-1 items-center justify-center gap-2 py-2.5">
              <WhatsAppIcon className="size-5" />
              <span className="hidden sm:inline">{ui.whatsappHeader}</span>
              <span className="sm:hidden">{ui.whatsappHeaderShort}</span>
            </span>
          </WhatsAppLink>
          <button
            ref={toggle}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? ui.closeMenu : ui.openMenu}
            className="grid size-11 place-items-center text-coyot-white lg:hidden"
          >
            {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
          </button>
        </div>
      </Container>

      <nav id="mobile-menu" aria-label={ui.mainNav} hidden={!open} className="border-t border-line bg-coyot-black lg:hidden">
        <Container>
          <ul className="py-4 font-display text-lg font-semibold uppercase tracking-[0.12em]">
            {menuItems.map((m) => (
              <li key={m.href}>
                <a href={m.href} onClick={() => setOpen(false)} className="block py-3 text-coyot-white">
                  {m.label}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>
    </header>
  );
}
