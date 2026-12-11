import { cacheLife } from 'next/cache';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { Container } from '@/components/ui/Container';
import { FacebookIcon, InstagramIcon } from '@/components/ui/icons';
import { Todo } from '@/components/ui/Todo';
import { site, type Contact } from '@/data/site';
import { ui } from '@/data/ui';
import { PulzLabCredit } from './PulzLabCredit';

/** `new Date()` outside 'use cache' would make the route dynamic. */
async function Year() {
  'use cache';
  cacheLife('days');
  return <>{new Date().getFullYear()}</>;
}

export function Footer({ contact }: { contact: Contact }) {
  const social = [
    contact.social.instagram && { href: contact.social.instagram, label: 'Instagram', Icon: InstagramIcon },
    contact.social.facebook && { href: contact.social.facebook, label: 'Facebook', Icon: FacebookIcon },
  ].filter((s): s is { href: string; label: string; Icon: typeof InstagramIcon } => Boolean(s));

  return (
    // pb leaves room for the floating WhatsApp button on mobile.
    <footer className="bg-coyot-black pb-24 pt-16 text-sm text-coyot-gray sm:pb-10">
      <Container>
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <div className="text-coyot-white">
            <BrandLogo variant="vertical" />
            <p className="mt-4 max-w-xs text-coyot-gray">{site.tagline} en Encarnación.</p>
          </div>
          <address className="space-y-2 not-italic">
            <p>{contact.address}</p>
            <p>
              <a href={`tel:${contact.phoneE164}`} className="text-coyot-white underline-offset-4 hover:underline">
                {contact.phoneDisplay}
              </a>
            </p>
          </address>
          <div>
            <p className="eyebrow text-coyot-gray">{ui.footerSocial}</p>
            {social.length ? (
              <ul className="mt-3 flex gap-3">
                {social.map(({ href, label, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener"
                      aria-label={label}
                      className="chamfer-sm grid size-11 place-items-center bg-coyot-graphite text-coyot-white transition-colors hover:bg-coyot-red"
                    >
                      <Icon className="size-5" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3">
                <Todo>Instagram / Facebook</Todo>
              </p>
            )}
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <Year /> {site.name}. {ui.rights}
          </p>
          <PulzLabCredit />
        </div>
      </Container>
    </footer>
  );
}
