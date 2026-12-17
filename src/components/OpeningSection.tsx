import { type KeyboardEvent, type MouseEvent, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PROFILE } from '../data/portfolio';
import { cyberAudio } from '../utils/cyberAudio';

interface OpeningSectionProps {
  theme: 'dark' | 'light';
}

// 7 Distinct Bright & Light Luminous Colors
const BRIGHT_LIGHT_COLORS = [
  { name: 'Electric Yellow', hex: '#FFF04D', glow: 'rgba(255, 240, 77, 0.55)' },
  { name: 'Ice Cyan', hex: '#67E8F9', glow: 'rgba(103, 232, 249, 0.55)' },
  { name: 'Neon Rose', hex: '#FF7AC6', glow: 'rgba(255, 122, 198, 0.55)' },
  { name: 'Luminous Mint', hex: '#6EE7B7', glow: 'rgba(110, 231, 183, 0.55)' },
  { name: 'Light Lavender', hex: '#C4B5FD', glow: 'rgba(196, 181, 253, 0.55)' },
  { name: 'Radiant Coral', hex: '#FFAE5C', glow: 'rgba(255, 174, 92, 0.55)' },
  { name: 'Sky Azure', hex: '#7DD3FC', glow: 'rgba(125, 211, 252, 0.55)' },
] as const;

