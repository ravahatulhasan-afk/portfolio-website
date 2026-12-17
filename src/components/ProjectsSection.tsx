import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'motion/react';
import { ArrowUpRight, Maximize2, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { ProjectDiagram } from './ProjectDiagram';

interface ProjectsSectionProps {
  theme: 'dark' | 'light';
}

export function ProjectsSection({ theme }: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-xl">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-wide text-slate-950 dark:text-slate-50 [text-wrap:balance]">
            03. Featured Projects
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
            Applied software, algorithmic, and web engineering projects spanning relational
            databases, dynamic programming, and responsive frontend architecture.
          </p>
        </div>

        {/* Full-Width Chamfered Architectural Showcases */}
        <div className="mt-8 space-y-6">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="cyber-cut grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch border border-slate-300/85 dark:border-[#00F0FF]/20 bg-white/88 dark:bg-[#0D1018]/85 backdrop-blur-xs p-6 sm:p-8 transition-colors duration-200 hover:border-[#007A8C] dark:hover:border-[#00F0FF]/55"
            >
              {/* Left: Interactive 3D Architecture Visual */}
              <div className="lg:col-span-6 flex flex-col justify-between gap-4">
                <ProjectDiagram
                  type={project.diagramType}
                  theme={theme}
                  compact
                  paused={Boolean(selectedProject)}
                />
                <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
                  <span>
                    Drag to rotate 3D · Hover or click any module to inspect
                  </span>
                  <span className="font-mono font-medium tabular-nums text-[#007A8C] dark:text-[#FCEE0A]">
                    {project.year}
                  </span>
                </div>
              </div>

              {/* Right: Project Overview, Outcomes & Actions */}
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-medium text-[#007A8C] dark:text-[#00F0FF]">
                      {project.categoryLabel}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-wide text-slate-950 dark:text-slate-50">
                    {project.title}
                  </h3>

                  <p className="mt-1.5 text-sm font-medium text-slate-700 dark:text-slate-300">
                    {project.subtitle}
                  </p>

                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300/90">
                    {project.summary}
                  </p>

                  <ul className="mt-5 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300/90">
                    {project.outcomes.map((outcome) => (
                      <li key={outcome} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 bg-[#007A8C] dark:bg-[#FCEE0A] shrink-0"
                        />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-5 border-t border-slate-200 dark:border-slate-800/90 flex flex-col gap-4">
                  <p className="font-mono text-xs text-[#007A8C] dark:text-[#00F0FF]/90">
                    {project.stack.join(' · ')}
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="cyber-btn-primary inline-flex min-h-[42px] items-center gap-1.5 px-4 py-2 text-sm whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Inspect Architecture</span>
                      <Maximize2 className="h-3.5 w-3.5" />
                    </button>

                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cyber-btn-secondary inline-flex min-h-[42px] items-center gap-1.5 border border-slate-300 dark:border-[#00F0FF]/40 bg-white dark:bg-[#10141F] px-4 py-2 text-sm text-slate-900 dark:text-[#00F0FF] hover:border-[#007A8C] dark:hover:border-[#FCEE0A] hover:text-[#007A8C] dark:hover:text-[#FCEE0A] whitespace-nowrap shrink-0"
                    >
                      <span>GitHub Profile</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* High-Contrast Project Architecture Modal rendered via Portal */}
      {selectedProject &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#040509]/85 backdrop-blur-xs p-4 sm:p-6"
            onClick={() => setSelectedProject(null)}
          >
            <div
              className="cyber-cut relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-slate-300 dark:border-[#00F0FF]/35 bg-white dark:bg-[#0D1018] p-6 sm:p-8 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-medium text-[#007A8C] dark:text-[#00F0FF]">
                      {selectedProject.categoryLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums text-slate-700 dark:text-[#FCEE0A]">
                      {selectedProject.year}
                    </span>
                  </div>
                  <h3
                    id="project-modal-title"
                    className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-wide text-slate-950 dark:text-slate-50"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    {selectedProject.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="cyber-cut-sm inline-flex h-10 w-10 items-center justify-center border border-slate-300 dark:border-[#00F0FF]/30 text-slate-700 dark:text-[#00F0FF] hover:bg-slate-100 dark:hover:bg-[#141A29] transition-colors shrink-0 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-6">
                <ProjectDiagram type={selectedProject.diagramType} theme={theme} />
              </div>

              <div className="mt-6 space-y-6">
                <div>
                  <h4 className="font-display text-lg font-bold tracking-wide text-slate-950 dark:text-slate-50">
                    System Overview &amp; Architecture
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300/90">
                    {selectedProject.architecture}
                  </p>
                </div>

                <div>
                  <h4 className="font-display text-lg font-bold tracking-wide text-slate-950 dark:text-slate-50">
                    Key Engineering Outcomes
                  </h4>
                  <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300/90">
                    {selectedProject.outcomes.map((outcome) => (
                      <li key={outcome} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 bg-[#007A8C] dark:bg-[#FCEE0A] shrink-0"
                        />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Technologies Used</p>
                    <p className="mt-1 font-mono text-xs text-[#007A8C] dark:text-[#00F0FF]">
                      {selectedProject.stack.join(' · ')}
                    </p>
                  </div>

                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cyber-btn-primary inline-flex min-h-[42px] items-center justify-center gap-1.5 px-4 py-2 text-sm whitespace-nowrap shrink-0"
                  >
                    <span>View on GitHub</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
