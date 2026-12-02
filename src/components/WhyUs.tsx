import { PERKS } from '@/data/site';

export default function WhyUs() {
  return (
    <section id="why" className="relative border-y border-white/5 bg-ink-900/40 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-400">
            Why Campus to CEO
          </p>
          <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-white lg:text-5xl">
            Everything a first job needs —{' '}
            <span className="text-brand-400">built into the course.</span>
          </h2>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PERKS.map((perk, i) => (
            <div
              key={perk.title}
              className="reveal group relative overflow-hidden rounded-2xl border border-white/10 bg-ink-850 p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-brand-400/40"
              style={{ '--reveal-delay': `${(i % 4) * 110}ms` } as React.CSSProperties}
            >
              <span className="font-display text-sm font-bold text-brand-500/60">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-3 font-display text-lg font-bold leading-snug text-white">
                {perk.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{perk.body}</p>
              <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-brand-400 to-brand-600 transition-all duration-500 group-hover:w-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
