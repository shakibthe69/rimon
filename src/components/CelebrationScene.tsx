import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Heart, Sparkles } from 'lucide-react';
import { OrnateFrameCorners, RoyalCrest } from './illustrations/RoyalOrnaments';

interface CelebrationSceneProps {
  onContinueToFuture: () => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  size: number;
  color: string;
  kind: 'spark' | 'confetti' | 'heart' | 'petal';
  rotation: number;
  rotSpeed: number;
}

const COLORS = ['#F6E297', '#D4AF37', '#FFF5CC', '#E84B6E', '#C42544', '#F5E6C8'];

function drawHeart(ctx: CanvasRenderingContext2D, size: number) {
  ctx.beginPath();
  ctx.moveTo(0, size * 0.35);
  ctx.bezierCurveTo(-size, -size * 0.35, -size * 0.55, -size, 0, -size * 0.35);
  ctx.bezierCurveTo(size * 0.55, -size, size, -size * 0.35, 0, size * 0.35);
  ctx.closePath();
  ctx.fill();
}

export function CelebrationScene({ onContinueToFuture }: CelebrationSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    let rafId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const particles: Particle[] = [];
    const maxParticles = window.innerWidth < 768 ? 150 : 280;

    const spawnFirework = (cx: number, cy: number) => {
      const count = window.innerWidth < 768 ? 28 : 44;
      const baseColor = COLORS[Math.floor(Math.random() * COLORS.length)];
      for (let i = 0; i < count; i++) {
        if (particles.length >= maxParticles) break;
        const angle = (i / count) * Math.PI * 2 + Math.random() * 0.2;
        const speed = 1.8 + Math.random() * 4.2;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.01 + Math.random() * 0.012,
          size: i % 5 === 0 ? 7 + Math.random() * 4 : 2.5 + Math.random() * 2.5,
          color: i % 2 === 0 ? baseColor : COLORS[Math.floor(Math.random() * COLORS.length)],
          kind: i % 5 === 0 ? 'heart' : 'spark',
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.08,
        });
      }
    };

    const spawnRain = () => {
      if (particles.length >= maxParticles) return;
      const isPetal = Math.random() < 0.45;
      particles.push({
        x: Math.random() * width,
        y: -20,
        vx: (Math.random() - 0.5) * 1.4,
        vy: 1.5 + Math.random() * 2.2,
        alpha: 0.9,
        decay: 0.0022,
        size: isPetal ? 7 + Math.random() * 5 : 5 + Math.random() * 4,
        color: isPetal
          ? Math.random() < 0.5
            ? '#B81D3B'
            : '#8B0000'
          : Math.random() < 0.65
            ? '#D4AF37'
            : '#F6E297',
        kind: isPetal ? 'petal' : 'confetti',
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.09,
      });
    };

    // Opening firework volley
    spawnFirework(width * 0.25, height * 0.28);
    spawnFirework(width * 0.75, height * 0.24);
    spawnFirework(width * 0.5, height * 0.2);

    const fireworkTimer = window.setInterval(() => {
      spawnFirework(
        width * (0.15 + Math.random() * 0.7),
        height * (0.14 + Math.random() * 0.36),
      );
    }, 1500);

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      if (Math.random() < 0.55) spawnRain();

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.rotSpeed;
        p.alpha -= p.decay;

        if (p.kind === 'spark' || p.kind === 'heart') {
          p.vx *= 0.98;
          p.vy = p.vy * 0.98 + 0.045;
        } else {
          p.vx += Math.sin(p.y * 0.015) * 0.025;
        }

        if (p.alpha <= 0.02 || p.y > height + 40) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;

        if (p.kind === 'spark') {
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 'heart') {
          drawHeart(ctx, p.size);
        } else if (p.kind === 'petal') {
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 0.65, p.size, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-p.size * 0.6, -p.size * 0.3, p.size * 1.2, p.size * 0.6);
        }

        ctx.restore();
      }

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.clearInterval(fireworkTimer);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.85 }}
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-4 py-16 sm:px-8"
    >
      {/* Fireworks, heart particles, rose rain, golden confetti canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-10"
        aria-hidden="true"
      />

      <motion.div
        initial={{ scale: 0.88, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 100, damping: 16, delay: 0.15 }}
        className="royal-glass relative z-20 mx-auto w-full max-w-3xl rounded-3xl border-2 border-gold/65 px-6 py-12 text-center shadow-gold-strong sm:px-14 sm:py-16"
      >
        <OrnateFrameCorners />

        <div className="mb-4 flex flex-col items-center gap-3">
          <RoyalCrest className="h-12 w-16 drop-shadow-[0_0_20px_rgba(243,220,134,0.85)]" />

          {/* Glowing pulsing heart emblem */}
          <motion.div
            animate={{ scale: [1, 1.16, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-20 w-20 items-center justify-center rounded-full border border-gold/60 bg-burgundy/75 shadow-[0_0_45px_rgba(232,75,110,0.55),0_0_25px_rgba(212,175,55,0.45)]"
          >
            <Heart className="h-10 w-10 fill-rose-400 text-rose-300" />
          </motion.div>
        </div>

        <div className="mb-2 flex items-center justify-center gap-2 font-display text-[11px] uppercase tracking-[0.38em] text-gold-light">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Forever Begins Tonight</span>
          <Sparkles className="h-3.5 w-3.5" />
        </div>

        <h1 className="font-display text-gold-gradient text-3xl font-bold tracking-wider sm:text-5xl md:text-6xl">
          SHE SAID YES! ❤️
        </h1>

        <p className="mt-4 font-serif text-2xl italic text-gold-light sm:text-3xl">
          Two hearts, one beautiful beginning.
        </p>

        <div className="gold-divider my-6">
          <Heart className="h-4 w-4 fill-gold text-gold" />
        </div>

        <p className="font-display text-lg font-medium tracking-[0.12em] text-champagne sm:text-2xl">
          Rimon &amp; Sejuti &ndash; A New Chapter Begins.
        </p>

        <p className="mx-auto mt-5 max-w-xl font-serif text-xl leading-relaxed text-champagne/90 sm:text-2xl">
          May your journey be filled with laughter, endless support, beautiful memories, and a love that grows stronger every day.
        </p>

        <div className="mt-10">
          <button
            type="button"
            onClick={onContinueToFuture}
            className="royal-button-gold inline-flex items-center gap-2.5 rounded-full px-8 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.22em] sm:text-sm"
          >
            <span>See Our Beautiful Future</span>
            <ArrowDown className="h-4 w-4" />
          </button>
        </div>
      </motion.div>
    </motion.section>
  );
}
