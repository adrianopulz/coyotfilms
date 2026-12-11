/**
 * Eyebrow + <h2> (+ intro). The eyebrow keeps the theme text colour with a red
 * bar: red text that small would fail AA (4.09:1 on black).
 */
export function SectionHeading({
  id,
  eyebrow,
  heading,
  intro,
  tone = 'dark',
  className = '',
}: {
  id: string;
  eyebrow?: string;
  heading: string;
  intro?: string;
  tone?: 'dark' | 'light';
  className?: string;
}) {
  const muted = tone === 'dark' ? 'text-coyot-gray' : 'text-coyot-gray-dark';
  return (
    <div className={`max-w-2xl ${className}`}>
      {eyebrow && (
        <p className={`eyebrow ${muted}`}>
          <span aria-hidden="true" className="h-0.5 w-8 bg-coyot-red" />
          {eyebrow}
        </p>
      )}
      <h2 id={id} className="mt-3 font-display text-3xl font-bold uppercase leading-tight sm:text-4xl">
        {heading}
      </h2>
      {intro && <p className={`mt-4 text-lg ${muted}`}>{intro}</p>}
    </div>
  );
}
