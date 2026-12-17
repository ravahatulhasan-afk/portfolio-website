import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { cyberAudio } from '../utils/cyberAudio';

export type SectionId =
  | 'opening'
  | 'about'
  | 'education'
  | 'skills'
  | 'projects'
  | 'certifications'
  | 'contact';

interface NavbarProps {
  activeSection: SectionId;
  activeIndex: number;
  totalSections: number;
  theme: 'dark' | 'light';
  onToggleTheme: (nextTheme: 'dark' | 'light') => void;
  onNavigate: (section: SectionId) => void;
}

const NAV_LINKS: { id: SectionId; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({
  activeSection,
  activeIndex,
  totalSections,
  theme,
  onToggleTheme,
  onNavigate,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const progressFraction = (activeIndex + 1) / totalSections;

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-slate-300/80 dark:border-[#00F0FF]/20 bg-[#F4F5F8]/92 dark:bg-[#08090D]/92 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-6 sm:gap-8 px-5 sm:px-8">
        {/* Zone 1: Minimal single-line wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('opening')}
          className="font-display text-lg font-bold tracking-wider text-slate-950 dark:text-[#FCEE0A] hover:text-[#007A8C] dark:hover:text-[#00F0FF] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00F0FF] cursor-pointer"
        >
          Portfolio
        </button>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 font-display text-[15px] font-semibold tracking-wide"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              activeSection === link.id ||
              (link.id === 'projects' && activeSection === 'certifications');
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => onNavigate(link.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00F0FF] cursor-pointer ${
                  isActive
                    ? 'text-slate-950 dark:text-[#FCEE0A]'
                    : 'text-slate-600 dark:text-slate-400 hover:text-[#007A8C] dark:hover:text-[#00F0FF]'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-indicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#007A8C] dark:bg-[#FCEE0A] shadow-[0_0_8px_rgba(252,238,10,0.5)]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Hades / Apollo Theme Switcher + Single Cyber-Yellow Open CV Action */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <div
            role="group"
            aria-label="Theme selection: Hades dark mode or Apollo light mode"
            className="cyber-cut-sm inline-flex items-center gap-0.5 border border-slate-300 dark:border-[#00F0FF]/30 bg-slate-200/80 dark:bg-[#10141F] p-0.5 shrink-0"
          >
            <button
              type="button"
              data-custom-audio="true"
              onClick={() => {
                cyberAudio.playThemeSwitch('dark');
                onToggleTheme('dark');
              }}
              aria-pressed={theme === 'dark'}
              title="Hades (Dark Mode)"
              className={`inline-flex h-8 items-center gap-1 px-2 sm:px-2.5 font-display text-xs font-semibold tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                theme === 'dark'
                  ? 'bg-[#08090D] text-[#00F0FF] shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100'
              }`}
            >
              <Moon className="hidden sm:inline h-3.5 w-3.5 text-[#00F0FF]" />
              <span>Hades</span>
            </button>
            <button
              type="button"
              data-custom-audio="true"
              onClick={() => {
                cyberAudio.playThemeSwitch('light');
                onToggleTheme('light');
              }}
              aria-pressed={theme === 'light'}
              title="Apollo (Light Mode)"
              className={`inline-flex h-8 items-center gap-1 px-2 sm:px-2.5 font-display text-xs font-semibold tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                theme === 'light'
                  ? 'bg-white text-slate-950 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100'
              }`}
            >
              <Sun className="hidden sm:inline h-3.5 w-3.5 text-[#007A8C]" />
              <span>Apollo</span>
            </button>
          </div>

          <a
            href={PROFILE.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="cyber-btn-primary inline-flex items-center justify-center px-3.5 sm:px-4 py-2 text-xs sm:text-sm whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FCEE0A]"
          >
            Open CV
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="cyber-cut-sm inline-flex md:hidden h-9 w-9 items-center justify-center border border-slate-300 dark:border-[#00F0FF]/30 bg-white dark:bg-[#10141F] text-slate-800 dark:text-[#00F0FF] hover:border-[#007A8C] dark:hover:border-[#FCEE0A] transition-colors duration-150 cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Cyber-Yellow & Cyan Stage Progress Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-slate-200/70 dark:bg-slate-800/80 overflow-hidden"
      >
        <motion.div
          animate={{ scaleX: progressFraction }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full origin-left bg-gradient-to-r from-[#007A8C] via-[#00F0FF] to-[#FCEE0A]"
        />
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="md:hidden border-b border-slate-300 dark:border-[#00F0FF]/25 bg-[#F4F5F8] dark:bg-[#08090D] px-5 py-4 shadow-xl"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {[
              { id: 'opening' as SectionId, label: 'Title' },
              { id: 'about' as SectionId, label: 'About' },
              { id: 'education' as SectionId, label: 'Education' },
              { id: 'skills' as SectionId, label: 'Skills' },
              { id: 'projects' as SectionId, label: 'Projects' },
              { id: 'certifications' as SectionId, label: 'Certifications' },
              { id: 'contact' as SectionId, label: 'Contact' },
            ].map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onNavigate(link.id);
                  }}
                  className={`cyber-cut-sm flex min-h-[44px] items-center px-3.5 text-left font-display text-base font-semibold tracking-wide transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#FCEE0A] text-[#08090D]'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-[#131824] hover:text-slate-950 dark:hover:text-[#00F0FF]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
