import { GraduationCap, MapPin, Phone, Instagram, Globe, Heart } from 'lucide-react';
import { INSTITUTE } from '@/data/site';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink-950 py-14">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col items-center gap-8 text-center md:flex-row md:justify-between md:text-left">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 text-ink-950">
              <GraduationCap className="h-5 w-5" strokeWidth={2.4} />
            </span>
            <span className="font-display text-lg font-extrabold tracking-tight text-white">
              Campus <span className="text-brand-400">to</span> CEO
            </span>
          </a>

          <nav className="flex flex-wrap justify-center gap-x-7 gap-y-3 text-sm text-zinc-400">
            <a href="#courses" className="transition-colors hover:text-brand-400">Courses</a>
            <a href="#why" className="transition-colors hover:text-brand-400">Why Us</a>
            <a href="#journey" className="transition-colors hover:text-brand-400">Journey</a>
            <a href="#faqs" className="transition-colors hover:text-brand-400">FAQs</a>
            <a href="#visit" className="transition-colors hover:text-brand-400">Visit Us</a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={INSTITUTE.phoneHref}
              aria-label="Call us"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-zinc-400 transition-all duration-300 hover:border-brand-400/50 hover:text-brand-400"
            >
              <Phone className="h-4 w-4" />
            </a>
            <a
              href={INSTITUTE.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-zinc-400 transition-all duration-300 hover:border-brand-400/50 hover:text-brand-400"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href={INSTITUTE.website}
              target="_blank"
              rel="noreferrer"
              aria-label="Website"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-zinc-400 transition-all duration-300 hover:border-brand-400/50 hover:text-brand-400"
            >
              <Globe className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center gap-3 border-t border-white/5 pt-8 text-center text-sm text-zinc-500 md:flex-row md:justify-between">
          <p className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-brand-400" />
            {INSTITUTE.area}
          </p>
          <p>
            © {new Date().getFullYear()} {INSTITUTE.name}. Made with{' '}
            <Heart className="inline h-3.5 w-3.5 fill-brand-500 text-brand-500" /> for
            Bhajanpura&apos;s learners.
          </p>
        </div>
      </div>
    </footer>
  );
}
