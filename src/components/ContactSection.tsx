import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Briefcase, Code2, GraduationCap, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS, PROFILE, PROJECTS, SKILLS } from '../data/portfolio';
import type { SectionId } from './Navbar';

interface ContactSectionProps {
  onNavigate: (section: SectionId) => void;
}

const COLLABORATION_TRACKS = [
  {
    title: 'Database Systems & SQL Server',
    detail:
      'Relational schema modeling, normalization, query optimization, and parameterized data workflows.',
  },
  {
    title: 'Networking & Linux Environments',
    detail:
      'Cisco networking fundamentals, industrial topologies, troubleshooting, and Ubuntu Linux CLI operations.',
  },
  {
    title: 'Cybersecurity & Risk Analysis',
    detail:
      'Security risk management, CIA defense-in-depth models, frameworks, and practical security controls.',
  },
  {
    title: 'Software, Algorithms & Web UI',
    detail:
      'C++ & .NET WinForms desktop apps, dynamic programming algorithms, and responsive HTML/CSS/JS interfaces.',
  },
];

export function ContactSection({ onNavigate }: ContactSectionProps) {
  return (
    <section id="contact" className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-wide text-slate-950 dark:text-slate-50 [text-wrap:balance]">
            05. Contact &amp; Links
          </h2>
        </div>

        {/* Primary External Profile Links: GitHub & LinkedIn only */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* GitHub */}
          <motion.a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="cyber-cut group flex flex-col justify-between gap-4 border border-slate-300/85 dark:border-[#00F0FF]/25 bg-white/88 dark:bg-[#0D1018]/85 backdrop-blur-xs p-6 transition-all hover:-translate-y-0.5 hover:border-[#007A8C] dark:hover:border-[#FCEE0A]"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="font-mono text-xs font-medium text-[#007A8C] dark:text-[#00F0FF]">
                  Code &amp; Repositories
                </p>
                <p className="mt-1.5 font-display text-xl sm:text-2xl font-bold tracking-wide text-slate-950 dark:text-slate-50 group-hover:text-[#007A8C] dark:group-hover:text-[#FCEE0A] transition-colors truncate">
                  {PROFILE.githubHandle}
                </p>
              </div>
              <ArrowUpRight className="h-5 w-5 text-slate-400 group-hover:text-[#007A8C] dark:group-hover:text-[#FCEE0A] transition-colors shrink-0" />
            </div>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300/90">
              Source code for database applications, responsive front-end projects, algorithmic tools,
              and Operating Systems lab work.
            </p>
          </motion.a>

          {/* LinkedIn */}
          <motion.a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="cyber-cut group flex flex-col justify-between gap-4 border border-slate-300/85 dark:border-[#00F0FF]/25 bg-white/88 dark:bg-[#0D1018]/85 backdrop-blur-xs p-6 transition-all hover:-translate-y-0.5 hover:border-[#007A8C] dark:hover:border-[#FCEE0A]"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="font-mono text-xs font-medium text-[#007A8C] dark:text-[#00F0FF]">
                  Professional Profile &amp; Credentials
                </p>
                <p className="mt-1.5 font-display text-xl sm:text-2xl font-bold tracking-wide text-slate-950 dark:text-slate-50 group-hover:text-[#007A8C] dark:group-hover:text-[#FCEE0A] transition-colors truncate">
                  {PROFILE.linkedinHandle}
                </p>
              </div>
              <ArrowUpRight className="h-5 w-5 text-slate-400 group-hover:text-[#007A8C] dark:group-hover:text-[#FCEE0A] transition-colors shrink-0" />
            </div>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300/90">
              Verified certifications from Cisco, Google, IBM, and Saylor.org, academic milestones,
              and direct messaging for internship opportunities.
            </p>
          </motion.a>
        </div>

        {/* Rich Personal & Internship Dossier */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Left: Academic & Background Profile */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: 0.09, ease: [0.16, 1, 0.3, 1] }}
            className="cyber-cut lg:col-span-5 border border-slate-300/85 dark:border-[#00F0FF]/20 bg-white/88 dark:bg-[#0D1018]/85 backdrop-blur-xs p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 font-mono text-xs font-medium text-[#007A8C] dark:text-[#00F0FF]">
                <GraduationCap className="h-4 w-4" />
                <span>Profile Snapshot</span>
              </div>
              <h3 className="mt-2 font-display text-xl font-bold tracking-wide text-slate-950 dark:text-slate-50">
                About {PROFILE.fullName}
              </h3>

              <dl className="mt-4 divide-y divide-slate-200 dark:divide-slate-800/90 text-sm">
                <div className="py-2.5 flex items-baseline justify-between gap-4">
                  <dt className="text-slate-500 dark:text-slate-400 shrink-0">Degree</dt>
                  <dd className="font-medium text-slate-950 dark:text-slate-100 text-right">
                    BS Computer Science
                  </dd>
                </div>
                <div className="py-2.5 flex items-baseline justify-between gap-4">
                  <dt className="text-slate-500 dark:text-slate-400 shrink-0">University</dt>
                  <dd className="font-medium text-slate-950 dark:text-slate-100 text-right">
                    {PROFILE.university}
                  </dd>
                </div>
                <div className="py-2.5 flex items-baseline justify-between gap-4">
                  <dt className="text-slate-500 dark:text-slate-400 shrink-0">Timeline</dt>
                  <dd className="font-mono text-xs tabular-nums text-[#007A8C] dark:text-[#FCEE0A] text-right">
                    2024 – {PROFILE.expectedGrad}
                  </dd>
                </div>
                <div className="py-2.5 flex items-baseline justify-between gap-4">
                  <dt className="text-slate-500 dark:text-slate-400 shrink-0">Location</dt>
                  <dd className="font-medium text-slate-950 dark:text-slate-100 text-right">
                    {PROFILE.location}
                  </dd>
                </div>
                <div className="py-2.5 flex items-baseline justify-between gap-4">
                  <dt className="text-slate-500 dark:text-slate-400 shrink-0">Languages</dt>
                  <dd className="font-medium text-slate-950 dark:text-slate-100 text-right">
                    {PROFILE.languages.join(' · ')}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800/90 flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
              <Briefcase className="h-3.5 w-3.5 text-[#007A8C] dark:text-[#FCEE0A] shrink-0" />
              <span>{PROFILE.availability}</span>
            </div>
          </motion.div>

          {/* Right: Engineering & Internship Focus Areas */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: 0.13, ease: [0.16, 1, 0.3, 1] }}
            className="cyber-cut lg:col-span-7 border border-slate-300/85 dark:border-[#00F0FF]/20 bg-white/88 dark:bg-[#0D1018]/85 backdrop-blur-xs p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 font-mono text-xs font-medium text-[#007A8C] dark:text-[#00F0FF]">
                <ShieldCheck className="h-4 w-4" />
                <span>Internship &amp; Collaboration Focus</span>
              </div>
              <h3 className="mt-2 font-display text-xl font-bold tracking-wide text-slate-950 dark:text-slate-50">
                Where I Can Contribute
              </h3>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {COLLABORATION_TRACKS.map((track) => (
                  <div
                    key={track.title}
                    className="cyber-cut-sm border border-slate-200 dark:border-slate-800 bg-[#F4F5F8] dark:bg-[#07090F] p-3.5"
                  >
                    <p className="font-display text-base font-bold tracking-wide text-slate-950 dark:text-slate-100">
                      {track.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {track.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Section Jump Row */}
            <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800/90 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <Code2 className="h-3.5 w-3.5 text-[#007A8C] dark:text-[#FCEE0A]" />
                  {PROJECTS.length} Projects
                </span>
                <span aria-hidden="true">·</span>
                <span>{CERTIFICATIONS.length} Certifications</span>
                <span aria-hidden="true">·</span>
                <span>{SKILLS.length} Verified Skills</span>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('opening')}
                className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#007A8C] dark:text-[#FCEE0A] hover:underline whitespace-nowrap cursor-pointer"
              >
                <span>Back to Title</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Quiet Copyright Footer Line inside Contact View */}
        <div className="mt-8 pt-5 border-t border-slate-200 dark:border-slate-800/90 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          <div>
            <span className="font-display text-base font-bold text-slate-950 dark:text-slate-100">
              {PROFILE.fullName}
            </span>
            <span aria-hidden="true" className="mx-2">
              ·
            </span>
            <span>
              {PROFILE.university} ({PROFILE.expectedGrad})
            </span>
          </div>
          <span className="font-mono text-xs">{PROFILE.location}</span>
        </div>
      </div>
    </section>
  );
}
