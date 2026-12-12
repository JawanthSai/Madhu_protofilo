import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { experiences } from '../data/portfolioData';
import { Reveal, SectionHeading } from './MotionPrimitives';

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative border-y border-zinc-200/60 bg-white/40 py-20 backdrop-blur-[2px] sm:py-28 dark:border-zinc-800/60 dark:bg-zinc-950/40"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="04 / Experience"
          title="Practical Training & Builds"
          subtitle="Where theory met deadlines—building daily with Python, ReactJS, and MySQL."
        />

        <div className="relative space-y-8 before:absolute before:top-4 before:bottom-4 before:left-5 before:w-px before:bg-zinc-200 sm:before:left-6 dark:before:bg-zinc-800">
          {experiences.map((exp, idx) => (
            <Reveal key={exp.id} delay={idx * 0.08} className="relative pl-14 sm:pl-16">
              {/* Timeline Node */}
              <div className="absolute top-1 left-0 flex h-10 w-10 items-center justify-center rounded-2xl border border-sky-200 bg-white text-sky-600 shadow-xs sm:h-12 sm:w-12 dark:border-sky-500/30 dark:bg-zinc-950 dark:text-sky-400">
                <Briefcase className="h-5 w-5" />
              </div>

              <div className="rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-xs transition hover:border-zinc-300 hover:shadow-md sm:p-8 dark:border-zinc-800 dark:bg-zinc-950/80 dark:hover:border-zinc-700">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className="inline-block rounded-full bg-sky-500/10 px-3 py-1 font-mono text-[11px] font-medium text-sky-600 dark:text-sky-400">
                      {exp.type}
                    </span>
                    <h3 className="mt-2.5 font-display text-xl font-bold text-zinc-900 sm:text-2xl dark:text-white">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                      {exp.organization}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-1.5 font-mono text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                    <Calendar className="h-3.5 w-3.5 text-sky-500" />
                    {exp.period}
                  </div>
                </div>

                <ul className="mt-6 space-y-3">
                  {exp.highlights.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm leading-relaxed text-zinc-600 sm:text-[15px] dark:text-zinc-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-zinc-200/70 pt-5 dark:border-zinc-800/70">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
