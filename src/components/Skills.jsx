import {
  Code2,
  Database,
  GitBranch,
  Layout,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { skillCategories } from '../data/portfolioData';
import { Reveal, SectionHeading } from './MotionPrimitives';

const categoryIcons = {
  languages: Code2,
  frontend: Layout,
  backend: Terminal,
  'ai-security': ShieldCheck,
  databases: Database,
  tools: GitBranch,
};

const accentStyles = {
  sky: 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20',
  indigo: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20',
  violet: 'bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20',
  emerald: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
  amber: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
  rose: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20',
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative border-y border-zinc-200/60 bg-white/40 py-20 backdrop-blur-[2px] sm:py-28 dark:border-zinc-800/60 dark:bg-zinc-950/40"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="02 / Technical Skills"
          title="My Engineering Toolkit"
          subtitle="The stack I use to build apps, query data, and keep digital troublemakers busy."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, idx) => {
            const Icon = categoryIcons[category.id] || Code2;
            const iconClass = accentStyles[category.accent] || accentStyles.sky;

            return (
              <Reveal key={category.id} delay={idx * 0.05}>
                <div className="group flex h-full flex-col rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-xs transition duration-300 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-950/80 dark:hover:border-zinc-700">
                  <div className="mb-5 flex items-center gap-3.5">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${iconClass}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-zinc-900 dark:text-zinc-100">
                      {category.title}
                    </h3>
                  </div>

                  <p className="mb-6 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {category.description}
                  </p>

                  <div className="mt-auto flex flex-wrap gap-2">
                    {category.items.map((skill) => (
                      <div
                        key={`${category.id}-${skill.name}`}
                        className="inline-flex items-center gap-2 rounded-xl border border-zinc-200/80 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-800 transition group-hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:group-hover:border-zinc-700"
                      >
                        <span>{skill.name}</span>
                        <span className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                          {skill.tag}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
