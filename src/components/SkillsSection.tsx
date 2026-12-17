import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Search, X } from 'lucide-react';
import { SKILLS, type SkillCategory } from '../data/portfolio';

const CATEGORY_TABS: { id: SkillCategory; label: string }[] = [
  { id: 'all', label: 'All Skills' },
  { id: 'databases', label: 'Databases' },
  { id: 'networking', label: 'Networking & Security' },
  { id: 'programming', label: 'Programming & Tools' },
];

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('all');
  const [query, setQuery] = useState('');

  const filteredSkills = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return SKILLS.filter((skill) => {
      const matchesCategory =
        selectedCategory === 'all' || skill.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!normalized) return true;
      return (
        skill.name.toLowerCase().includes(normalized) ||
        skill.evidence.toLowerCase().includes(normalized) ||
        skill.categoryLabel.toLowerCase().includes(normalized)
      );
    });
  }, [selectedCategory, query]);

  return (
    <section id="skills" className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Header + Search */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-wide text-slate-950 dark:text-slate-50 [text-wrap:balance]">
              02. Technical Skills
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
              Verified competencies across relational databases, networking, cybersecurity, and
              software development. Filter by track or search directly.
            </p>
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-[#00F0FF]/70"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search skills or courses..."
              aria-label="Search skills or courses"
              className="cyber-cut-sm w-full min-h-[42px] border border-slate-300 dark:border-[#00F0FF]/30 bg-white dark:bg-[#0D1018] pl-10 pr-9 py-2 text-sm text-slate-950 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-[#007A8C] dark:focus:border-[#FCEE0A] focus:outline-none transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-800 dark:hover:text-[#FCEE0A] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Interactive Filter Segmented Tabs */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="cyber-cut-sm inline-flex flex-wrap items-center gap-1 border border-slate-300 dark:border-[#00F0FF]/25 bg-slate-200/75 dark:bg-[#0D1018] p-1"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`relative min-h-[36px] px-3.5 py-1.5 font-display text-sm font-semibold tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-[#08090D]'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-[#00F0FF]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skills-active-tab"
                      transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                      className="cyber-cut-sm absolute inset-0 bg-[#FCEE0A]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <p className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
            Showing {filteredSkills.length} of {SKILLS.length} skills
          </p>
        </div>

        {/* Slim, Compact Chamfered Cyber Skill Boxes */}
        {filteredSkills.length === 0 ? (
          <div className="cyber-cut mt-8 border border-slate-300 dark:border-[#00F0FF]/25 bg-white/88 dark:bg-[#0D1018]/85 backdrop-blur-xs p-8 text-center">
            <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
              No matching skills found for &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('all');
              }}
              className="mt-3 font-display text-sm font-bold text-[#007A8C] dark:text-[#FCEE0A] hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {filteredSkills.map((skill) => (
              <motion.div
                key={skill.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="cyber-cut-sm group flex flex-col justify-between border border-slate-300/85 dark:border-slate-800 bg-white/88 dark:bg-[#0D1018]/85 backdrop-blur-xs px-3.5 py-2.5 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#007A8C] dark:hover:border-[#00F0FF]/65 hover:bg-slate-50 dark:hover:bg-[#131926]"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-[15px] font-bold tracking-wide text-slate-950 dark:text-slate-50 truncate group-hover:text-[#007A8C] dark:group-hover:text-[#FCEE0A] transition-colors">
                    {skill.name}
                  </h3>
                </div>
                <p className="mt-1 font-mono text-[11px] text-slate-500 dark:text-slate-400 truncate">
                  {skill.categoryLabel} · {skill.evidence}
                </p>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
