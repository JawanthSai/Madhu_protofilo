import { GraduationCap } from 'lucide-react';
import { education } from '../data/portfolioData';
import { Reveal, SectionHeading } from './MotionPrimitives';

export default function Education() {
  return (
    <section id="education" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="05 / Education"
          title="Academic Track Record"
          subtitle="Proof I actually showed up to exams and kept the grades solid."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {education.map((edu, idx) => (
            <Reveal key={edu.id} delay={idx * 0.08}>
              <div className="group flex h-full flex-col justify-between rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-xs transition duration-300 hover:-translate-y-1 hover:border-sky-300/80 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:border-sky-500/40">
                <div>
                  <div className="mb-5 flex items-center justify-between gap-2">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 font-mono text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
                      {edu.period}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold leading-snug text-zinc-900 dark:text-zinc-100">
                    {edu.institution}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {edu.degree}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-zinc-200/80 pt-4 dark:border-zinc-800/80">
                  <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {edu.scoreLabel}
                  </span>
                  <span className="rounded-lg bg-emerald-500/10 px-2.5 py-1 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    {edu.scoreValue}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