export function OpeningSection({ theme }: OpeningSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const isDark = theme === 'dark';

  const [modeIndex, setModeIndex] = useState(0);
  const [pulseKey, setPulseKey] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, hovering: false });

  const pick = (offset: number) =>
    BRIGHT_LIGHT_COLORS[(modeIndex + offset) % BRIGHT_LIGHT_COLORS.length];

  const rColor = pick(0);
  const outerRingColor = pick(1);
  const innerRingColor = pick(2);
  const octagonColor = pick(3);
  const hexColor = pick(4);
  const conduitColor = pick(5);
  const nodeColor = pick(6);

  const shieldFill = isDark ? '#0A0E19' : '#101729';
  const coreFill = isDark ? '#11182B' : '#17223B';

  const handleCrestMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const py = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setTilt({
      rx: -py * 13,
      ry: px * 13,
      hovering: true,
    });
  };

  const handleCrestActivate = () => {
    cyberAudio.playInspect();
    setModeIndex((prev) => (prev + 1) % BRIGHT_LIGHT_COLORS.length);
    setPulseKey((prev) => prev + 1);
  };

  const handleCrestKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleCrestActivate();
    }
  };

  return (
    <section
      id="opening"
      aria-label="Title Page"
      className="relative flex min-h-full w-full flex-col items-center justify-center px-4 py-10 sm:px-8"
    >
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center text-center">
        {/* Interactive, Animated, 7-Color Bright & Light Cyberpunk R Crest Logo */}
        <div
          style={{ perspective: '1000px' }}
          className="relative flex items-center justify-center"
        >
          {/* Expanding Energy Shockwave Ring on Click */}
          <AnimatePresence>
            {pulseKey > 0 && !prefersReducedMotion && (
              <motion.div
                key={`shockwave-${pulseKey}`}
                initial={{ scale: 0.85, opacity: 0.92 }}
                animate={{ scale: 1.72, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                aria-hidden="true"
                className="pointer-events-none absolute h-[240px] w-[240px] sm:h-[310px] sm:w-[310px] rounded-full border-2"
                style={{ borderColor: rColor.hex }}
              />
            )}
          </AnimatePresence>

          <motion.div
            role="button"
            tabIndex={0}
            data-custom-audio="true"
            aria-label={`Interactive Ravaha-tul-Hasan R Crest Logo (${rColor.name}). Click to cycle bright color layers.`}
            onMouseMove={handleCrestMove}
            onMouseEnter={() => {
              cyberAudio.playHover();
              setTilt((prev) => ({ ...prev, hovering: true }));
            }}
            onMouseLeave={() => setTilt({ rx: 0, ry: 0, hovering: false })}
            onClick={handleCrestActivate}
            onKeyDown={handleCrestKeyDown}
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9, y: 18 }}
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : {
                    opacity: 1,
                    scale: tilt.hovering ? 1.06 : 1,
                    y: [0, -7, 0],
                    rotateX: tilt.rx,
                    rotateY: tilt.ry,
                  }
            }
            whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
            transition={{
              opacity: { duration: 0.45 },
              y: { duration: 4.4, repeat: Infinity, ease: 'easeInOut' },
              rotateX: { type: 'spring', stiffness: 260, damping: 20 },
              rotateY: { type: 'spring', stiffness: 260, damping: 20 },
              scale: { type: 'spring', stiffness: 320, damping: 22 },
            }}
            className="relative flex items-center justify-center cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#67E8F9]"
          >
            {/* Outer Breathing Tactical Ring (Bright/Light Multi-Color, 100% Opaque) */}
            <motion.svg
              viewBox="0 0 360 360"
              animate={
                prefersReducedMotion
                  ? undefined
                  : { scale: tilt.hovering ? [1.03, 1.07, 1.03] : [1, 1.035, 1] }
              }
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              className="h-[268px] w-[268px] sm:h-[348px] sm:w-[348px] transition-all duration-300"
              style={{
                filter: isDark
                  ? `drop-shadow(0 0 24px ${outerRingColor.glow})`
                  : `drop-shadow(0 10px 22px rgba(15, 23, 42, 0.22))`,
              }}
              aria-hidden="true"
            >
              <circle
                cx="180"
                cy="180"
                r="168"
                fill="none"
                stroke={outerRingColor.hex}
                strokeWidth="2.8"
                strokeDasharray="24 10 6 10"
              />
              <circle
                cx="180"
                cy="180"
                r="146"
                fill="none"
                stroke={innerRingColor.hex}
                strokeWidth="2.2"
                strokeDasharray="4 8"
              />
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                <line
                  key={deg}
                  x1="180"
                  y1="5"
                  x2="180"
                  y2="24"
                  stroke={deg % 90 === 0 ? innerRingColor.hex : outerRingColor.hex}
                  strokeWidth="3"
                  transform={`rotate(${deg} 180 180)`}
                />
              ))}
            </motion.svg>

            {/* Inner Geometric 'R' Monogram Crest — 7 Bright & Light Colors */}
            <motion.svg
              viewBox="0 0 240 240"
              key={`crest-pop-${pulseKey}`}
              initial={pulseKey > 0 && !prefersReducedMotion ? { scale: 0.92 } : false}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 420, damping: 18 }}
              className="absolute h-[182px] w-[182px] sm:h-[234px] sm:w-[234px] transition-all duration-300"
              style={{
                filter: isDark
                  ? `drop-shadow(0 0 30px ${rColor.glow})`
                  : `drop-shadow(0 14px 28px rgba(15, 23, 42, 0.28))`,
              }}
              aria-hidden="true"
            >
              {/* Solid 100% Opaque Chamfered Octagon Shield Base */}
              <polygon
                points="72,14 168,14 226,72 226,168 168,226 72,226 14,168 14,72"
                fill={shieldFill}
                stroke={octagonColor.hex}
                strokeWidth="4"
              />

              {/* Solid Inner Hexagonal Core Plate */}
              <polygon
                points="120,34 194,77 194,163 120,206 46,163 46,77"
                fill={coreFill}
                stroke={hexColor.hex}
                strokeWidth="3"
              />

              {/* Circuit Conduit Crosshairs */}
              <path
                d="M 120 14 V 46 M 120 194 V 226 M 14 120 H 46 M 194 120 H 226"
                fill="none"
                stroke={conduitColor.hex}
                strokeWidth="3.2"
              />

              {/* Full-Brightness Geometric 'R' Architectural Monogram */}
              <path
                d="M 86 156 V 84 H 126 L 146 102 V 116 L 128 126 H 86 M 120 126 L 152 156"
                fill="none"
                stroke={rColor.hex}
                strokeWidth="10.5"
                strokeLinecap="square"
                strokeLinejoin="miter"
              />

              {/* Animated Bright Accent Circuit Terminal Nodes */}
              <motion.circle
                cx="86"
                cy="84"
                r="6.2"
                fill={nodeColor.hex}
                animate={prefersReducedMotion ? undefined : { r: [5.5, 7.2, 5.5] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.circle
                cx="152"
                cy="156"
                r="6.2"
                fill={innerRingColor.hex}
                animate={prefersReducedMotion ? undefined : { r: [5.5, 7.2, 5.5] }}
                transition={{ duration: 2.2, delay: 0.7, repeat: Infinity, ease: 'easeInOut' }}
              />
              <circle cx="120" cy="34" r="5" fill={conduitColor.hex} />
              <circle cx="120" cy="206" r="5" fill={hexColor.hex} />
            </motion.svg>
          </motion.div>
        </div>

        {/* Cyberpunk Font & Vibrant Neon Gradient Name + Exact-Width Underline */}
        <div className="mt-8 inline-flex flex-col items-stretch">
          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className={`font-cyber whitespace-nowrap text-[clamp(1.2rem,4.2vw,3.55rem)] font-black uppercase leading-tight tracking-[0.07em] sm:tracking-[0.09em] bg-clip-text text-transparent ${
              isDark
                ? 'bg-gradient-to-r from-[#FCEE0A] via-[#00F0FF] to-[#FF2A6D] drop-shadow-[0_0_22px_rgba(0,240,255,0.4)]'
                : 'bg-gradient-to-r from-[#006B7A] via-[#007A8C] to-[#D61F58] drop-shadow-[0_6px_18px_rgba(0,122,140,0.22)]'
            }`}
          >
            {PROFILE.fullName}
          </motion.h1>

          {/* Exact-Width Neon Accent Underline */}
          <motion.div
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
            className="mt-3 h-[3px] w-full origin-center bg-gradient-to-r from-[#FCEE0A] via-[#00F0FF] to-[#FF2A6D] dark:shadow-[0_0_12px_rgba(0,240,255,0.45)]"
          />
        </div>
      </div>
    </section>
  );
}
