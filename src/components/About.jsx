import { Award, BookOpen, Code2, GraduationCap } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { Reveal, SectionHeading } from './MotionPrimitives';

const highlightIcons = [GraduationCap, BookOpen, Award, Code2];

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="01 / About Me"
          title="Half Security Guard. Half Full-Stack Builder."
          subtitle="Short version: I write clean code, catch weird logs, and keep coffee in business."
        />

        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Portrait Column */}
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm overflow-hidden rounded-3xl border border-zinc-200/80 bg-white p-2.5 shadow-xl shadow-zinc-900/5 dark:border-zinc-800 dark:bg-zinc-900/70">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-800">
                <img
                  src={personalInfo.portraitUrl}
                  alt="Gorige Madhu Mohan Rao"
                  loading="lazy"
                  className="h-full w-full object-cover object-[50%_10%]"
                />
                <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/5 dark:ring-white/10" />
              </div>

              <div className="mt-2.5 flex items-center justify-between rounded-xl bg-zinc-50 px-4 py-3 dark:bg-zinc-950/70">
                <div>
                  <p className="font-display text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    Kalasalingam University
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    B.Tech CSE (Cyber Security) · 2021–2025
                  </p>
                </div>
                <span className="rounded-lg bg-sky-500/10 px-2.5 py-1 font-mono text-xs font-semibold text-sky-600 dark:text-sky-400">
                  8.25 CGPA
                </span>
              </div>
            </div>
          </Reveal>

          {/* Narrative & Highlights Column */}
          <div className="lg:col-span-7">
            <Reveal delay={0.08} className="space-y-4">
              {personalInfo.aboutParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base leading-relaxed text-zinc-600 sm:text-[17px] dark:text-zinc-300"
                >
                  {paragraph}
                </p>
              ))}
            </Reveal>

            <Reveal delay={0.16} className="mt-8 grid gap-4 sm:grid-cols-2">
              {personalInfo.quickHighlights.map((item, idx) => {
                const Icon = highlightIcons[idx % highlightIcons.length];
                return (
                  <div
                    key={item.label}
                    className="group rounded-2xl border border-zinc-200/90 bg-white/80 p-4 shadow-xs backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-sky-300/80 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-sky-500/40"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 transition-colors group-hover:bg-sky-500 group-hover:text-white dark:text-sky-400">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                          {item.label}
                        </p>
                        <p className="font-display text-sm font-bold text-zinc-900 sm:text-base dark:text-zinc-100">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
