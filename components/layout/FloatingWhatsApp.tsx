import { WhatsAppIcon } from '@/components/ui/icons';
import { WhatsAppLink } from '@/components/whatsapp/WhatsAppLink';
import { ui } from '@/data/ui';

/**
 * Fixed bottom-right on every screen. Red chamfered button, white icon.
 * The footer has bottom padding so it never covers the last line. If a cookie
 * banner is added later, lift this button above it (bottom offset).
 */
export function FloatingWhatsApp({ href }: { href: string }) {
  return (
    <WhatsAppLink
      href={href}
      location="floating"
      label={ui.whatsappFloating}
      className="chamfer-sm fixed bottom-4 right-4 z-30 grid size-14 place-items-center bg-coyot-red text-white shadow-lg shadow-black/40 transition-colors hover:bg-coyot-red-strong focus-visible:outline-white sm:bottom-6 sm:right-6"
    >
      <WhatsAppIcon className="size-7" />
    </WhatsAppLink>
  );
}
