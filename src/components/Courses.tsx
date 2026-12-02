import { Megaphone, Palette, Code2, ArrowUpRight } from 'lucide-react';
import { COURSES } from '@/data/site';

const ICONS = {
  megaphone: Megaphone,
  palette: Palette,
  code: Code2,
} as const;

export default function Courses() {
  return (
    <section id="courses" className="relative mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
      <div className="reveal max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-400">
          High-Demand Professional Courses
        </p>
        <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-white lg:text-5xl">
          Pick the skill.{' '}
          <span className="text-brand-400">We build the career.</span>
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-zinc-400">
          Certificate, diploma or 1-year pro — every track is project-first,
          taught by working industry experts, online or in our Bhajanpura classroom.
        </p>
      </div>

      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {COURSES.map((course, i) => {
          const Icon = ICONS[course.icon];
          return (
            <article
              key={course.title}
              className="reveal group relative overflow-hidden rounded-3xl border border-white/10 bg-ink-850 p-8 transition-all duration-500 hover:-translate-y-2 hover:border-white/20 hover:shadow-2xl hover:shadow-black/40"
              style={{ '--reveal-delay': `${i * 140}ms` } as React.CSSProperties}
            >
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${course.accent}`}
              />
              <div className="relative">
                <div className="flex items-start justify-between">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/5 text-brand-400 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-brand-500 group-hover:text-ink-950">
                    <Icon className="h-7 w-7" strokeWidth={1.8} />
                  </span>
                  <ArrowUpRight className="h-6 w-6 text-zinc-600 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-brand-400" />
                </div>

                <h3 className="mt-7 font-display text-2xl font-bold text-white">
                  {course.title}
                </h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-brand-400/90">
                  {course.duration}
                </p>
                <p className="mt-4 leading-relaxed text-zinc-400">{course.blurb}</p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {course.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-300 transition-colors duration-300 group-hover:border-brand-400/30"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
