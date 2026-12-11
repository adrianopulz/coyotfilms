import { Clock, MapPin, Navigation, Phone } from 'lucide-react';
import { buttonClass, WhatsAppButton } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { WhatsAppIcon } from '@/components/ui/icons';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Todo } from '@/components/ui/Todo';
import type { Contact } from '@/data/site';
import { ui } from '@/data/ui';

const iconClass = 'mt-1 size-5 shrink-0 text-coyot-red';

/** Address, hours, lazy Google Maps embed (no API key), directions + WhatsApp. */
export function Location({ contact, whatsappHref }: { contact: Contact; whatsappHref: string }) {
  const mapSrc = contact.geo
    ? `https://www.google.com/maps?q=${contact.geo.lat},${contact.geo.lng}&z=16&output=embed`
    : `https://www.google.com/maps?q=${encodeURIComponent(contact.mapsQuery)}&z=16&output=embed`;
  return (
    <section id="ubicacion" aria-labelledby="ubicacion-title" className="bg-coyot-graphite py-20 md:py-28">
      <Container className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionHeading id="ubicacion-title" eyebrow={ui.locationEyebrow} heading={ui.locationHeading} />
          <dl className="mt-10 space-y-6">
            <div className="flex gap-4">
              <MapPin className={iconClass} strokeWidth={1.75} aria-hidden="true" />
              <div>
                <dt className="eyebrow text-coyot-gray">{ui.address}</dt>
                <dd className="mt-1">{contact.address}</dd>
              </div>
            </div>
            <div className="flex gap-4">
              <Clock className={iconClass} strokeWidth={1.75} aria-hidden="true" />
              <div>
                <dt className="eyebrow text-coyot-gray">{ui.hours}</dt>
                <dd className="mt-1 whitespace-pre-line">{contact.hours ?? <Todo>Horario de atención</Todo>}</dd>
              </div>
            </div>
            <div className="flex gap-4">
              <Phone className={iconClass} strokeWidth={1.75} aria-hidden="true" />
              <div>
                <dt className="eyebrow text-coyot-gray">{ui.phone}</dt>
                <dd className="mt-1">
                  <a href={`tel:${contact.phoneE164}`} className="underline-offset-4 hover:underline">
                    {contact.phoneDisplay}
                  </a>
                </dd>
              </div>
            </div>
          </dl>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a href={contact.directionsUrl} target="_blank" rel="noopener" className={buttonClass('outline')}>
              <span className="chamfer-sm flex flex-1 items-center justify-center gap-2.5 bg-coyot-black px-6 py-3 transition-colors duration-200 group-hover/btn:bg-coyot-white">
                <Navigation className="size-5" strokeWidth={1.75} aria-hidden="true" />
                {ui.directions}
              </span>
            </a>
            <WhatsAppButton href={whatsappHref} location="location" label={ui.whatsappFloating}>
              <WhatsAppIcon className="size-5" />
              {ui.whatsappFloating}
            </WhatsAppButton>
          </div>
        </div>
        <div className="chamfer relative aspect-[4/3] w-full overflow-hidden bg-coyot-black">
          {/* TODO: with coordinates (site.geo / TuPanel) the pin is exact. */}
          <iframe
            src={mapSrc}
            title={ui.mapTitle}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 size-full border-0 grayscale-[0.6]"
          />
        </div>
      </Container>
    </section>
  );
}
