import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react';
import { INSTITUTE } from '@/data/site';

const WORDS = ['Marketer.', 'Designer.', 'Developer.', 'Creator.', 'CEO.'];

function RotatingWord() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % WORDS.length);
    }, 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="relative inline-block overflow-hidden align-bottom text-brand-400">
      <span className="invisible font-semibold" aria-hidden="true">
        {WORDS.reduce((a, b) => (a.length >= b.length ? a : b))}
      </span>
      <span
        key={index}
        className="absolute inset-0 font-semibold text-brand-400"
        style={{ animation: 'word-in 0.45s cubic-bezier(0.22, 1, 0.36, 1) both' }}
      >
        {WORDS[index]}
      </span>
    </span>
  );
}

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden pb-16 pt-32"
    >
      {/* Backdrop layers */}
      <div className="bg-grid absolute inset-0" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="absolute -top-32 left-1/2 h-[420px] w-[640px] -translate-x-1/2 rounded-full bg-brand-500/15 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-[-10%] h-[340px] w-[420px] rounded-full bg-emerald-500/8 blur-[130px]"
      />

      {/* Floating skill chips */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden xl:block">
        <span className="animate-float absolute left-[5%] top-[26%] rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-zinc-400 backdrop-blur">
          Google Ads
        </span>
        <span className="animate-float-slow absolute left-[11%] top-[60%] rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-zinc-400 backdrop-blur">
          Meta Certified
        </span>
        <span className="animate-float absolute right-[6%] top-[30%] rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-zinc-400 backdrop-blur [animation-delay:1.4s]">
          AI Marketing
        </span>
        <span className="animate-float-slow absolute right-[12%] top-[62%] rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-zinc-400 backdrop-blur [animation-delay:0.8s]">
          WordPress
        </span>
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-5 lg:px-8">
        <p className="reveal inline-flex items-center gap-2 rounded-full border border-brand-400/25 bg-brand-500/[0.08] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-300">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
          Skills Training Institute · Bhajanpura, Delhi
        </p>

        <h1 className="reveal mt-6 font-display text-5xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-7xl" style={{ '--reveal-delay': '100ms' } as React.CSSProperties}>
          From campus
          <br />
          <span className="text-brand-400">straight to CEO.</span>
        </h1>

        <p className="reveal mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg" style={{ '--reveal-delay': '200ms' } as React.CSSProperties}>
          Bhajanpura&apos;s most practical training institute. Learn the skills,
          work on live brands, earn while you learn — and become the{' '}
          <RotatingWord />
        </p>

        <div className="reveal mt-9 flex flex-wrap items-center gap-4" style={{ '--reveal-delay': '300ms' } as React.CSSProperties}>
          <a
            href="#courses"
            className="group inline-flex items-center gap-2 rounded-full bg-brand-500 px-7 py-3.5 font-semibold text-ink-950 shadow-lg shadow-brand-500/25 transition-all duration-300 hover:bg-brand-400 hover:shadow-brand-500/40"
          >
            Explore Courses
            <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href="#visit"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3.5 font-semibold text-zinc-200 transition-all duration-300 hover:border-brand-400/50 hover:bg-brand-500/10 hover:text-white"
          >
            <MapPin className="h-5 w-5 text-brand-400" />
            Visit Our Campus
          </a>
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#stats"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-zinc-600 transition-colors hover:text-brand-400 md:flex"
        aria-label="Scroll down"
      >
        <span className="text-[10px] font-medium uppercase tracking-[0.3em]">Scroll</span>
        <span className="flex h-9 w-6 items-start justify-center rounded-full border border-current p-1.5">
          <ArrowDown className="h-3 w-3 animate-bounce" />
        </span>
      </a>
    </section>
  );
}
