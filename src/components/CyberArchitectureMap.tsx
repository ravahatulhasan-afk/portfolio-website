import { type MouseEvent, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Layers, Pause, Play, Radar } from 'lucide-react';
import { FOCUS_PILLARS, type FocusPillar } from '../data/portfolio';
import { cyberAudio } from '../utils/cyberAudio';
import type { SectionId } from './Navbar';

interface CyberArchitectureMapProps {
  theme: 'dark' | 'light';
  onNavigate: (section: SectionId) => void;
}

type LayoutMode = 'orbital' | 'layered';

interface NodeCoord {
  x: number; // 0..460 viewBox coords
  y: number; // 0..310 viewBox coords
  tier?: string;
}

const ORBITAL_COORDS: Record<string, NodeCoord> = {
  databases: { x: 230, y: 44 },
  networking: { x: 376, y: 102 },
  cybersecurity: { x: 376, y: 208 },
  systems: { x: 230, y: 266 },
  algorithms: { x: 84, y: 208 },
  'web-iot': { x: 84, y: 102 },
};

const LAYERED_COORDS: Record<string, NodeCoord> = {
  databases: { x: 118, y: 58, tier: 'Data' },
  systems: { x: 342, y: 58, tier: 'Systems' },
  algorithms: { x: 118, y: 155, tier: 'Logic' },
  'web-iot': { x: 342, y: 155, tier: 'Interface' },
  networking: { x: 118, y: 252, tier: 'Network' },
  cybersecurity: { x: 342, y: 252, tier: 'Security' },
};

// Real architectural dependency links between Ravaha's 6 technical domains
const DOMAIN_LINKS: [string, string][] = [
  ['databases', 'systems'],
  ['databases', 'algorithms'],
  ['networking', 'cybersecurity'],
  ['networking', 'web-iot'],
  ['cybersecurity', 'systems'],
  ['algorithms', 'web-iot'],
];

function DomainGlyph({ id, active }: { id: string; active: boolean }) {
  const strokeClass = active
    ? 'stroke-[#08090D]'
    : 'stroke-[#007A8C] dark:stroke-[#00F0FF]';

  switch (id) {
    case 'databases':
      return (
        <g className={strokeClass} fill="none" strokeWidth="1.5" strokeLinecap="round">
          <ellipse cx="0" cy="-4.5" rx="6.5" ry="2.4" />
          <path d="M -6.5 -4.5 V 4.5 C -6.5 6 6.5 6 6.5 4.5 V -4.5" />
          <path d="M -6.5 0 C -6.5 1.5 6.5 1.5 6.5 0" />
        </g>
      );
    case 'networking':
      return (
        <g className={strokeClass} fill="none" strokeWidth="1.5" strokeLinecap="round">
          <circle cx="0" cy="-5" r="2.2" />
          <circle cx="-5.5" cy="4.5" r="2.2" />
          <circle cx="5.5" cy="4.5" r="2.2" />
          <path d="M -1.4 -3.1 L -4.2 2.6 M 1.4 -3.1 L 4.2 2.6 M -3.2 4.5 H 3.2" />
        </g>
      );
    case 'cybersecurity':
      return (
        <g className={strokeClass} fill="none" strokeWidth="1.5" strokeLinejoin="round">
          <path d="M 0 -7 L 6 -4.2 V 0.8 C 6 4.4 3.4 6.6 0 7.6 C -3.4 6.6 -6 4.4 -6 0.8 V -4.2 Z" />
          <path d="M -2.3 0.4 L -0.6 2.1 L 2.8 -1.6" strokeLinecap="round" />
        </g>
      );
    case 'systems':
      return (
        <g className={strokeClass} fill="none" strokeWidth="1.5" strokeLinecap="round">
          <rect x="-5.5" y="-5.5" width="11" height="11" rx="1.5" />
          <rect x="-2.2" y="-2.2" width="4.4" height="4.4" />
          <path d="M -3 -5.5 V -7.5 M 3 -5.5 V -7.5 M -3 5.5 V 7.5 M 3 5.5 V 7.5 M -5.5 -3 H -7.5 M -5.5 3 H -7.5 M 5.5 -3 H 7.5 M 5.5 3 H 7.5" />
        </g>
      );
    case 'algorithms':
      return (
        <g className={strokeClass} fill="none" strokeWidth="1.5" strokeLinecap="round">
          <path d="M -5.5 -5.5 C -1 -5.5 1 5.5 5.5 5.5" />
          <path d="M -5.5 5.5 C -1 5.5 1 -5.5 5.5 -5.5" />
          <path d="M -3.5 -2.6 H 3.5 M -3.5 2.6 H 3.5" />
        </g>
      );
    default:
      return (
        <g className={strokeClass} fill="none" strokeWidth="1.5" strokeLinecap="round">
          <path d="M -6 -2.5 L -2 1.2 L -6 4.8" />
          <path d="M 0.5 4.8 H 6" />
          <circle cx="4.5" cy="-3.8" r="1.8" />
        </g>
      );
  }
}

