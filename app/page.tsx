import type { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { pageMetadata, pages } from '@/data/pages';
import { getHomeHero } from '@/lib/cms';

export const metadata: Metadata = pageMetadata(pages.home);

// Pages only fetch (lib/cms.ts getters, in parallel) and assemble sections.
export default async function Home() {
  const [hero] = await Promise.all([getHomeHero()]);
  return (
    <>
      <Hero {...hero} />
    </>
  );
}
