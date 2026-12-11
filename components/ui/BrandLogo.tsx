import Image from 'next/image';

/**
 * TODO: the brand files are not in the repo yet. Once they are in public/brand/
 * (horizontal positive/negative SVG), set LOGO_READY = true and check the
 * width/height ratio below. Until then a plain text wordmark stands in.
 * Never use the old circular seal, the gold lettering or "Film's".
 */
const LOGO_READY = false;
const LOGO = {
  negative: '/brand/coyot-films-logo-horizontal-negativa.svg',
  positive: '/brand/coyot-films-logo-horizontal-positiva.svg',
  width: 180,
  height: 40,
};

export function BrandLogo({ tone = 'negative', className = '' }: { tone?: 'negative' | 'positive'; className?: string }) {
  if (LOGO_READY) {
    return <Image src={LOGO[tone]} alt="Coyot Films" width={LOGO.width} height={LOGO.height} className={className} />;
  }
  return (
    <span className={`whitespace-nowrap font-display text-xl font-bold uppercase leading-none tracking-[0.08em] ${className}`}>
      Coyot <span className="font-medium tracking-[0.2em]">Films</span>
    </span>
  );
}
