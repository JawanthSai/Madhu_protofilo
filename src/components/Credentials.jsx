import { ArrowUpRight, Award, BadgeCheck, FileText, Trophy } from 'lucide-react';
import { achievementsAndPublications, certifications } from '../data/portfolioData';
import { Reveal, SectionHeading } from './MotionPrimitives';

export default function Credentials() {
  return (
    <section
      id="credentials"
      className="relative border-y border-zinc-200/60 bg-white/40 py-20 backdrop-blur-[2px] sm:py-28 dark:border-zinc-800/60 dark:bg-zinc-950/40"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="06 / Certifications & Research"
          title="Badges & Published Papers"
          subtitle="Verified cloud/security credentials and real papers—no 'Trust Me Bro' certificates."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Certifications Column */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="mb-4 flex items-center gap-2 font-display text-lg font-bold text-zinc-900 dark:text-zinc-100">
                <Award className="h-5 w-5 text-sky-500" />
                Certifications
              </div>
            </Reveal>

            <div className="space-y-4">
              {certifications.map((cert, idx) => (
                <Reveal key={cert.id} delay={idx * 0.08}>
                  <div className="rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950/80 dark:hover:border-zinc-700">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                          <BadgeCheck className="h-5 w-5" />
                        </div>
                        <div>
                          <span className="font-mono text-[11px] font-medium text-indigo-600 uppercase dark:text-indigo-400">
                            {cert.category}
                          </span>
                          <h3 className="mt-0.5 font-display text-base font-bold text-zinc-900 dark:text-zinc-100">
                            {cert.title}
                          </h3>
                          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                            {cert.issuer}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                        {cert.year}
                      </span>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Achievements & Publications Column */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="mb-4 flex items-center gap-2 font-display text-lg font-bold text-zinc-900 dark:text-zinc-100">
                <Trophy className="h-5 w-5 text-emerald-500" />
                Conference Presentations &amp; Publications
              </div>
            </Reveal>

            <div className="space-y-4">
              {achievementsAndPublications.map((item, idx) => (
                <Reveal key={item.id} delay={idx * 0.08}>
                  <div className="group rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-emerald-300/80 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950/80 dark:hover:border-emerald-500/40">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                        <FileText className="h-3 w-3" />
                        {item.type}
                      </span>
                      <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                        {item.year}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-lg font-bold leading-snug text-zinc-900 dark:text-zinc-100">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {item.venue}
                    </p>

                    <div className="mt-4 pt-3 border-t border-zinc-200/70 dark:border-zinc-800/70">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 transition hover:text-sky-500 dark:text-sky-400 dark:hover:text-sky-300"
                      >
                        {item.linkLabel}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
