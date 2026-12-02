import { useState } from 'react';
import { ChevronDown, MessageCircleQuestion } from 'lucide-react';
import { FAQS, INSTITUTE } from '@/data/site';

export default function Faqs() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faqs" className="relative border-y border-white/5 bg-ink-900/40 py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1fr_1.4fr] lg:px-8">
        <div className="reveal reveal-left">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-400">
            Still Have Questions?
          </p>
          <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-white lg:text-5xl">
            Ask us anything. We actually pick up the phone.
          </h2>
          <p className="mt-5 leading-relaxed text-zinc-400">
            Admissions counsellors are available for course details, fee sheets
            and batch timings.
          </p>
          <a
            href={INSTITUTE.phoneHref}
            className="mt-7 inline-flex items-center gap-2 rounded-full border border-brand-400/40 bg-brand-500/10 px-6 py-3 font-semibold text-brand-300 transition-all duration-300 hover:bg-brand-500 hover:text-ink-950"
          >
            <MessageCircleQuestion className="h-5 w-5" />
            Call {INSTITUTE.phone}
          </a>
        </div>

        <div className="flex flex-col gap-3">
          {FAQS.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div
                key={faq.q}
                className={`reveal overflow-hidden rounded-2xl border transition-colors duration-300 ${
                  isOpen ? 'border-brand-400/40 bg-ink-850' : 'border-white/10 bg-ink-850/60 hover:border-white/20'
                }`}
                style={{ '--reveal-delay': `${i * 90}ms` } as React.CSSProperties}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-display font-semibold text-white">{faq.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-brand-400 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-500 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 leading-relaxed text-zinc-400">{faq.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