export function CyberArchitectureMap({ theme, onNavigate }: CyberArchitectureMapProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activePillarId, setActivePillarId] = useState<string>(FOCUS_PILLARS[0].id);
  const [layoutMode, setLayoutMode] = useState<LayoutMode>('orbital');
  const [autoCycle, setAutoCycle] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, px: 50, py: 50, hovering: false });
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const activePillar: FocusPillar =
    FOCUS_PILLARS.find((p) => p.id === activePillarId) ?? FOCUS_PILLARS[0];

  const coords = layoutMode === 'orbital' ? ORBITAL_COORDS : LAYERED_COORDS;

  const connectedIds = useMemo(() => {
    const set = new Set<string>();
    for (const [a, b] of DOMAIN_LINKS) {
      if (a === activePillar.id) set.add(b);
      if (b === activePillar.id) set.add(a);
    }
    return set;
  }, [activePillar.id]);

  // Guided auto-tour cycle
  useEffect(() => {
    if (!autoCycle) return;
    const timer = window.setInterval(() => {
      setActivePillarId((curr) => {
        const idx = FOCUS_PILLARS.findIndex((p) => p.id === curr);
        return FOCUS_PILLARS[(idx + 1) % FOCUS_PILLARS.length].id;
      });
    }, 2800);
    return () => window.clearInterval(timer);
  }, [autoCycle]);

  // Live 60fps Canvas radar sweep, perspective grid glow, and animated signal packets
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = 460;
    const H = 310;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    const isDark = theme === 'dark';
    const cyan = isDark ? '0, 240, 255' : '0, 122, 140';
    const yellow = isDark ? '252, 238, 10' : '180, 130, 0';
    const crimson = isDark ? '255, 42, 109' : '214, 31, 88';

    interface Packet {
      fromX: number;
      fromY: number;
      toX: number;
      toY: number;
      progress: number;
      speed: number;
      color: string;
    }

    const buildPackets = (): Packet[] => {
      const list: Packet[] = [];
      const activeCoord = coords[activePillar.id];
      const hubX = 230;
      const hubY = 155;

      // Primary high-speed yellow signal packets between Core Hub and Active Domain
      if (activeCoord) {
        for (let i = 0; i < 3; i++) {
          list.push({
            fromX: hubX,
            fromY: hubY,
            toX: activeCoord.x,
            toY: activeCoord.y,
            progress: i / 3,
            speed: 0.009,
            color: yellow,
          });
        }
      }

      // Secondary cyan packets flowing along real inter-domain links
      DOMAIN_LINKS.forEach(([a, b], idx) => {
        const ca = coords[a];
        const cb = coords[b];
        if (!ca || !cb) return;
        const isHot = a === activePillar.id || b === activePillar.id;
        list.push({
          fromX: ca.x,
          fromY: ca.y,
          toX: cb.x,
          toY: cb.y,
          progress: (idx * 0.19) % 1,
          speed: isHot ? 0.0075 : 0.0032,
          color: isHot ? cyan : cyan,
        });
      });

      return list;
    };

    const packets = buildPackets();
    let sweepAngle = 0;

    const renderFrame = () => {
      ctx.clearRect(0, 0, W, H);

      const cx = 230;
      const cy = 155;

      // Subtle holographic perspective radial arcs
      if (layoutMode === 'orbital') {
        const radii = [46, 92, 136];
        radii.forEach((r, idx) => {
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${cyan}, ${isDark ? 0.14 - idx * 0.025 : 0.16 - idx * 0.03})`;
          ctx.lineWidth = idx === 0 ? 1.2 : 0.85;
          if (idx === 1) ctx.setLineDash([4, 6]);
          else ctx.setLineDash([]);
          ctx.stroke();
        });
        ctx.setLineDash([]);

        // Rotating tactical radar sweep cone
        if (!prefersReducedMotion) {
          sweepAngle = (sweepAngle + 0.012) % (Math.PI * 2);
        }
        const grad = ctx.createConicGradient
          ? ctx.createConicGradient(sweepAngle, cx, cy)
          : null;
        if (grad) {
          grad.addColorStop(0, `rgba(${cyan}, ${isDark ? 0.16 : 0.12})`);
          grad.addColorStop(0.14, `rgba(${cyan}, 0)`);
          grad.addColorStop(1, `rgba(${cyan}, 0)`);
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.arc(cx, cy, 138, sweepAngle, sweepAngle + 0.85);
          ctx.closePath();
          ctx.fillStyle = grad;
          ctx.fill();
        }
      } else {
        // Layered architecture horizontal stratum rails
        [58, 155, 252].forEach((y) => {
          ctx.beginPath();
          ctx.moveTo(24, y);
          ctx.lineTo(W - 24, y);
          ctx.strokeStyle = `rgba(${cyan}, ${isDark ? 0.12 : 0.14})`;
          ctx.lineWidth = 1;
          ctx.setLineDash([3, 6]);
          ctx.stroke();
        });
        ctx.setLineDash([]);
      }

      // Active node energy halo
      const activeCoord = coords[activePillar.id];
      if (activeCoord) {
        const halo = ctx.createRadialGradient(
          activeCoord.x,
          activeCoord.y,
          4,
          activeCoord.x,
          activeCoord.y,
          44
        );
        halo.addColorStop(0, `rgba(${yellow}, ${isDark ? 0.28 : 0.24})`);
        halo.addColorStop(0.55, `rgba(${cyan}, ${isDark ? 0.11 : 0.08})`);
        halo.addColorStop(1, `rgba(${cyan}, 0)`);
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(activeCoord.x, activeCoord.y, 44, 0, Math.PI * 2);
        ctx.fill();
      }

      // Animate glowing signal pulses along conduits
      packets.forEach((p) => {
        if (!prefersReducedMotion) {
          p.progress = (p.progress + p.speed) % 1;
        }
        const x = p.fromX + (p.toX - p.fromX) * p.progress;
        const y = p.fromY + (p.toY - p.fromY) * p.progress;

        // Soft glowing trail
        const tx = p.fromX + (p.toX - p.fromX) * Math.max(0, p.progress - 0.09);
        const ty = p.fromY + (p.toY - p.fromY) * Math.max(0, p.progress - 0.09);
        const trailGrad = ctx.createLinearGradient(tx, ty, x, y);
        trailGrad.addColorStop(0, `rgba(${p.color}, 0)`);
        trailGrad.addColorStop(1, `rgba(${p.color}, ${isDark ? 0.85 : 0.7})`);

        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(x, y);
        ctx.strokeStyle = trailGrad;
        ctx.lineWidth = 2;
        ctx.stroke();

        // Packet core dot
        ctx.beginPath();
        ctx.arc(x, y, 2.4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, 1)`;
        ctx.fill();
      });

      // Subtle crimson radar origin ticks
      ctx.strokeStyle = `rgba(${crimson}, ${isDark ? 0.45 : 0.35})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx - 8, cy);
      ctx.lineTo(cx - 3, cy);
      ctx.moveTo(cx + 3, cy);
      ctx.lineTo(cx + 8, cy);
      ctx.moveTo(cx, cy - 8);
      ctx.lineTo(cx, cy - 3);
      ctx.moveTo(cx, cy + 3);
      ctx.lineTo(cx, cy + 8);
      ctx.stroke();

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [activePillar.id, coords, layoutMode, prefersReducedMotion, theme]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    const ry = ((px - 50) / 50) * 4.5;
    const rx = -((py - 50) / 50) * 4.5;
    setTilt({ rx, ry, px, py, hovering: true });
  };

  const handleSelectPillar = (id: string, source: 'click' | 'hover' = 'click') => {
    setAutoCycle(false);
    if (id !== activePillarId) {
      if (source === 'hover') {
        cyberAudio.playHover();
      } else {
        cyberAudio.playInspect();
      }
    } else if (source === 'click') {
      cyberAudio.playInspect();
    }
    setActivePillarId(id);
  };

  const activeCoord = coords[activePillar.id] ?? { x: 230, y: 155 };

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0, px: 50, py: 50, hovering: false })}
      className="cyber-cut relative lg:col-span-6 flex flex-col overflow-hidden border border-slate-300/90 dark:border-[#00F0FF]/25 bg-white/88 dark:bg-[#0D1018]/85 backdrop-blur-xs p-5 sm:p-6 transition-colors duration-200 hover:border-[#007A8C]/60 dark:hover:border-[#00F0FF]/55 shadow-sm dark:shadow-[0_0_32px_rgba(0,240,255,0.06)]"
    >
      {/* Dynamic pointer-tracked neon rim glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: tilt.hovering ? 1 : 0,
          background:
            theme === 'dark'
              ? `radial-gradient(380px circle at ${tilt.px}% ${tilt.py}%, rgba(0, 240, 255, 0.13), transparent 65%)`
              : `radial-gradient(380px circle at ${tilt.px}% ${tilt.py}%, rgba(0, 122, 140, 0.09), transparent 65%)`,
        }}
      />

      {/* Top Header & Functional Mode Controls */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800/90">
        <div>
          <p className="font-mono text-[11px] font-medium text-[#007A8C] dark:text-[#00F0FF]">
            Interactive Topology · 6 Fields
          </p>
          <h2 className="font-display text-lg font-bold tracking-wide text-slate-950 dark:text-slate-50">
            Core Technical Architecture
          </h2>
        </div>

        <div className="flex items-center gap-1.5">
          {/* Orbital / Layered Real View Switcher */}
          <div
            role="group"
            aria-label="Architecture map layout mode"
            className="inline-flex items-center rounded-sm border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-[#131824] p-0.5"
          >
            <button
              type="button"
              onClick={() => setLayoutMode('orbital')}
              aria-pressed={layoutMode === 'orbital'}
              className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] font-mono font-medium transition-colors cursor-pointer ${
                layoutMode === 'orbital'
                  ? 'bg-[#FCEE0A] text-[#08090D]'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100'
              }`}
            >
              <Radar className="h-3 w-3" />
              <span>Orbital</span>
            </button>
            <button
              type="button"
              onClick={() => setLayoutMode('layered')}
              aria-pressed={layoutMode === 'layered'}
              className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] font-mono font-medium transition-colors cursor-pointer ${
                layoutMode === 'layered'
                  ? 'bg-[#FCEE0A] text-[#08090D]'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100'
              }`}
            >
              <Layers className="h-3 w-3" />
              <span>Layered</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setAutoCycle((prev) => !prev)}
            aria-pressed={autoCycle}
            className="cyber-btn-secondary inline-flex items-center gap-1 border border-slate-300 dark:border-[#00F0FF]/35 bg-white dark:bg-[#131824] px-2.5 py-1 text-[11px] text-slate-700 dark:text-[#00F0FF] hover:border-[#007A8C] dark:hover:border-[#FCEE0A] dark:hover:text-[#FCEE0A] cursor-pointer"
          >
            {autoCycle ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            <span>{autoCycle ? 'Pause' : 'Tour'}</span>
          </button>
        </div>
      </div>

      {/* High-Fi Tactical Viewport (3D Subtle Tilt + Live Canvas + Interactive Vector Nodes) */}
      <div
        className="relative z-10 my-4 overflow-hidden border border-slate-200 dark:border-[#00F0FF]/20 bg-[#EDF1F7] dark:bg-[#07090F]"
        style={{ perspective: '900px' }}
      >
        <div
          className="relative w-full aspect-[460/310] transition-transform duration-200 ease-out"
          style={{
            transform:
              prefersReducedMotion || !tilt.hovering
                ? 'none'
                : `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          }}
        >
          {/* Tactical Corner Brackets */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-2 top-2 h-3 w-3 border-l-2 border-t-2 border-[#007A8C] dark:border-[#00F0FF]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-2 top-2 h-3 w-3 border-r-2 border-t-2 border-[#007A8C] dark:border-[#00F0FF]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-2 bottom-2 h-3 w-3 border-l-2 border-b-2 border-[#007A8C] dark:border-[#FCEE0A]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-2 bottom-2 h-3 w-3 border-r-2 border-b-2 border-[#007A8C] dark:border-[#FCEE0A]"
          />

          {/* Live 60fps Canvas Layer (Radar Sweep + Flowing Signal Packets) */}
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          />

          {/* Interactive Vector Architecture Layer */}
          <svg
            viewBox="0 0 460 310"
            className="relative z-10 h-full w-full select-none"
            role="img"
            aria-label="Interactive high-fidelity architecture map of Ravaha's six Computer Science and Cybersecurity fields"
          >
            <defs>
              <pattern id="cyber-map-grid" width="23" height="23" patternUnits="userSpaceOnUse">
                <path
                  d="M 23 0 L 0 0 0 23"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.5"
                  className="text-slate-300/70 dark:text-[#00F0FF]/10"
                />
              </pattern>
            </defs>
            <rect width="460" height="310" fill="url(#cyber-map-grid)" />

            {/* Real Inter-Domain Dependency Conduits */}
            {DOMAIN_LINKS.map(([a, b]) => {
              const ca = coords[a];
              const cb = coords[b];
              if (!ca || !cb) return null;
              const isHot = a === activePillar.id || b === activePillar.id;
              return (
                <line
                  key={`${a}-${b}`}
                  x1={ca.x}
                  y1={ca.y}
                  x2={cb.x}
                  y2={cb.y}
                  stroke="currentColor"
                  strokeWidth={isHot ? '1.6' : '0.85'}
                  strokeDasharray={isHot ? undefined : '3 5'}
                  className={
                    isHot
                      ? 'text-[#007A8C] dark:text-[#00F0FF] transition-all duration-200'
                      : 'text-slate-300 dark:text-slate-700/80 transition-all duration-200'
                  }
                />
              );
            })}

            {/* Core-to-Node Signal Bus Lines */}
            {FOCUS_PILLARS.map((pillar) => {
              const pos = coords[pillar.id];
              if (!pos) return null;
              const isActive = pillar.id === activePillar.id;
              return (
                <line
                  key={`core-${pillar.id}`}
                  x1="230"
                  y1="155"
                  x2={pos.x}
                  y2={pos.y}
                  stroke="currentColor"
                  strokeWidth={isActive ? '2.2' : '1'}
                  className={
                    isActive
                      ? 'text-[#0C0F17] dark:text-[#FCEE0A] transition-all duration-200'
                      : 'text-slate-300/70 dark:text-[#00F0FF]/18 transition-all duration-200'
                  }
                />
              );
            })}

            {/* Central BSCS Core Hub (Orbital Mode) */}
            {layoutMode === 'orbital' && (
              <g transform="translate(230, 155)">
                <circle
                  r="34"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeDasharray="6 4"
                  className="text-[#007A8C]/50 dark:text-[#00F0FF]/50 animate-spin-slow"
                />
                <polygon
                  points="0,-26 23,-13 23,13 0,26 -23,13 -23,-13"
                  className="fill-white dark:fill-[#111623] stroke-[#007A8C] dark:stroke-[#00F0FF]"
                  strokeWidth="1.5"
                />
                <text
                  x="0"
                  y="-2"
                  textAnchor="middle"
                  className="fill-slate-950 dark:fill-[#F4F6FA] text-[10px] font-bold"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  BSCS CORE
                </text>
                <text
                  x="0"
                  y="10"
                  textAnchor="middle"
                  className="fill-[#007A8C] dark:fill-[#FCEE0A] text-[8px] font-semibold"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  MAJU 2028
                </text>
              </g>
            )}

            {/* Animated Precision Lock-On Reticle tracking the active node */}
            <motion.g
              animate={{ x: activeCoord.x, y: activeCoord.y }}
              transition={{ type: 'spring', stiffness: 280, damping: 26 }}
              className="pointer-events-none"
            >
              <circle
                r="26"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeDasharray="10 6 4 6"
                className="text-[#D61F58] dark:text-[#FF2A6D] animate-spin-reverse-slow"
              />
            </motion.g>

            {/* 6 Interactive Chamfered Domain Nodes */}
            {FOCUS_PILLARS.map((pillar) => {
              const pos = coords[pillar.id];
              if (!pos) return null;
              const isActive = pillar.id === activePillar.id;
              const isLinked = connectedIds.has(pillar.id);

              return (
                <motion.g
                  key={pillar.id}
                  animate={{ x: pos.x, y: pos.y }}
                  transition={{ type: 'spring', stiffness: 240, damping: 24 }}
                  onClick={() => handleSelectPillar(pillar.id, 'click')}
                  onMouseEnter={() => handleSelectPillar(pillar.id, 'hover')}
                  data-custom-audio="true"
                  role="button"
                  tabIndex={0}
                  aria-label={`Inspect ${pillar.label}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelectPillar(pillar.id, 'click');
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  {/* Chamfered tactical plate */}
                  <polygon
                    points="-60,-18 -51,-24 60,-24 60,18 51,24 -60,24"
                    strokeWidth={isActive ? '1.8' : isLinked ? '1.3' : '1'}
                    className={`transition-colors duration-150 ${
                      isActive
                        ? 'fill-[#FCEE0A] stroke-[#08090D] dark:stroke-[#FCEE0A]'
                        : isLinked
                          ? 'fill-white dark:fill-[#131B2A] stroke-[#007A8C] dark:stroke-[#00F0FF]'
                          : 'fill-white/95 dark:fill-[#10141F] stroke-slate-300 dark:stroke-slate-700 hover:stroke-[#007A8C] dark:hover:stroke-[#00F0FF]'
                    }`}
                  />

                  {/* Left Icon Housing */}
                  <g transform="translate(-41, 0)">
                    <DomainGlyph id={pillar.id} active={isActive} />
                  </g>

                  {/* Node Index */}
                  <text
                    x="-24"
                    y="-6"
                    className={`text-[8px] font-semibold ${
                      isActive
                        ? 'fill-[#08090D]/75'
                        : isLinked
                          ? 'fill-[#007A8C] dark:fill-[#00F0FF]'
                          : 'fill-slate-400 dark:fill-slate-500'
                    }`}
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {pillar.index}
                    {isLinked ? ' · LINKED' : ''}
                  </text>

                  {/* Node Short Title */}
                  <text
                    x="-24"
                    y="10"
                    className={`text-[11px] font-bold ${
                      isActive
                        ? 'fill-[#08090D]'
                        : 'fill-slate-900 dark:fill-slate-100'
                    }`}
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {pillar.shortLabel}
                  </text>
                </motion.g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* 6-Field Chamfered Selector Grid */}
      <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 gap-2">
        {FOCUS_PILLARS.map((pillar) => {
          const isActive = pillar.id === activePillar.id;
          return (
            <button
              key={pillar.id}
              type="button"
              data-custom-audio="true"
              onClick={() => handleSelectPillar(pillar.id, 'click')}
              className={`cyber-cut-sm flex items-center justify-between gap-1.5 px-3 py-2 text-left text-xs font-display font-semibold tracking-wide transition-all duration-150 cursor-pointer ${
                isActive
                  ? 'bg-[#FCEE0A] text-[#08090D]'
                  : 'bg-slate-100 dark:bg-[#141926] text-slate-700 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-[#1B2233] hover:text-slate-950 dark:hover:text-[#00F0FF]'
              }`}
            >
              <span className="truncate">{pillar.shortLabel}</span>
              <span
                className={`font-mono text-[10px] shrink-0 ${
                  isActive ? 'text-[#08090D]/75' : 'text-slate-400 dark:text-slate-500'
                }`}
              >
                {pillar.index}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Domain Tactical Dossier */}
      <div className="relative z-10 mt-4 pt-4 border-t border-slate-200 dark:border-slate-800/90 flex-1 flex flex-col justify-between min-h-[118px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePillar.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-1 flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-base font-bold tracking-wide text-slate-950 dark:text-slate-50">
                  {activePillar.index}. {activePillar.label}
                </h3>
                <button
                  type="button"
                  onClick={() => onNavigate(activePillar.targetSection)}
                  className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[#007A8C] dark:text-[#00F0FF] hover:text-[#08090D] dark:hover:text-[#FCEE0A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>View related</span>
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300/90">
                {activePillar.shortDesc}
              </p>
            </div>
            <div className="mt-3 space-y-1 text-xs text-slate-500 dark:text-slate-400">
              <p className="font-mono text-[11px] font-medium text-[#007A8C] dark:text-[#FCEE0A]">
                {activePillar.tools.join(' · ')}
              </p>
              <p className="truncate">Applied in: {activePillar.evidence}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
