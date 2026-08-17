import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useScroll } from 'framer-motion';
import { ArrowRight, ShoppingBag, UtensilsCrossed, ChevronDown, Star } from 'lucide-react';
import Magnetic from './Magnetic';
import { WarliTarpaAnimated, WarliVillage } from './warli/WarliArt';
import heroStorefront from '@/assets/hero-storefront.jpg';
const HERO_IMAGE_URL = heroStorefront;

function Steam({ className, delay = 0 }: { className: string; delay?: number }) {
  return (
    <div className={`pointer-events-none absolute ${className}`}>
      {[0, 1, 2, 3].map((i) => (
        <motion.span
          key={i}
          className="absolute bottom-0 left-1/2 h-24 w-3 -translate-x-1/2 rounded-full bg-gradient-to-t from-transparent via-cream-100/25 to-transparent"
          style={{ filter: 'blur(6px)' }}
          animate={{ y: [0, -90], scaleY: [1, 1.7], opacity: [0, 0.45, 0] }}
          transition={{ duration: 4, delay: delay + i * 0.7, repeat: Infinity, ease: 'easeOut' }}
        />
      ))}
    </div>
  );
}

function FloatingIngredient({
  children,
  className,
  delay = 0,
  range = 20,
}: {
  children: React.ReactNode;
  className: string;
  delay?: number;
  range?: number;
}) {
  return (
    <motion.div
      className={`absolute ${className}`}
      animate={{ y: [0, -range, 0], rotate: [0, 6, 0] }}
      transition={{ duration: 7 + delay, delay, repeat: Infinity, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.16]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '55%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const warliY = useTransform(scrollYProgress, [0, 1], ['0%', '-30%']);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const plateX = useTransform(sx, [-0.5, 0.5], [-22, 22]);
  const plateY = useTransform(sy, [-0.5, 0.5], [-18, 18]);
  const glowX = useTransform(sx, [-0.5, 0.5], [30, -30]);
  const glowY = useTransform(sy, [-0.5, 0.5], [24, -24]);

  const onMouseMove = (e: React.MouseEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const go = (href: string) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      ref={ref}
      id="home"
      onMouseMove={onMouseMove}
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      {/* background image with parallax */}
      <motion.div className="absolute inset-0 -z-[5]" style={{ y: imageY, scale: imageScale }}>
        {/* blurred, cropped copy fills the full-bleed banner so there's no empty letterbox */}
        <img
          src={HERO_IMAGE_URL}
          alt=""
          aria-hidden="true"
          className="h-full w-full scale-110 object-cover object-center blur-2xl brightness-[0.55] saturate-125"
        />
        {/* crisp, uncropped shot of the whole storefront sits on top */}
        <img
          src={HERO_IMAGE_URL}
          alt="THHELA & CO. storefront at night"
          className="absolute inset-0 h-full w-full object-contain object-center"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-earth-900 via-earth-900/75 to-earth-900/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-earth-900/90 via-earth-900/35 to-transparent" />
      </motion.div>

      {/* warm amber glow following mouse */}
      <motion.div
        className="pointer-events-none absolute h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(212,112,10,0.18),transparent_60%)] blur-2xl"
        style={{ left: '60%', top: '40%', x: glowX, y: glowY, translateX: '-50%', translateY: '-50%' }}
      />

      {/* prominent Warli Tarpa dance behind headline */}
      <motion.div
        className="pointer-events-none absolute right-0 top-1/2 flex -translate-y-1/2 items-center justify-end pr-4 md:pr-12 opacity-[0.10] md:opacity-[0.14]"
        style={{ y: warliY }}
      >
        <WarliTarpaAnimated size={560} duration={160} />
      </motion.div>

      {/* Warli village scene at bottom — grounded feel */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 opacity-[0.08]">
        <WarliVillage width={1600} height={200} className="w-full" />
      </div>

      {/* floating ingredient glass cards */}
      <FloatingIngredient className="left-[7%] top-[22%] hidden md:block" delay={0.4} range={26}>
        <div className="glass grid h-16 w-16 place-items-center rounded-2xl text-2xl">🌶️</div>
      </FloatingIngredient>
      <FloatingIngredient className="right-[15%] top-[18%] hidden md:block" delay={1.2} range={20}>
        <div className="glass grid h-16 w-16 place-items-center rounded-2xl text-2xl">🫓</div>
      </FloatingIngredient>
      <FloatingIngredient className="left-[15%] bottom-[26%] hidden lg:block" delay={2} range={18}>
        <div className="glass grid h-14 w-14 place-items-center rounded-2xl text-xl">🍅</div>
      </FloatingIngredient>

      {/* steam over the plate (parallaxed with mouse) */}
      <motion.div className="pointer-events-none absolute bottom-[18%] right-[26%] hidden h-32 w-24 md:block" style={{ x: plateX, y: plateY }}>
        <Steam className="inset-0 h-32 w-24" />
      </motion.div>

      {/* content */}
      <motion.div className="container-shell relative z-10 pt-28" style={{ y: contentY, opacity: contentOpacity }}>
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
            className="mb-6 flex flex-wrap items-center gap-4"
          >
            <span className="eyebrow">
              <span className="h-px w-8 bg-amber-500" /> PUNE · EST. 2025
            </span>
            <span className="flex items-center gap-1.5 rounded-full border border-cream-100/15 bg-earth-800/40 px-3 py-1 text-xs text-cream-100/80">
              <Star size={12} className="fill-amber-500 text-amber-500" /> 4.9 · 2.4k reviews
            </span>
          </motion.div>

          <h1 className="display-xl text-[clamp(2.8rem,9vw,7.5rem)]">
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.6 }}
            >
              Flavours That
            </motion.span>
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.75 }}
            >
              <span className="gold-text italic">Tell Stories.</span>
            </motion.span>
          </h1>

          <motion.p
            className="mt-8 max-w-xl text-pretty text-lg leading-relaxed text-cream-100/70"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.95 }}
          >
            Authentic Indian street food crafted with tradition, flavour and modern hospitality —
            served the way the streets intended, in a space that honours them.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap items-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 1.1 }}
          >
            <Magnetic strength={0.4}>
              <button onClick={() => go('#menu')} className="btn-amber group !px-8 !py-4 text-base">
                <UtensilsCrossed size={18} />
                Explore Menu
                <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </Magnetic>
            <Magnetic strength={0.4}>
              <button onClick={() => go('#order')} className="btn-ghost group !px-8 !py-4 text-base">
                <ShoppingBag size={18} />
                Order Online
              </button>
            </Magnetic>
          </motion.div>
        </div>
      </motion.div>

      {/* scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-cream-100/55"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
      >
        <span className="text-[10px] uppercase tracking-ultra">Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}>
          <ChevronDown size={18} />
        </motion.div>
      </motion.div>
    </section>
  );
}
