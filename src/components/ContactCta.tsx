import { useState } from 'react';
import { Send, CheckCircle2, Phone } from 'lucide-react';
import { INSTITUTE } from '@/data/site';

type FormState = 'idle' | 'sending' | 'sent' | 'error';

export default function ContactCta() {
  const [state, setState] = useState<FormState>('idle');
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const update =
    (key: keyof typeof form) =>
    (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      setState('error');
      return;
    }
    setState('sending');
    setTimeout(() => setState('sent'), 900);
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
            Reserve yours today — or just call and ask us anything.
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
          {state === 'sent' ? (
            <div className="flex flex-col items-center gap-4 rounded-3xl border border-emerald-400/30 bg-ink-850 p-12 text-center">
              <CheckCircle2 className="h-14 w-14 text-emerald-400" />
              <h3 className="font-display text-2xl font-bold text-white">
                Request received!
              </h3>
              <p className="text-zinc-400">
                Our counsellor will reach out shortly. Want answers right now?
                Call {INSTITUTE.phone}.
              </p>
            </div>
          ) : (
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
                <label htmlFor="cta-msg" className="mb-1.5 block text-sm font-medium text-zinc-300">
                  Which course interests you?
                </label>
                <textarea
                  id="cta-msg"
                  rows={3}
                  value={form.message}
                  onChange={update('message')}
                  placeholder="Digital Marketing, Graphic Design or Web Development…"
                  className="w-full resize-none rounded-xl border border-white/10 bg-ink-900 px-4 py-3 text-white placeholder:text-zinc-600 outline-none transition-all duration-300 focus:border-brand-400/60 focus:ring-2 focus:ring-brand-500/20"
                />
              </div>
              {state === 'error' && (
                <p className="text-sm text-red-400">
                  Please add your name and email so we can get back to you.
                </p>
              )}
              <button
                type="submit"
                disabled={state === 'sending'}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-brand-500 px-7 py-3.5 font-semibold text-ink-950 shadow-md shadow-brand-500/20 transition-all duration-300 hover:bg-brand-400 disabled:opacity-60"
              >
                {state === 'sending' ? 'Sending…' : 'Request a Callback'}
                <Send className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
