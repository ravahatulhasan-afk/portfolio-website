import { useEffect, useRef } from 'react';
import { motion, useAnimationControls, useReducedMotion } from 'motion/react';

interface CyberBackgroundLayerProps {
  theme: 'dark' | 'light';
  sectionIndex: number;
  direction: 1 | -1;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseVx: number;
  baseVy: number;
  radius: number;
  kind: 'primary' | 'accent' | 'crimson';
  phase: number;
}

export function CyberBackgroundLayer({
  theme,
  sectionIndex,
  direction,
}: CyberBackgroundLayerProps) {
  const prefersReducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef(theme);
  const crestControls = useAnimationControls();
  const outerRingControls = useAnimationControls();
  const isFirstMountRef = useRef(true);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  // Trigger a crisp 3D hydraulic depth-glide & telescopic pulse on the centered R emblem when transitioning up or down (no spinning)
  useEffect(() => {
    if (isFirstMountRef.current) {
      isFirstMountRef.current = false;
      return;
    }

    if (sectionIndex === 0) {
      crestControls.start({
        opacity: 0,
        scale: 0.92,
        y: direction < 0 ? 48 : 0,
        transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
      });
      return;
    }

    if (prefersReducedMotion) {
      crestControls.set({ opacity: 0.22, scale: 1, y: 0, rotateX: 0 });
      return;
    }

    const thrustY = direction > 0 ? -54 : 54;
    const pitchX = direction > 0 ? 18 : -18;

    crestControls.start({
      y: [0, thrustY, 0],
      rotateX: [0, pitchX, 0],
      scale: [1, 1.16, 1],
      opacity: [0.22, 0.42, 0.22],
      transition: {
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
      },
    });

    outerRingControls.start({
      scale: [1, 1.22, 0.96, 1],
      opacity: [0.7, 1, 0.85, 0.7],
      transition: {
        duration: 0.68,
        ease: [0.22, 1, 0.36, 1],
      },
    });
  }, [sectionIndex, direction, prefersReducedMotion, crestControls, outerRingControls]);

  // Interactive Theme-Aware Background Particles + Moving Mouse Animations
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const mouse = {
      x: -9999,
      y: -9999,
      smoothX: -9999,
      smoothY: -9999,
      vx: 0,
      vy: 0,
      active: false,
      ringAngle: 0,
    };

    const trail: { x: number; y: number; alpha: number }[] = [];
    let particles: Particle[] = [];

    const initParticles = () => {
      const area = width * height;
      const count = Math.max(38, Math.min(92, Math.floor(area / 17500)));
      particles = Array.from({ length: count }, (_, idx) => {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.16 + Math.random() * 0.28;
        const baseVx = Math.cos(angle) * speed;
        const baseVy = Math.sin(angle) * speed;
        const kind: Particle['kind'] =
          idx % 7 === 0 ? 'accent' : idx % 13 === 0 ? 'crimson' : 'primary';
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: baseVx,
          vy: baseVy,
          baseVx,
          baseVy,
          radius: kind === 'accent' ? 2.1 + Math.random() * 1.1 : 1.2 + Math.random() * 1.4,
          kind,
          phase: Math.random() * Math.PI * 2,
        };
      });
    };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!mouse.active) {
        mouse.smoothX = e.clientX;
        mouse.smoothY = e.clientY;
      }
      mouse.vx = e.clientX - mouse.x;
      mouse.vy = e.clientY - mouse.y;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;

      if (!prefersReducedMotion) {
        trail.push({ x: e.clientX, y: e.clientY, alpha: 0.75 });
        if (trail.length > 18) trail.shift();
      }
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      const isDark = themeRef.current === 'dark';
      const primaryRgb = isDark ? '0, 240, 255' : '0, 122, 140';
      const accentRgb = isDark ? '252, 238, 10' : '180, 110, 0';
      const crimsonRgb = isDark ? '255, 42, 109' : '214, 31, 88';

      // Smoothly lerp the cursor targeting reticle
      if (mouse.active) {
        mouse.smoothX += (mouse.x - mouse.smoothX) * 0.22;
        mouse.smoothY += (mouse.y - mouse.smoothY) * 0.22;
        mouse.ringAngle += 0.025;
      }

      const grazeRadius = 155;
      const linkRadius = 115;

      // Update & draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          // Gentle wave drift back toward base velocity
          p.vx += (p.baseVx - p.vx) * 0.025;
          p.vy += (p.baseVy - p.vy) * 0.025;

          // Mouse grazing interaction: smooth radial repulsion + subtle swirl
          if (mouse.active) {
            const dx = p.x - mouse.smoothX;
            const dy = p.y - mouse.smoothY;
            const distSq = dx * dx + dy * dy;

            if (distSq < grazeRadius * grazeRadius && distSq > 1) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / grazeRadius) * 0.65;
              const nx = dx / dist;
              const ny = dy / dist;

              // Repel outward + gentle orbital swirl
              p.vx += nx * force - ny * force * 0.35;
              p.vy += ny * force + nx * force * 0.35;
            }
          }

          p.x += p.vx;
          p.y += p.vy;

          // Wrap smoothly around edges
          if (p.x < -12) p.x = width + 12;
          else if (p.x > width + 12) p.x = -12;
          if (p.y < -12) p.y = height + 12;
          else if (p.y > height + 12) p.y = -12;
        }

        const rgb =
          p.kind === 'accent' ? accentRgb : p.kind === 'crimson' ? crimsonRgb : primaryRgb;

        const distToMouse = mouse.active
          ? Math.hypot(p.x - mouse.smoothX, p.y - mouse.smoothY)
          : 9999;
        const nearMouse = distToMouse < grazeRadius;
        const boost = nearMouse ? (1 - distToMouse / grazeRadius) * 0.55 : 0;
        const pulse = 0.78 + Math.sin(time * 0.002 + p.phase) * 0.22;
        const alpha = Math.min(0.92, (isDark ? 0.38 : 0.32) * pulse + boost);

        // Draw glowing filament from grazed particle to cursor
        if (nearMouse) {
          const lineAlpha = (1 - distToMouse / grazeRadius) * (isDark ? 0.42 : 0.32);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.smoothX, mouse.smoothY);
          ctx.strokeStyle = `rgba(${p.kind === 'accent' ? accentRgb : primaryRgb}, ${lineAlpha})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }

        // Connect neighboring particles into a living cyber mesh
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < linkRadius * linkRadius) {
            const d = Math.sqrt(dSq);
            const connAlpha = (1 - d / linkRadius) * (isDark ? 0.14 : 0.12);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${primaryRgb}, ${connAlpha})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }

        // Draw particle node
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius + boost * 1.4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
        ctx.fill();
      }

      // Draw moving mouse ribbon trail + futuristic targeting reticle
      if (!prefersReducedMotion) {
        for (let i = trail.length - 1; i >= 0; i--) {
          trail[i].alpha *= 0.86;
          if (trail[i].alpha < 0.03) {
            trail.splice(i, 1);
          }
        }

        if (trail.length > 1) {
          for (let i = 1; i < trail.length; i++) {
            const prev = trail[i - 1];
            const curr = trail[i];
            ctx.beginPath();
            ctx.moveTo(prev.x, prev.y);
            ctx.lineTo(curr.x, curr.y);
            ctx.strokeStyle = `rgba(${accentRgb}, ${curr.alpha * (isDark ? 0.55 : 0.45)})`;
            ctx.lineWidth = 1.6 * curr.alpha;
            ctx.stroke();
          }
        }

        if (mouse.active) {
          const mx = mouse.smoothX;
          const my = mouse.smoothY;

          // Subtle ambient cursor spotlight
          const glow = ctx.createRadialGradient(mx, my, 2, mx, my, 120);
          glow.addColorStop(0, `rgba(${primaryRgb}, ${isDark ? 0.12 : 0.09})`);
          glow.addColorStop(0.5, `rgba(${accentRgb}, ${isDark ? 0.04 : 0.03})`);
          glow.addColorStop(1, `rgba(${primaryRgb}, 0)`);
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(mx, my, 120, 0, Math.PI * 2);
          ctx.fill();

          // Rotating segmented HUD ring around cursor
          ctx.save();
          ctx.translate(mx, my);
          ctx.rotate(mouse.ringAngle);
          ctx.strokeStyle = `rgba(${primaryRgb}, ${isDark ? 0.48 : 0.4})`;
          ctx.lineWidth = 1.1;
          ctx.setLineDash([7, 7]);
          ctx.beginPath();
          ctx.arc(0, 0, 16, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);

          // Inner yellow micro-ticks
          ctx.strokeStyle = `rgba(${accentRgb}, ${isDark ? 0.7 : 0.6})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(-6, 0);
          ctx.lineTo(-2.5, 0);
          ctx.moveTo(2.5, 0);
          ctx.lineTo(6, 0);
          ctx.moveTo(0, -6);
          ctx.lineTo(0, -2.5);
          ctx.moveTo(0, 2.5);
          ctx.lineTo(0, 6);
          ctx.stroke();
          ctx.restore();
        }
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    if (prefersReducedMotion) {
      render(0);
    } else {
      rafId = window.requestAnimationFrame(render);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [prefersReducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Animated Theme-Aware Particles & Moving Mouse Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Centered Translucent Futuristic R Emblem: Static while reading, depth-glides & pulses on up/down transitions */}
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{ perspective: '950px' }}
      >
        <motion.div
          animate={crestControls}
          initial={{ opacity: sectionIndex === 0 ? 0 : 0.22, scale: 1, rotateX: 0, y: 0 }}
          className="relative flex items-center justify-center text-[#007A8C] dark:text-[#00F0FF] dark:drop-shadow-[0_0_24px_rgba(0,240,255,0.28)]"
        >
          {/* Outer Telescopic Tactical Ring (expands/pulses on transition, never spins) */}
          <motion.svg
            animate={outerRingControls}
            initial={{ scale: 1, opacity: 0.7 }}
            viewBox="0 0 360 360"
            className="h-[320px] w-[320px] sm:h-[430px] sm:w-[430px]"
          >
            <circle
              cx="180"
              cy="180"
              r="168"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeDasharray="16 10 4 10"
            />
            <circle
              cx="180"
              cy="180"
              r="146"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.1"
              strokeDasharray="3 8"
            />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <line
                key={deg}
                x1="180"
                y1="6"
                x2="180"
                y2="22"
                stroke="currentColor"
                strokeWidth="1.8"
                transform={`rotate(${deg} 180 180)`}
              />
            ))}
          </motion.svg>

          {/* Inner Geometric Cyberpunk 'R' Monogram Crest */}
          <svg
            viewBox="0 0 240 240"
            className="absolute h-[205px] w-[205px] sm:h-[275px] sm:w-[275px]"
          >
            {/* Outer Chamfered Octagon */}
            <polygon
              points="72,14 168,14 226,72 226,168 168,226 72,226 14,168 14,72"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
            />
            {/* Inner Hexagonal Core Frame */}
            <polygon
              points="120,34 194,77 194,163 120,206 46,163 46,77"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              className="text-[#0C0F17] dark:text-[#FCEE0A]"
            />
            {/* Circuit Conduit Crosshairs */}
            <path
              d="M 120 14 V 46 M 120 194 V 226 M 14 120 H 46 M 194 120 H 226"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            />
            {/* Stylized Bold Geometric 'R' Architectural Monogram */}
            <path
              d="M 86 156 V 84 H 126 L 146 102 V 116 L 128 126 H 86 M 120 126 L 152 156"
              fill="none"
              stroke="currentColor"
              strokeWidth="8.5"
              strokeLinecap="square"
              strokeLinejoin="miter"
              className="text-[#0C0F17] dark:text-[#FCEE0A]"
            />
            {/* Accent Circuit Nodes */}
            <circle cx="86" cy="84" r="5" fill="currentColor" />
            <circle cx="152" cy="156" r="5" className="fill-[#D61F58] dark:fill-[#FF2A6D]" />
            <circle cx="120" cy="34" r="4.2" fill="currentColor" />
            <circle cx="120" cy="206" r="4.2" fill="currentColor" />
          </svg>
        </motion.div>
      </div>
    </div>
  );
}
