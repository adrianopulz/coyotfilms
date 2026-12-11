import type { Metadata } from 'next';
import { Benefits } from '@/components/sections/Benefits';
import { Faq } from '@/components/sections/Faq';
import { FinalCta } from '@/components/sections/FinalCta';
import { Hero } from '@/components/sections/Hero';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { Location } from '@/components/sections/Location';
import { Services } from '@/components/sections/Services';
import { Works } from '@/components/sections/Works';
import { finalCta } from '@/data/content';
import { pages } from '@/data/pages';
import { getBenefits, getContact, getFaqs, getHomeHero, getHomeSeo, getServices, getSteps, getWorks } from '@/lib/cms';
import { buildMetadata } from '@/lib/seo';
import { waLink } from '@/lib/whatsapp';

/** Metatag values from the TuPanel home node, falling back to data/pages.ts. */
export async function generateMetadata(): Promise<Metadata> {
  const seo = await getHomeSeo();
  return buildMetadata({
    path: pages.home.path,
    title: seo.title ?? pages.home.seoTitle,
    description: seo.description ?? pages.home.description,
  });
}

// Pages only fetch (lib/cms.ts getters, in parallel) and assemble sections.
export default async function Home() {
  const [contact, hero, services, benefits, works, steps, faqs] = await Promise.all([
    getContact(),
    getHomeHero(),
    getServices(),
    getBenefits(),
    getWorks(),
    getSteps(),
    getFaqs(),
  ]);
  const whatsappHref = waLink(contact.whatsappMessage, contact.whatsappNumber);

  return (
    <>
      <Hero
        {...hero}
        whatsappHref={whatsappHref}
        yearsInBusiness={contact.yearsInBusiness}
        warranty={contact.warranty}
        addressShort={contact.addressShort}
      />
      <Services {...services} whatsappNumber={contact.whatsappNumber} />
      <Benefits {...benefits} warranty={contact.warranty} />
      <Works {...works} />
      <HowItWorks {...steps} whatsappHref={whatsappHref} />
      <Faq {...faqs} />
      <Location contact={contact} whatsappHref={whatsappHref} />
      <FinalCta {...finalCta} whatsappHref={whatsappHref} />
    </>
  );
}
