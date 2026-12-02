import { MapPin, Phone, Mail, Instagram, Globe, Navigation, Clock } from 'lucide-react';
import { INSTITUTE } from '@/data/site';

export default function Visit() {
  return (
    <section id="visit" className="relative mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <div className="reveal reveal-left">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-400">
            Visit Our Campus
          </p>
          <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-white lg:text-5xl">
            Drop by. See a class in action.
          </h2>
          <p className="mt-5 max-w-lg leading-relaxed text-zinc-400">
            Walk in for a free counselling session — meet trainers, sit in on a
            live batch and get your questions answered before you enrol.
          </p>

          <ul className="mt-8 space-y-5">
            <li className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5 text-brand-400">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <p className="font-semibold text-white">{INSTITUTE.name}</p>
                <p className="text-sm text-zinc-400">{INSTITUTE.area}</p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5 text-brand-400">
                <Phone className="h-5 w-5" />
              </span>
              <div>
                <p className="font-semibold text-white">Call or WhatsApp</p>
                <a href={INSTITUTE.phoneHref} className="text-sm text-zinc-400 transition-colors hover:text-brand-400">
                  {INSTITUTE.phone}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5 text-brand-400">
                <Clock className="h-5 w-5" />
              </span>
              <div>
                <p className="font-semibold text-white">Batch Timings</p>
                <p className="text-sm text-zinc-400">
                  Morning, afternoon & evening batches — weekdays and weekends.
                </p>
              </div>
            </li>
          </ul>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href={INSTITUTE.mapsLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-6 py-3 font-semibold text-ink-950 shadow-md shadow-brand-500/20 transition-all duration-300 hover:bg-brand-400"
            >
              <Navigation className="h-4 w-4" />
              Get Directions
            </a>
            <a
              href={INSTITUTE.instagram}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 font-semibold text-zinc-200 transition-all duration-300 hover:border-brand-400/50 hover:text-white"
            >
              <Instagram className="h-4 w-4 text-brand-400" />
              @campustoceoinstitute
            </a>
            <a
              href={INSTITUTE.website}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 font-semibold text-zinc-200 transition-all duration-300 hover:border-brand-400/50 hover:text-white"
            >
              <Globe className="h-4 w-4 text-brand-400" />
              campustoceo.in
            </a>
          </div>
        </div>

        <div className="reveal reveal-right map-frame relative">
          <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-brand-500/20 via-transparent to-emerald-500/10 blur-xl" />
          <div className="overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
            <iframe
              title="Campus to CEO location map"
              src={INSTITUTE.mapsEmbed}
              className="h-[420px] w-full lg:h-[500px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <div className="absolute -bottom-5 left-6 flex items-center gap-3 rounded-2xl border border-white/10 bg-ink-850/95 px-5 py-3.5 shadow-xl backdrop-blur">
            <span className="relative flex h-3 w-3">
              <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-brand-400" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-brand-500" />
            </span>
            <div>
              <p className="text-sm font-semibold text-white">Now enrolling</p>
              <p className="text-xs text-zinc-400">New batches starting soon</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
