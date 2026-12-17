import { motion } from 'motion/react';
import { EDUCATION } from '../data/portfolio';

export function EducationSection() {
  return (
    <section id="education" className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-wide text-slate-950 dark:text-slate-50 [text-wrap:balance]">
              01. Education
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
              Academic progression in computer science and analytical fundamentals in Karachi,
              combining systems theory with practical database and software coursework.
            </p>
          </div>

          <div className="lg:col-span-8 space-y-4">
            {EDUCATION.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="cyber-cut border border-slate-300/85 dark:border-[#00F0FF]/20 bg-white/88 dark:bg-[#0D1018]/85 backdrop-blur-xs p-5 sm:p-6 transition-colors duration-150 hover:border-[#007A8C] dark:hover:border-[#00F0FF]/55"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5">
                  <h3 className="font-display text-xl sm:text-2xl font-bold tracking-wide text-slate-950 dark:text-slate-50">
                    {item.institution}
                  </h3>
                  <span className="font-mono text-xs sm:text-sm font-medium tabular-nums text-[#007A8C] dark:text-[#FCEE0A] whitespace-nowrap shrink-0">
                    {item.period}
                  </span>
                </div>

                <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-600 dark:text-slate-400">
                  <span className="font-medium text-slate-900 dark:text-[#00F0FF]">
                    {item.degree}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{item.status}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.location}</span>
                </div>

                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300/90">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 bg-[#007A8C] dark:bg-[#FCEE0A] shrink-0"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
