import { useEffect, useState } from 'react';
import { Phone, Menu, X, GraduationCap } from 'lucide-react';
import { INSTITUTE } from '@/data/site';

const LINKS = [
  { label: 'Courses', href: '#courses' },
  { label: 'Why Us', href: '#why' },
  { label: 'Journey', href: '#journey' },
  { label: 'FAQs', href: '#faqs' },
  { label: 'Visit Us', href: '#visit' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-ink-950/85 backdrop-blur-xl border-b border-white/10 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 lg:px-8">
        <a href="#top" className="group flex items-center gap-2.5">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 text-ink-950 shadow-lg shadow-brand-500/25 transition-transform duration-300 group-hover:rotate-12">
            <GraduationCap className="h-5 w-5" strokeWidth={2.4} />
          </span>
          <span className="font-display text-lg leading-none">
            <span className="block font-extrabold tracking-tight text-white">
              Campus <span className="text-brand-400">to</span> CEO
            </span>
            <span className="mt-0.5 block text-[10px] font-medium uppercase tracking-[0.28em] text-zinc-400">
              Bhajanpura · Delhi
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative text-sm font-medium text-zinc-300 transition-colors hover:text-white"
            >
              {l.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-brand-400 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={INSTITUTE.phoneHref}
            className="hidden items-center gap-2 rounded-full bg-brand-500 px-5 py-2.5 text-sm font-semibold text-ink-950 shadow-md shadow-brand-500/20 transition-all duration-300 hover:bg-brand-400 sm:inline-flex"
          >
            <Phone className="h-4 w-4" strokeWidth={2.4} />
            {INSTITUTE.phone}
          </a>
          <button
            onClick={() => setOpen(!open)}
            className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-zinc-200 lg:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden transition-all duration-500 lg:hidden ${
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="flex flex-col gap-1 border-t border-white/10 bg-ink-950/95 px-5 py-4 backdrop-blur-xl">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3 text-sm font-medium text-zinc-300 transition-colors hover:bg-white/5 hover:text-white"
            >
              {l.label}
            </a>
          ))}
          <a
            href={INSTITUTE.phoneHref}
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-brand-500 px-5 py-3 text-sm font-semibold text-ink-950"
          >
            <Phone className="h-4 w-4" /> Call {INSTITUTE.phone}
          </a>
        </nav>
      </div>
    </header>
  );
}
