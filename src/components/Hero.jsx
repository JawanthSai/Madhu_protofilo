import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  Download,
  Mail,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';
import { personalInfo } from '../data/portfolioData';

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28 lg:pt-40 lg:pb-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            {/* Status Pill */}
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-200/80 bg-emerald-50/90 px-3.5 py-1.5 text-xs font-medium text-emerald-800 backdrop-blur-sm dark:border-emerald-500/25 dark:bg-emerald-950/40 dark:text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {personalInfo.availability}
            </div>

            <h1 className="font-display text-4xl font-extrabold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl dark:text-white">
              {personalInfo.fullName}
            </h1>

            <p className="mt-4 bg-gradient-to-r from-sky-600 via-indigo-600 to-sky-500 bg-clip-text font-display text-xl font-semibold text-transparent sm:text-2xl dark:from-sky-400 dark:via-indigo-400 dark:to-cyan-300">
              {personalInfo.headline}
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
              {personalInfo.subHeadline}
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-2xl bg-zinc-900 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-zinc-900/10 transition hover:-translate-y-0.5 hover:bg-zinc-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:bg-white dark:text-zinc-950 dark:shadow-white/5 dark:hover:bg-zinc-100"
              >
                View My Projects
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href={personalInfo.resumeUrl}
                download={personalInfo.resumeFilename}
                className="inline-flex items-center gap-2 rounded-2xl border border-zinc-300 bg-white/80 px-6 py-3.5 text-sm font-semibold text-zinc-800 shadow-xs backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-zinc-400 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:border-zinc-700 dark:bg-zinc-900/80 dark:text-zinc-100 dark:hover:border-zinc-600 dark:hover:bg-zinc-900"
              >
                <Download className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                Download My Resume
              </a>
            </div>

            {/* Social Links & Quick Facts */}
            <div className="mt-9 flex flex-wrap items-center gap-4 border-t border-zinc-200/80 pt-7 dark:border-zinc-800/80">
              <div className="flex items-center gap-2.5">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 transition hover:-translate-y-0.5 hover:border-zinc-300 hover:text-zinc-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-white"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 transition hover:-translate-y-0.5 hover:border-sky-300 hover:text-sky-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-sky-500/40 dark:hover:text-sky-400"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${personalInfo.email}`}
                  aria-label="Send Email"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 transition hover:-translate-y-0.5 hover:border-indigo-300 hover:text-indigo-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-indigo-500/40 dark:hover:text-indigo-400"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>

              <div className="h-5 w-px bg-zinc-200 dark:bg-zinc-800" />

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-zinc-600 dark:text-zinc-400">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-sky-500" />
                  {personalInfo.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-indigo-500" />
                  B.Tech CSE (Cyber Security) · 8.25 CGPA
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-md"
          >
            {/* Subtle glow behind portrait */}
            <div
              aria-hidden="true"
              className="absolute -inset-4 -z-10 rounded-[2.25rem] bg-gradient-to-tr from-sky-500/20 via-indigo-500/15 to-emerald-400/20 blur-2xl dark:from-sky-500/20 dark:via-indigo-500/15 dark:to-emerald-500/10"
            />

            <div className="relative overflow-hidden rounded-[2rem] border border-zinc-200/90 bg-white/70 p-2.5 shadow-2xl shadow-zinc-900/10 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/70 dark:shadow-black/40">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-zinc-200 dark:bg-zinc-800">
                <img
                  src={personalInfo.portraitUrl}
                  alt="Gorige Madhu Mohan Rao portrait"
                  className="h-full w-full object-cover object-[50%_14%] transition-transform duration-700 hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-zinc-950/75 via-zinc-950/25 to-transparent" />
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-2 text-white">
                  <div>
                    <p className="font-display text-sm font-semibold tracking-tight">
                      Gorige Madhu Mohan Rao
                    </p>
                    <p className="font-mono text-[11px] text-zinc-300">
                      IEEE &amp; ScienceDirect Author
                    </p>
                  </div>
                  <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-1 font-mono text-[11px] backdrop-blur-md">
                    OCI Certified
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
