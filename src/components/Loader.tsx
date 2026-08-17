import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function Loader() {
  const [done, setDone] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const DURATION = 1800;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / DURATION);
      setProgress(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setDone(true), 250);
    };
    raf = requestAnimationFrame(tick);
    document.body.style.overflow = 'hidden';
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    if (done) document.body.style.overflow = '';
  }, [done]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[300] grid place-items-center bg-earth-950"
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex flex-col items-center gap-6 px-8">
            <motion.img
              src="/thhela-logo.png"
              alt=""
              className="h-24 w-24 rounded-full object-cover ring-1 ring-amber-500/40"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            />
            <div className="text-center">
              <p className="font-display text-2xl tracking-cinem text-cream-100">THHELA &amp; CO.</p>
              <p className="mt-1 text-[10px] uppercase tracking-ultra text-amber-500">
                Every street has a story
              </p>
            </div>
            <div className="h-px w-56 overflow-hidden bg-cream-100/15">
              <motion.div
                className="h-full bg-amber-500"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-xs tabular-nums text-cream-100/50">{progress}%</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
