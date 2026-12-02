import { SKILLS_MARQUEE } from '@/data/site';

function Track() {
  const items = [...SKILLS_MARQUEE, ...SKILLS_MARQUEE];
  return (
    <div className="marquee-track flex w-max shrink-0 items-center">
      {items.map((skill, i) => (
        <span key={`${skill}-${i}`} className="flex items-center">
          <span className="whitespace-nowrap px-6 font-display text-4xl font-extrabold tracking-tight text-white/90 lg:text-6xl">
            {skill}
          </span>
          <span className="h-2.5 w-2.5 rounded-full bg-brand-500" />
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <section aria-hidden="true" className="marquee-hover relative overflow-hidden border-y border-white/5 py-10 lg:py-14">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink-950 to-transparent" />
      <div className="animate-marquee flex w-max">
        <Track />
        <Track />
      </div>
    </section>
  );
}
