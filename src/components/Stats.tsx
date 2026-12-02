import { useEffect, useRef, useState } from 'react';
import { STATS } from '@/data/site';

function useCountUp(target: number, start: boolean, duration = 1800) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target, duration]);
  return value;
}

function Stat({ value, suffix, label, start, index }: {
  value: number;
  suffix: string;
  label: string;
  start: boolean;
  index: number;
}) {
  const display = useCountUp(value, start);
  return (
    <div
      className="reveal group relative text-center"
      style={{ '--reveal-delay': `${index * 120}ms` } as React.CSSProperties}
    >
      <div className="font-display text-5xl font-extrabold tracking-tight text-white transition-colors duration-300 group-hover:text-brand-400 lg:text-6xl">
        {display.toLocaleString('en-IN')}
        <span className="text-brand-400">{suffix}</span>
      </div>
      <div className="mt-2 text-xs font-semibold uppercase tracking-[0.22em] text-zinc-500 transition-colors group-hover:text-zinc-300">
        {label}
      </div>
    </div>
  );
}

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const [start, setStart] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStart(true);
          obs.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="stats" className="relative border-y border-white/5 bg-ink-900/60 py-16 lg:py-20">
      <div
        ref={ref}
        className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-12 px-5 lg:grid-cols-4 lg:px-8"
      >
        {STATS.map((s, i) => (
          <Stat key={s.label} {...s} start={start} index={i} />
        ))}
      </div>
    </section>
  );
}
