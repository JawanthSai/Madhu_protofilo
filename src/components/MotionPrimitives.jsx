import { motion } from 'framer-motion';

export const Reveal = ({
  children,
  className = '',
  delay = 0,
  y = 20,
}) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{
      duration: 0.55,
      delay,
      ease: [0.22, 1, 0.36, 1],
    }}
    className={className}
  >
    {children}
  </motion.div>
);

export const SectionHeading = ({ eyebrow, title, subtitle }) => (
  <Reveal className="mb-12 max-w-2xl">
    <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/80 px-3 py-1 font-mono text-xs font-medium tracking-wider text-sky-600 uppercase backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-sky-400">
      <span className="h-1.5 w-1.5 rounded-full bg-sky-500" />
      {eyebrow}
    </div>
    <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50">
      {title}
    </h2>
    {subtitle && (
      <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
        {subtitle}
      </p>
    )}
  </Reveal>
);
