import { useState } from 'react';
import { Send, CheckCircle2, Phone, MessageCircle } from 'lucide-react';
import { INSTITUTE } from '@/data/site';

type FormState = 'idle' | 'error';
const COURSE_OPTIONS = [
  'Digital Marketing',
  'Graphic Design',
  'Web Development',
  'Not sure yet — need guidance',
];

export default function ContactCta() {
  const [state, setState] = useState<FormState>('idle');
  const [form, setForm] = useState({ name: '', email: '', course: COURSE_OPTIONS[0] });

  const update =
    (key: keyof typeof form) =>
    (
      e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const whatsappUrl = () => {
    const text = `Hi Campus to CEO! I'm ${form.name.trim()}.\nEmail: ${form.email.trim()}\nInterested in: ${form.course}\nPlease share course details and fees.`;
    return `https://wa.me/919891066751?text=${encodeURIComponent(text)}`;
  };

  const valid = form.name.trim().length > 1 && /^\S+@\S+\.\S+$/.test(form.email.trim());

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setState(valid ? 'idle' : 'error');
  };

  return (
    <section className="relative overflow-hidden border-t border-white/5 bg-ink-900/40 py-24 lg:py-32">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-[360px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500/[0.07] blur-[130px]"
      />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-2 lg:items-center lg:px-8">
        <div className="reveal reveal-left">
          <h2 className="font-display text-4xl font-extrabold leading-tight tracking-tight text-white lg:text-6xl">
            Your seat is
            <br />
            <span className="text-brand-400">waiting for you.</span>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-zinc-400">
            Limited seats per batch so every student gets personal attention.
            Fill the form and send it straight to us on WhatsApp — we usually
            reply within minutes.
          </p>
          <a
            href={INSTITUTE.phoneHref}
            className="mt-8 inline-flex items-center gap-2 font-semibold text-brand-400 transition-colors hover:text-brand-300"
          >
            <Phone className="h-5 w-5" />
            {INSTITUTE.phone}
          </a>
        </div>

        <div className="reveal reveal-right">
          <form
            onSubmit={submit}
            className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-ink-850 p-8 shadow-2xl"
          >
            <div>
              <label htmlFor="cta-name" className="mb-1.5 block text-sm font-medium text-zinc-300">
                Your Name
              </label>
              <input
                id="cta-name"
                type="text"
                value={form.name}
                onChange={update('name')}
                placeholder="Aarav Sharma"
                className="w-full rounded-xl border border-white/10 bg-ink-900 px-4 py-3 text-white placeholder:text-zinc-600 outline-none transition-all duration-300 focus:border-brand-400/60 focus:ring-2 focus:ring-brand-500/20"
              />
            </div>
            <div>
              <label htmlFor="cta-email" className="mb-1.5 block text-sm font-medium text-zinc-300">
                Email Address
              </label>
              <input
                id="cta-email"
                type="email"
                value={form.email}
                onChange={update('email')}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-white/10 bg-ink-900 px-4 py-3 text-white placeholder:text-zinc-600 outline-none transition-all duration-300 focus:border-brand-400/60 focus:ring-2 focus:ring-brand-500/20"
              />
            </div>
            <div>
              <label htmlFor="cta-course" className="mb-1.5 block text-sm font-medium text-zinc-300">
                Which course interests you?
              </label>
              <select
                id="cta-course"
                value={form.course}
                onChange={update('course')}
                className="w-full appearance-none rounded-xl border border-white/10 bg-ink-900 px-4 py-3 text-white outline-none transition-all duration-300 focus:border-brand-400/60 focus:ring-2 focus:ring-brand-500/20"
              >
                {COURSE_OPTIONS.map((c) => (
                  <option key={c} value={c} className="bg-ink-900">
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {state === 'error' && (
              <p className="text-sm text-red-400">
                Please enter your name and a valid email so we can reach you.
              </p>
            )}

            <a
              href={valid ? whatsappUrl() : undefined}
              onClick={(e) => {
                if (!valid) {
                  e.preventDefault();
                  setState('error');
                }
              }}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 font-semibold text-[#052e16] shadow-md transition-all duration-300 hover:brightness-105"
            >
              <MessageCircle className="h-5 w-5" />
              Send on WhatsApp
              <Send className="h-4 w-4" />
            </a>
            <p className="flex items-center justify-center gap-1.5 text-center text-xs text-zinc-500">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
              Opens WhatsApp with your details pre-filled — just press send.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
