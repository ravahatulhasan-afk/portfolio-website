import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { HERO_METRICS, MARQUEE_ITEMS, PROFILE, PROJECTS } from '../data/portfolio';
import { CyberArchitectureMap } from './CyberArchitectureMap';
import type { SectionId } from './Navbar';

interface HeroSectionProps {
  theme: 'dark' | 'light';
  onNavigate: (section: SectionId) => void;
}

export function HeroSection({ theme, onNavigate }: HeroSectionProps) {
  return (
    <section id="about" className="relative pt-7 pb-10 sm:pt-10 sm:pb-14">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Two-column equal-height hero split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-8 lg:gap-10">
          {/* Left Column: Name in Content + Clear Skill Focus + Professional Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-slate-600 dark:text-slate-400">
                <span className="font-semibold text-[#007A8C] dark:text-[#00F0FF]">
                  {PROFILE.role}
                </span>
                <span aria-hidden="true">·</span>
                <span>{PROFILE.university}</span>
                <span aria-hidden="true">·</span>
                <span>{PROFILE.location}</span>
              </div>

              <h1 className="mt-3.5 font-display whitespace-nowrap text-[clamp(2rem,4.1vw,3.5rem)] font-bold leading-[1.04] tracking-tight text-slate-950 dark:text-slate-50">
                {PROFILE.fullName}
              </h1>

              <p className="mt-2.5 font-display text-lg sm:text-xl font-semibold tracking-wide text-[#007A8C] dark:text-[#FCEE0A] [text-wrap:balance]">
                {PROFILE.skillHeadline}
              </p>

              <p className="mt-4 max-w-[64ch] text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300/90">
                {PROFILE.summary}
              </p>

              {/* Primary Action Row (Single Open CV remains strictly in top-right navbar) */}
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="cyber-btn-primary inline-flex min-h-[44px] items-center justify-center gap-2 px-5 py-2.5 text-sm sm:text-[15px] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FCEE0A] cursor-pointer"
                >
                  <span>View Projects</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('certifications')}
                  className="cyber-btn-secondary inline-flex min-h-[44px] items-center justify-center border border-slate-300 dark:border-[#00F0FF]/45 bg-white dark:bg-[#10141F] px-4 py-2.5 text-sm sm:text-[15px] text-slate-900 dark:text-[#00F0FF] hover:border-[#007A8C] dark:hover:border-[#FCEE0A] hover:text-[#007A8C] dark:hover:text-[#FCEE0A] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Explore Certifications
                </button>
              </div>

              {/* Direct External Profile Links (GitHub & LinkedIn only) */}
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600 dark:text-slate-400">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-display text-[15px] font-semibold tracking-wide text-slate-900 dark:text-slate-200 hover:text-[#007A8C] dark:hover:text-[#00F0FF] transition-colors whitespace-nowrap"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                  /
                </span>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-display text-[15px] font-semibold tracking-wide text-slate-900 dark:text-slate-200 hover:text-[#007A8C] dark:hover:text-[#00F0FF] transition-colors whitespace-nowrap"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              {/* Recent Projects Quick-Access Strip */}
              <div className="mt-7 pt-5 border-t border-slate-200 dark:border-slate-800/90">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <p className="font-mono text-xs font-medium text-[#007A8C] dark:text-[#00F0FF]">
                    Featured Builds Snapshot
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('projects')}
                    className="font-mono text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-[#007A8C] dark:hover:text-[#FCEE0A] transition-colors cursor-pointer"
                  >
                    Inspect all {PROJECTS.length} →
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {PROJECTS.map((project) => (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => onNavigate('projects')}
                      className="cyber-cut-sm group text-left border border-slate-300/80 dark:border-slate-800 bg-white/88 dark:bg-[#0D1018]/85 backdrop-blur-xs px-3.5 py-2.5 transition-all duration-150 hover:border-[#007A8C] dark:hover:border-[#00F0FF]/70 hover:-translate-y-0.5 cursor-pointer"
                    >
                      <p className="font-mono text-[10px] tabular-nums text-slate-400 dark:text-[#FCEE0A]/80">
                        {project.year}
                      </p>
                      <p className="mt-0.5 font-display text-sm font-bold text-slate-950 dark:text-slate-100 group-hover:text-[#007A8C] dark:group-hover:text-[#00F0FF] transition-colors line-clamp-1">
                        {project.title}
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] text-slate-500 dark:text-slate-400 line-clamp-1">
                        {project.stack[0]} · {project.stack[1]}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Utility Bar: Availability & Spoken Languages */}
            <div className="mt-7 pt-4 border-t border-slate-200 dark:border-slate-800/90 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-x-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                <span className="font-medium text-slate-900 dark:text-slate-200">
                  {PROFILE.availability}
                </span>
                <span aria-hidden="true">·</span>
                <span>Languages: {PROFILE.languages.join(', ')}</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: High-Fi Interactive Cyberpunk Architecture Map */}
          <CyberArchitectureMap theme={theme} onNavigate={onNavigate} />
        </div>

        {/* Full-Width Interactive Quantitative Highlights Strip */}
        <div className="mt-9 grid grid-cols-2 lg:grid-cols-4 border-y border-slate-300/80 dark:border-[#00F0FF]/20 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-slate-800/90">
          {HERO_METRICS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => onNavigate(item.targetSection)}
              className="group text-left py-5 pr-4 lg:px-6 lg:first:pl-0 lg:last:pr-0 transition-colors hover:bg-slate-200/50 dark:hover:bg-[#10141F]/80 cursor-pointer"
            >
              <div className="flex items-baseline justify-between gap-2">
                <p className="font-mono text-2xl sm:text-[1.7rem] font-semibold tabular-nums tracking-tight text-slate-950 dark:text-[#FCEE0A] group-hover:text-[#007A8C] dark:group-hover:text-[#00F0FF] transition-colors">
                  {item.value}
                </p>
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 opacity-0 group-hover:opacity-100 group-hover:text-[#007A8C] dark:group-hover:text-[#00F0FF] transition-all shrink-0" />
              </div>
              <p className="mt-1 font-display text-base font-bold text-slate-900 dark:text-slate-100">
                {item.label}
              </p>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{item.detail}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Subtle Editorial Marquee Divider */}
      <div
        aria-hidden="true"
        className="mt-10 overflow-hidden border-y border-slate-200 dark:border-[#00F0FF]/20 bg-white/75 dark:bg-[#0B0E16] py-3"
      >
        <div className="flex w-max animate-marquee gap-8 whitespace-nowrap font-mono text-xs font-medium text-slate-600 dark:text-slate-400">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-8">
              <span>{item}</span>
              <span className="text-[#007A8C] dark:text-[#FCEE0A]">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
