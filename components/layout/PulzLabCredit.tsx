import Image from 'next/image';
import { PULZLAB_ORG } from '@/lib/seo';

/**
 * Discreet "Desarrollado por PulzLab" line for the bottom of the footer.
 * Ecosystem link: rel="noopener" only (no nofollow / noreferrer).
 * public/pulzlab-logo-white.svg is for dark footers; on a light footer use a
 * dark version of the logo.
 */
export function PulzLabCredit({ className = '' }: { className?: string }) {
  return (
    <div className={`flex justify-center text-xs ${className}`}>
      <a
        href={PULZLAB_ORG.url}
        target="_blank"
        rel="noopener"
        className="group inline-flex items-center gap-2 opacity-60 transition-opacity hover:opacity-100"
      >
        Desarrollado por
        <Image src="/pulzlab-logo-white.svg" alt="PulzLab" width={71} height={18} className="h-[18px] w-auto" />
      </a>
    </div>
  );
}
