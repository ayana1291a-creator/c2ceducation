import { GraduationCap, Laptop, Briefcase, Rocket } from 'lucide-react';
import { JOURNEY } from '@/data/site';

const ICONS = [GraduationCap, Laptop, Briefcase, Rocket];

export default function Journey() {
  return (
    <section id="journey" className="relative mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
      <div className="reveal max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-400">
          Your Journey
        </p>
        <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-white lg:text-5xl">
          Four steps.{' '}
          <span className="text-brand-400">One transformation.</span>
        </h2>
      </div>

      <div className="relative mt-16">
        {/* Connector line */}
        <div
          aria-hidden="true"
          className="absolute left-[27px] top-2 h-[calc(100%-16px)] w-px bg-gradient-to-b from-brand-400 via-brand-500/40 to-transparent lg:left-0 lg:top-[27px] lg:h-px lg:w-full lg:bg-gradient-to-r"
        />

        <div className="grid gap-12 lg:grid-cols-4 lg:gap-6">
          {JOURNEY.map((item, i) => {
            const Icon = ICONS[i];
            return (
              <div
                key={item.step}
                className="reveal relative pl-20 lg:pl-0"
                style={{ '--reveal-delay': `${i * 160}ms` } as React.CSSProperties}
              >
                <div className="absolute left-0 top-0 grid h-14 w-14 place-items-center rounded-2xl border border-brand-400/30 bg-ink-850 text-brand-400 shadow-lg shadow-brand-500/10 lg:relative lg:mb-6">
                  <Icon className="h-6 w-6" strokeWidth={1.9} />
                  <span className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-brand-500 font-display text-[10px] font-bold text-ink-950">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-white">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">{item.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
