import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, FileText } from 'lucide-react';
import { CERTIFICATIONS, type CertCategory } from '../data/portfolio';

const CERT_FILTERS: { id: CertCategory; label: string }[] = [
  { id: 'all', label: 'All Certifications' },
  { id: 'cybersecurity', label: 'Cybersecurity' },
  { id: 'networking-linux', label: 'Networking & Linux' },
  { id: 'databases-se', label: 'Databases & SE' },
];

export function CertificationsSection() {
  const [filter, setFilter] = useState<CertCategory>('all');

  const visibleCerts =
    filter === 'all'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((cert) => cert.category === filter);

  return (
    <section id="certifications" className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-wide text-slate-950 dark:text-slate-50 [text-wrap:balance]">
              04. Certifications &amp; Coursework
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
              Verified certificates and completed tracks from Cisco Networking Academy, Google,
              IBM, Coursera, and Saylor.org. Open any attached PDF certificate directly in your
              browser.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter certifications by track"
            className="cyber-cut-sm inline-flex flex-wrap items-center gap-1 border border-slate-300 dark:border-[#00F0FF]/25 bg-slate-200/75 dark:bg-[#0D1018] p-1"
          >
            {CERT_FILTERS.map((tab) => {
              const isActive = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(tab.id)}
                  className={`relative min-h-[36px] px-3 py-1.5 font-display text-sm font-semibold tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-[#08090D]'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-[#00F0FF]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="certs-active-tab"
                      transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                      className="cyber-cut-sm absolute inset-0 bg-[#FCEE0A]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleCerts.map((cert, index) => (
            <motion.article
              key={cert.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, delay: index * 0.03, ease: [0.16, 1, 0.3, 1] }}
              className="cyber-cut flex flex-col justify-between border border-slate-300/85 dark:border-[#00F0FF]/20 bg-white/88 dark:bg-[#0D1018]/85 backdrop-blur-xs p-5 sm:p-6 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#007A8C] dark:hover:border-[#00F0FF]/60"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                  <span>
                    {cert.credentialType}
                    {cert.date ? ` · ${cert.date}` : ''}
                  </span>
                  <span className="font-semibold tabular-nums text-[#007A8C] dark:text-[#FCEE0A]">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-2.5 font-display text-xl font-bold leading-snug tracking-wide text-slate-950 dark:text-slate-50">
                  {cert.title}
                </h3>

                <p className="mt-1.5 font-mono text-xs font-medium text-[#007A8C] dark:text-[#00F0FF]">
                  {cert.provider} · {cert.track}
                </p>

                <p className="mt-3.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300/90">
                  {cert.summary}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800/90 space-y-3">
                <p className="font-mono text-xs text-slate-600 dark:text-slate-300">
                  {cert.skillsApplied.join(' · ')}
                </p>

                {(cert.pdfUrl || cert.verifyUrl) && (
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-display text-sm font-semibold tracking-wide">
                    {cert.pdfUrl && (
                      <a
                        href={cert.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-slate-950 dark:text-[#FCEE0A] hover:text-[#007A8C] dark:hover:text-[#00F0FF] transition-colors whitespace-nowrap"
                      >
                        <FileText className="h-3.5 w-3.5 text-[#007A8C] dark:text-[#FCEE0A]" />
                        <span>View Certificate PDF</span>
                      </a>
                    )}
                    {cert.verifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300 hover:text-[#007A8C] dark:hover:text-[#00F0FF] transition-colors whitespace-nowrap"
                      >
                        <span>Verify Credential</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
