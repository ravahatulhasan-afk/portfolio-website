import { type TouchEvent, type WheelEvent, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronDown, ChevronUp, Volume2, VolumeX } from 'lucide-react';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { CyberBackgroundLayer } from './components/CyberBackgroundLayer';
import { EducationSection } from './components/EducationSection';
import { HeroSection } from './components/HeroSection';
import { Navbar, type SectionId } from './components/Navbar';
import { OpeningSection } from './components/OpeningSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { cyberAudio } from './utils/cyberAudio';

interface StageSection {
  id: SectionId;
  index: string;
  label: string;
}

const SECTIONS: StageSection[] = [
  { id: 'opening', index: '01', label: 'Title' },
  { id: 'about', index: '02', label: 'Intro' },
  { id: 'education', index: '03', label: 'Education' },
  { id: 'skills', index: '04', label: 'Skills' },
  { id: 'projects', index: '05', label: 'Projects' },
  { id: 'certifications', index: '06', label: 'Certifications' },
  { id: 'contact', index: '07', label: 'Contact' },
];

interface TransitionState {
  index: number;
  direction: 1 | -1;
}

export default function App() {
  const prefersReducedMotion = useReducedMotion();

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = window.localStorage.getItem('portfolio-theme');
    return saved === 'light' || saved === 'dark' ? saved : 'dark';
  });

  const [stage, setStage] = useState<TransitionState>({
    index: 0,
    direction: 1,
  });

  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => cyberAudio.isEnabled());

  const lastTransitionAtRef = useRef(0);
  const wheelAccRef = useRef(0);
  const wheelResetTimerRef = useRef<number | null>(null);
  const lastInnerScrollAtRef = useRef(0);
  const lastHoveredTargetRef = useRef<Element | null>(null);
  const touchStartRef = useRef<{
    x: number;
    y: number;
    scrollTop: number;
    scrollHeight: number;
    clientHeight: number;
  } | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  // Global delegated hover & click sound effects across all interactive UI buttons, links, tabs, and controls
  useEffect(() => {
    const interactiveSelector = 'button:not(:disabled), a, [role="button"], [role="tab"], input';

    const handlePointerDown = () => {
      cyberAudio.unlock();
    };

    const handlePointerOver = (e: PointerEvent) => {
      const target = e.target as Element | null;
      const interactive = target?.closest(interactiveSelector) ?? null;
      if (!interactive) {
        lastHoveredTargetRef.current = null;
        return;
      }
      if (interactive !== lastHoveredTargetRef.current) {
        lastHoveredTargetRef.current = interactive;
        cyberAudio.playHover();
      }
    };

    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const interactive = target?.closest(interactiveSelector);
      if (!interactive) return;
      // Avoid double audio if button explicitly runs playThemeSwitch or sound mute toggle
      if (interactive.getAttribute('data-custom-audio') === 'true') return;
      cyberAudio.playClick();
    };

    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    document.addEventListener('pointerover', handlePointerOver, { passive: true });
    document.addEventListener('click', handleGlobalClick, { capture: true });

    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('pointerover', handlePointerOver);
      document.removeEventListener('click', handleGlobalClick, { capture: true });
    };
  }, []);

  const navigateToIndex = useCallback((targetIndex: number) => {
    const now = Date.now();
    if (now - lastTransitionAtRef.current < 340) return;

    const clampedIndex = Math.max(0, Math.min(SECTIONS.length - 1, targetIndex));

    setStage((prev) => {
      if (clampedIndex === prev.index) return prev;
      lastTransitionAtRef.current = now;
      const dir: 1 | -1 = clampedIndex > prev.index ? 1 : -1;
      cyberAudio.playTransition(dir);
      return {
        index: clampedIndex,
        direction: dir,
      };
    });
  }, []);

  const navigateById = useCallback(
    (id: SectionId) => {
      const targetIndex = SECTIONS.findIndex((section) => section.id === id);
      if (targetIndex === -1) return;
      navigateToIndex(targetIndex);
    },
    [navigateToIndex]
  );

  const stepSection = useCallback((delta: 1 | -1, cooldownMs = 420) => {
    const now = Date.now();
    if (now - lastTransitionAtRef.current < cooldownMs) return;

    setStage((prev) => {
      const nextIndex = prev.index + delta;
      if (nextIndex < 0 || nextIndex >= SECTIONS.length) return prev;
      lastTransitionAtRef.current = now;
      cyberAudio.playTransition(delta);
      return {
        index: nextIndex,
        direction: delta,
      };
    });
  }, []);

  // Keyboard navigation (Up / Down and PageUp / PageDown)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (document.querySelector('[role="dialog"]')) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        stepSection(1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        stepSection(-1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [stepSection]);

  // Smooth mouse-wheel & trackpad vertical scroll transition between slides
  const handleSlideWheel = (e: WheelEvent<HTMLDivElement>) => {
    if (document.querySelector('[role="dialog"]')) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    if (Math.abs(e.deltaY) < 4) return;

    const el = e.currentTarget;
    const now = Date.now();
    const canScrollVertically = el.scrollHeight > el.clientHeight + 4;
    const atTop = el.scrollTop <= 2;
    const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 2;

    const scrollingDown = e.deltaY > 0;
    const scrollingUp = e.deltaY < 0;

    // Allow natural native scrolling inside tall sections until the user reaches the top/bottom edge
    if (canScrollVertically && ((scrollingDown && !atBottom) || (scrollingUp && !atTop))) {
      wheelAccRef.current = 0;
      lastInnerScrollAtRef.current = now;
      return;
    }

    // Brief edge buffer after finishing inner scroll so inertia doesn't unexpectedly skip a section
    if (now - lastInnerScrollAtRef.current < 200) {
      wheelAccRef.current = 0;
      return;
    }

    // Ignore residual trackpad inertia during/right after a slide transition
    if (now - lastTransitionAtRef.current < 720) {
      wheelAccRef.current = 0;
      return;
    }

    wheelAccRef.current += e.deltaY;
    if (wheelResetTimerRef.current) {
      window.clearTimeout(wheelResetTimerRef.current);
    }
    wheelResetTimerRef.current = window.setTimeout(() => {
      wheelAccRef.current = 0;
    }, 180);

    if (wheelAccRef.current >= 55) {
      wheelAccRef.current = 0;
      stepSection(1, 720);
    } else if (wheelAccRef.current <= -55) {
      wheelAccRef.current = 0;
      stepSection(-1, 720);
    }
  };

  // Smooth vertical boundary touch swipe on mobile/tablet
  const handleSlideTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    if (document.querySelector('[role="dialog"]')) return;
    const touch = e.touches[0];
    if (!touch) return;
    const el = e.currentTarget;
    touchStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
      scrollTop: el.scrollTop,
      scrollHeight: el.scrollHeight,
      clientHeight: el.clientHeight,
    };
  };

  const handleSlideTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current || document.querySelector('[role="dialog"]')) return;
    const touch = e.changedTouches[0];
    if (!touch) return;

    const start = touchStartRef.current;
    touchStartRef.current = null;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;

    if (Math.abs(dy) > 64 && Math.abs(dy) > Math.abs(dx) * 1.35) {
      const atTop = start.scrollTop <= 2;
      const atBottom = start.scrollTop + start.clientHeight >= start.scrollHeight - 2;
      if (dy < 0 && atBottom) {
        stepSection(1);
      } else if (dy > 0 && atTop) {
        stepSection(-1);
      }
    }
  };

  const currentSection = SECTIONS[stage.index];
  const isFirst = stage.index === 0;
  const isLast = stage.index === SECTIONS.length - 1;
  const prevSection = isFirst ? null : SECTIONS[stage.index - 1];
  const nextSection = isLast ? null : SECTIONS[stage.index + 1];

  // Smooth Vertical Up & Down Slide Transition (compositor-only translateY, scale, opacity)
  const verticalSlideVariants = {
    enter: (direction: 1 | -1) => {
      if (prefersReducedMotion) {
        return { opacity: 0 };
      }
      return {
        y: direction > 0 ? '68%' : '-68%',
        scale: 0.98,
        opacity: 0,
        zIndex: 20,
      };
    },
    center: {
      y: '0%',
      scale: 1,
      opacity: 1,
      zIndex: 20,
      transition: {
        duration: prefersReducedMotion ? 0.16 : 0.56,
        ease: [0.22, 1, 0.36, 1] as const,
      },
      transitionEnd: {
        transform: 'none',
      },
    },
    exit: (direction: 1 | -1) => {
      if (prefersReducedMotion) {
        return { opacity: 0, transition: { duration: 0.14 } };
      }
      return {
        y: direction > 0 ? '-42%' : '42%',
        scale: 0.97,
        opacity: 0,
        zIndex: 10,
        transition: {
          duration: 0.32,
          ease: [0.22, 1, 0.36, 1] as const,
        },
      };
    },
  };

  const renderSection = (id: SectionId) => {
    switch (id) {
      case 'opening':
        return <OpeningSection theme={theme} />;
      case 'about':
        return <HeroSection theme={theme} onNavigate={navigateById} />;
      case 'education':
        return <EducationSection />;
      case 'skills':
        return <SkillsSection />;
      case 'projects':
        return <ProjectsSection theme={theme} />;
      case 'certifications':
        return <CertificationsSection />;
      case 'contact':
        return <ContactSection onNavigate={navigateById} />;
    }
  };

  return (
    <div className="h-[100dvh] flex flex-col overflow-hidden bg-[#F4F5F8] text-[#0C0F17] dark:bg-[#08090D] dark:text-[#F4F6FA] transition-colors duration-200">
      <Navbar
        activeSection={currentSection.id}
        activeIndex={stage.index}
        totalSections={SECTIONS.length}
        theme={theme}
        onToggleTheme={setTheme}
        onNavigate={navigateById}
      />

      {/* Full-Viewport Smooth Vertical Stage over Persistent Particle & Emblem Backdrop */}
      <main className="ambient-backdrop relative flex-1 overflow-hidden">
        <CyberBackgroundLayer
          theme={theme}
          sectionIndex={stage.index}
          direction={stage.direction}
        />

        <AnimatePresence initial={false} custom={stage.direction}>
          <motion.div
            key={currentSection.id}
            custom={stage.direction}
            variants={verticalSlideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            onWheel={handleSlideWheel}
            onTouchStart={handleSlideTouchStart}
            onTouchEnd={handleSlideTouchEnd}
            className="absolute inset-0 z-10 overflow-y-auto bg-transparent will-change-transform"
          >
            <div className="min-h-full flex flex-col justify-center">
              {renderSection(currentSection.id)}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Sleek Chamfered Vertical Up / Down Elevator Controls on Wide Desktop Screens */}
        <div className="hidden xl:flex flex-col items-center gap-2 fixed right-4 top-1/2 -translate-y-1/2 z-30">
          <button
            type="button"
            disabled={isFirst}
            onClick={() => stepSection(-1)}
            aria-label={prevSection ? `Move up to ${prevSection.label}` : 'At first section'}
            className="cyber-cut-sm inline-flex h-10 w-10 items-center justify-center border border-slate-300 dark:border-[#00F0FF]/35 bg-white/90 dark:bg-[#0D1018]/90 text-slate-800 dark:text-[#00F0FF] backdrop-blur-xs shadow-xs transition-all duration-150 hover:border-[#007A8C] dark:hover:border-[#FCEE0A] hover:text-[#007A8C] dark:hover:text-[#FCEE0A] hover:-translate-y-0.5 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
          >
            <ChevronUp className="h-5 w-5" />
          </button>

          <div className="flex flex-col items-center gap-1.5 py-1.5">
            {SECTIONS.map((section, idx) => {
              const isActive = idx === stage.index;
              return (
                <button
                  key={`rail-${section.id}`}
                  type="button"
                  onClick={() => navigateToIndex(idx)}
                  aria-label={`Go to ${section.label}`}
                  className={`w-1.5 transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'h-6 bg-[#007A8C] dark:bg-[#FCEE0A]'
                      : 'h-1.5 bg-slate-300 dark:bg-slate-700 hover:bg-slate-500 dark:hover:bg-[#00F0FF]'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            disabled={isLast}
            onClick={() => stepSection(1)}
            aria-label={nextSection ? `Move down to ${nextSection.label}` : 'At final section'}
            className="cyber-cut-sm inline-flex h-10 w-10 items-center justify-center border border-slate-300 dark:border-[#00F0FF]/35 bg-white/90 dark:bg-[#0D1018]/90 text-slate-800 dark:text-[#00F0FF] backdrop-blur-xs shadow-xs transition-all duration-150 hover:border-[#007A8C] dark:hover:border-[#FCEE0A] hover:text-[#007A8C] dark:hover:text-[#FCEE0A] hover:translate-y-0.5 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
          >
            <ChevronDown className="h-5 w-5" />
          </button>
        </div>
      </main>

      {/* Compact Cyberpunk Up / Down Navigation Dock (48px height) */}
      <div className="z-30 h-12 shrink-0 border-t border-slate-300/80 dark:border-[#00F0FF]/20 bg-[#F4F5F8]/95 dark:bg-[#08090D]/95 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-8">
          <button
            type="button"
            disabled={isFirst}
            onClick={() => stepSection(-1)}
            aria-label={prevSection ? `Move up to ${prevSection.label}` : 'At top section'}
            className="inline-flex min-h-[36px] items-center gap-1.5 px-2 font-display text-sm font-semibold tracking-wide text-slate-600 dark:text-slate-400 hover:text-[#007A8C] dark:hover:text-[#FCEE0A] transition-colors whitespace-nowrap shrink-0 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
          >
            <ChevronUp className="h-4 w-4" />
            <span className="hidden sm:inline">{prevSection ? prevSection.label : 'Top'}</span>
            <span className="sm:hidden">Up</span>
          </button>

          {/* Section Indicator Tabs & Counter */}
          <div className="flex items-center gap-3">
            <div
              role="tablist"
              aria-label="Portfolio sections"
              className="flex items-center gap-1.5"
            >
              {SECTIONS.map((section, idx) => {
                const isActive = idx === stage.index;
                return (
                  <button
                    key={section.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`${section.index}. ${section.label}`}
                    onClick={() => navigateToIndex(idx)}
                    className={`h-2 transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'w-7 bg-[#007A8C] dark:bg-[#FCEE0A]'
                        : 'w-2 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400 dark:hover:bg-[#00F0FF]'
                    }`}
                  />
                );
              })}
            </div>

            <span className="hidden md:inline font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400 whitespace-nowrap">
              {currentSection.index} / 0{SECTIONS.length} · {currentSection.label}
            </span>

            <button
              type="button"
              data-custom-audio="true"
              onClick={() => {
                const next = !soundEnabled;
                setSoundEnabled(next);
                cyberAudio.setEnabled(next);
              }}
              aria-pressed={soundEnabled}
              aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
              title={soundEnabled ? 'Sound Effects: On' : 'Sound Effects: Muted'}
              className="cyber-cut-sm inline-flex items-center gap-1 border border-slate-300 dark:border-[#00F0FF]/25 bg-white/80 dark:bg-[#10141F] px-2 py-1 font-mono text-[10px] font-medium text-slate-700 dark:text-[#00F0FF] hover:border-[#007A8C] dark:hover:border-[#FCEE0A] dark:hover:text-[#FCEE0A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {soundEnabled ? <Volume2 className="h-3 w-3" /> : <VolumeX className="h-3 w-3" />}
              <span className="hidden sm:inline">{soundEnabled ? 'SFX On' : 'Muted'}</span>
            </button>
          </div>

          <button
            type="button"
            disabled={isLast}
            onClick={() => stepSection(1)}
            aria-label={nextSection ? `Move down to ${nextSection.label}` : 'At last section'}
            className="inline-flex min-h-[36px] items-center gap-1.5 px-2 font-display text-sm font-semibold tracking-wide text-slate-600 dark:text-slate-400 hover:text-[#007A8C] dark:hover:text-[#FCEE0A] transition-colors whitespace-nowrap shrink-0 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
          >
            <span className="hidden sm:inline">{nextSection ? nextSection.label : 'End'}</span>
            <span className="sm:hidden">Down</span>
            <ChevronDown className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
