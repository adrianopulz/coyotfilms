import Image from 'next/image';

/**
 * Brand logo for the dark header/footer.
 *
 * Client files (positive: black + red, for light backgrounds): public/logo-h.svg
 * (horizontal) and public/logo.svg (vertical). The *-negativa.svg files used
 * here are derived from them: black -> #F2F2F2, red kept, and in the
 * horizontal one the "COYOT FILMS" <text> converted to paths (Inkscape) so it
 * does not depend on the Chakra Petch font being installed.
 * TODO: replace them with the official negative files when the client has them.
 * Never use the old circular seal, the gold lettering or "Film's".
 */
const LOGOS = {
  // viewBox 239.87 × 37.04
  horizontal: { src: '/logo-h-negativa.svg', width: 907, height: 140, className: 'h-7 w-auto sm:h-8' },
  // viewBox 95.64 × 75.39
  vertical: { src: '/logo-negativa.svg', width: 361, height: 285, className: 'h-24 w-auto' },
};

export function BrandLogo({ variant = 'horizontal', className = '' }: { variant?: keyof typeof LOGOS; className?: string }) {
  const logo = LOGOS[variant];
  return (
    <Image
      src={logo.src}
      alt="Coyot Films"
      width={logo.width}
      height={logo.height}
      unoptimized
      className={`${logo.className} ${className}`}
    />
  );
}
