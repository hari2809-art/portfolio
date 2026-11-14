import React, { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

interface ColorRGB {
  r: number;
  g: number;
  b: number;
}

interface ParticlePalette {
  dark: ColorRGB;
  light: ColorRGB;
}

// Curated palettes for Blue, Indigo, Violet, and Sky
const PALETTES: ParticlePalette[] = [
  {
    dark: { r: 99, g: 102, b: 241 }, // Indigo
    light: { r: 99, g: 102, b: 241 },
  },
  {
    dark: { r: 139, g: 92, b: 246 }, // Violet
    light: { r: 167, g: 139, b: 250 }, // Lavender
  },
  {
    dark: { r: 59, g: 130, b: 246 }, // Blue
    light: { r: 96, g: 165, b: 250 }, // Soft Blue
  },
  {
    dark: { r: 56, g: 189, b: 248 }, // Cyan/Sky
    light: { r: 125, g: 211, b: 252 }, // Pale Sky
  },
];

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  paletteIndex: number;
  baseAlphaDark: number;
  baseAlphaLight: number;
  hasGlow: boolean;
  glowStrength: number;
}

export const ParticleBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();

  // Store the target theme state in a ref so the animation loop doesn't re-create
  const themeRef = useRef<'dark' | 'light'>(theme);
  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Mouse tracking state
    const mouse = {
      x: -1000,
      y: -1000,
      targetX: -1000,
      targetY: -1000,
      active: false,
      radius: 120,
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
      mouse.targetX = -1000;
      mouse.targetY = -1000;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave, { passive: true });

    // Responsive particle count calculation
    const getParticleCount = (w: number, h: number) => {
      const area = w * h;
      if (w < 768) {
        return Math.min(30, Math.max(18, Math.floor(area / 35000)));
      }
      return Math.min(65, Math.max(35, Math.floor(area / 24000)));
    };

    let particles: Particle[] = [];

    const createParticle = (w: number, h: number): Particle => {
      const radius = Math.random() * 1.5 + 1.1; // 1.1px to 2.6px
      const isGlowing = Math.random() < 0.32; // ~32% have soft glow in dark mode
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius,
        paletteIndex: Math.floor(Math.random() * PALETTES.length),
        baseAlphaDark: Math.random() * 0.35 + 0.45, // 0.45 - 0.8 in dark mode
        baseAlphaLight: Math.random() * 0.25 + 0.35, // 0.35 - 0.6 in light mode (subtle & clean)
        hasGlow: isGlowing,
        glowStrength: Math.random() * 6 + 6,
      };
    };

    const initParticles = (w: number, h: number) => {
      const count = getParticleCount(w, h);
      particles = [];
      for (let i = 0; i < count; i++) {
        particles.push(createParticle(w, h));
      }
    };

    initParticles(width, height);

    const handleResize = () => {
      if (!canvas) return;
      const prevW = width;
      const prevH = height;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;

      // Re-scale positions proportionally so particles don't clump
      if (prevW > 0 && prevH > 0) {
        const scaleX = width / prevW;
        const scaleY = height / prevH;
        particles.forEach((p) => {
          p.x *= scaleX;
          p.y *= scaleY;
        });
      }

      // Adjust particle count if screen size changed drastically
      const targetCount = getParticleCount(width, height);
      if (particles.length < targetCount) {
        const toAdd = targetCount - particles.length;
        for (let i = 0; i < toAdd; i++) {
          particles.push(createParticle(width, height));
        }
      } else if (particles.length > targetCount) {
        particles.splice(targetCount);
      }
    };

    window.addEventListener('resize', handleResize);

    // Smooth Theme Interpolation Factor: 1 = Dark Mode, 0 = Light Mode
    let currentThemeFactor = themeRef.current === 'dark' ? 1.0 : 0.0;
    let lastTime = performance.now();

    const render = (currentTime: number) => {
      const deltaTime = Math.min((currentTime - lastTime) / 1000, 0.1);
      lastTime = currentTime;

      // Smoothly transition theme factor (lerp toward target)
      const targetThemeFactor = themeRef.current === 'dark' ? 1.0 : 0.0;
      currentThemeFactor += (targetThemeFactor - currentThemeFactor) * Math.min(1, deltaTime * 5.0);

      ctx.clearRect(0, 0, width, height);

      const maxDistance = width < 768 ? 85 : 135;
      const maxDistanceSq = maxDistance * maxDistance;

      // Smooth mouse position lerp
      if (mouse.active) {
        mouse.x += (mouse.targetX - mouse.x) * 0.15;
        mouse.y += (mouse.targetY - mouse.y) * 0.15;
      }

      // Connecting line base colors interpolated
      // Dark line: Indigo/violet (99, 102, 241)
      // Light line: Pale slate/indigo (148, 163, 184) to (165, 180, 252)
      const lineR = Math.round(148 + (99 - 148) * currentThemeFactor);
      const lineG = Math.round(163 + (102 - 163) * currentThemeFactor);
      const lineB = Math.round(200 + (241 - 200) * currentThemeFactor);

      // Max line opacity: 0.14 in dark mode, 0.08 in light mode
      const maxLineOpacity = 0.07 + 0.07 * currentThemeFactor;

      // 1. Draw Connecting Lines between particles
      for (let i = 0; i < particles.length; i++) {
        const pi = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const pj = particles[j];
          const dx = pi.x - pj.x;
          const dy = pi.y - pj.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < maxDistanceSq) {
            const dist = Math.sqrt(distSq);
            const lineOpacity = (1 - dist / maxDistance) * maxLineOpacity;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${lineR}, ${lineG}, ${lineB}, ${lineOpacity.toFixed(3)})`;
            ctx.lineWidth = 0.75;
            ctx.moveTo(pi.x, pi.y);
            ctx.lineTo(pj.x, pj.y);
            ctx.stroke();
          }
        }

        // Faint dynamic connection to mouse cursor
        if (mouse.active) {
          const mdx = pi.x - mouse.x;
          const mdy = pi.y - mouse.y;
          const mDistSq = mdx * mdx + mdy * mdy;
          const mouseMaxDist = mouse.radius * 1.1;
          if (mDistSq < mouseMaxDist * mouseMaxDist) {
            const mDist = Math.sqrt(mDistSq);
            const mOpacity = (1 - mDist / mouseMaxDist) * (0.08 + 0.08 * currentThemeFactor);
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${lineR}, ${lineG}, ${lineB}, ${mOpacity.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.moveTo(pi.x, pi.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      // 2. Draw & Update Particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          // Gentle movement drift
          p.x += p.vx * 60 * deltaTime;
          p.y += p.vy * 60 * deltaTime;

          // Gentle mouse evasion / repulsion
          if (mouse.active) {
            const dx = p.x - mouse.x;
            const dy = p.y - mouse.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < mouse.radius && dist > 1) {
              const force = (1 - dist / mouse.radius) * 0.6;
              const angle = Math.atan2(dy, dx);
              p.x += Math.cos(angle) * force * 20 * deltaTime;
              p.y += Math.sin(angle) * force * 20 * deltaTime;
            }
          }

          // Smooth edge wrapping
          const padding = 15;
          if (p.x < -padding) p.x = width + padding;
          else if (p.x > width + padding) p.x = -padding;

          if (p.y < -padding) p.y = height + padding;
          else if (p.y > height + padding) p.y = -padding;
        }

        // Interpolate particle color based on currentThemeFactor
        const pal = PALETTES[p.paletteIndex];
        const r = Math.round(pal.light.r + (pal.dark.r - pal.light.r) * currentThemeFactor);
        const g = Math.round(pal.light.g + (pal.dark.g - pal.light.g) * currentThemeFactor);
        const b = Math.round(pal.light.b + (pal.dark.b - pal.light.b) * currentThemeFactor);

        // Alpha: smooth transition between light mode and dark mode alphas
        const alpha = p.baseAlphaLight + (p.baseAlphaDark - p.baseAlphaLight) * currentThemeFactor;

        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);

        // Soft glow in Dark Mode for selected particles; removed in Light Mode for clean minimal look
        if (p.hasGlow && currentThemeFactor > 0.05) {
          const glowBlur = p.glowStrength * currentThemeFactor;
          ctx.shadowBlur = glowBlur;
          ctx.shadowColor = `rgba(${r}, ${g}, ${b}, ${(alpha * 0.75 * currentThemeFactor).toFixed(2)})`;
        } else {
          ctx.shadowBlur = 0;
        }

        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        ctx.fill();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []); // Run once on mount; theme transition is handled continuously inside the render loop!

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      aria-hidden="true"
    />
  );
};
