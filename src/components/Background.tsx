import { useEffect, useMemo, useRef } from 'react';
import { motion, useAnimationFrame, useMotionValue, useSpring } from 'framer-motion';

/**
 * Grounded, earthy background:
 *  - deep warm-brown base with amber + heritage-red radial glows
 *  - floating ember particles (canvas) drifting upward like sparks
 *  - fine kraft grain texture overlay
 *  - a slow drifting warm light (lantern feel)
 *  - flickering amber orbs (diya / lantern glow)
 */

function Embers() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    type P = { x: number; y: number; vx: number; vy: number; r: number; a: number; life: number };
    let particles: P[] = [];

    const spawn = (): P => ({
      x: Math.random() * w,
      y: h + Math.random() * 40,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -0.2 - Math.random() * 0.5,
      r: 0.8 + Math.random() * 1.8,
      a: 0.2 + Math.random() * 0.5,
      life: 0,
    });

    const init = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(50, Math.floor((w * h) / 28000));
      particles = Array.from({ length: count }).map(() => {
        const p = spawn();
        p.y = Math.random() * h; // start spread across screen
        return p;
      });
    };

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]!;
        p.x += p.vx;
        p.y += p.vy;
        p.life += 0.004;
        // gentle horizontal sway
        p.vx += Math.sin(p.life * 4) * 0.003;
        if (p.y < -10 || p.life > 1) {
          particles[i] = spawn();
          continue;
        }
        const fade = Math.min(1, p.life * 3) * Math.max(0, 1 - p.life);
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 6);
        grad.addColorStop(0, `rgba(255,170,50,${p.a * fade})`);
        grad.addColorStop(0.4, `rgba(212,112,10,${p.a * fade * 0.6})`);
        grad.addColorStop(1, 'rgba(180,80,10,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 6, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };

    init();
    tick();
    const onResize = () => init();
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return <canvas ref={ref} className="absolute inset-0 h-full w-full opacity-80" />;
}

function Lantern({
  className,
  size,
  color,
  duration,
  delay = 0,
  x,
  y,
  flicker = false,
}: {
  className: string;
  size: number;
  color: string;
  duration: number;
  delay?: number;
  x: number;
  y: number;
  flicker?: boolean;
}) {
  return (
    <motion.div
      className={`absolute rounded-full ${className}`}
      style={{ width: size, height: size, background: color, left: `${x}%`, top: `${y}%` }}
      animate={{ x: [0, 30, -20, 0], y: [0, -40, 16, 0], scale: [1, 1.12, 0.96, 1] }}
      transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
    >
      {flicker && (
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{ background: color }}
          animate={{ opacity: [1, 0.85, 1, 0.9, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}
    </motion.div>
  );
}

export default function Background() {
  const lightX = useMotionValue(50);
  const lightY = useMotionValue(30);
  const sx = useSpring(lightX, { stiffness: 20, damping: 40 });
  const sy = useSpring(lightY, { stiffness: 20, damping: 40 });

  useAnimationFrame((t) => {
    lightX.set(50 + Math.sin(t / 9000) * 16);
    lightY.set(35 + Math.cos(t / 12000) * 12);
  });

  const grain = useMemo(
    () =>
      "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")",
    []
  );

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-earth-900">
      {/* base warm gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_25%_25%,rgba(166,29,36,0.22),transparent_55%),radial-gradient(ellipse_at_75%_75%,rgba(212,112,10,0.20),transparent_50%)]" />

      {/* ambient lantern glows */}
      <Lantern className="blur-3xl" size={560} color="rgba(212,112,10,0.22)" duration={26} x={18} y={24} flicker />
      <Lantern className="blur-3xl" size={480} color="rgba(166,29,36,0.18)" duration={32} delay={4} x={80} y={70} />
      <Lantern className="blur-3xl" size={380} color="rgba(180,80,10,0.16)" duration={30} delay={8} x={55} y={88} flicker />

      {/* slow drifting warm light */}
      <motion.div
        className="absolute h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(212,112,10,0.12),transparent_60%)] blur-2xl"
        style={{ left: '50%', top: '30%', x: sx, y: sy, translateX: '-50%', translateY: '-50%' }}
      />

      {/* floating embers */}
      <Embers />

      {/* kraft grain overlay */}
      <div className="absolute inset-0 opacity-[0.35] mix-blend-soft-light" style={{ backgroundImage: grain }} />

      {/* deep vignette for grounding */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(14,7,3,0.75)_100%)]" />
    </div>
  );
}
