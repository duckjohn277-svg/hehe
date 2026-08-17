import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { GALLERY } from '@/data/menu';
import { WarliCluster } from './warli/WarliArt';
import Reveal from './Reveal';

export default function Gallery() {
  const [index, setIndex] = useState<number | null>(null);

  const open = index !== null;
  const close = () => setIndex(null);
  const prev = () => setIndex((i) => (i === null ? null : (i - 1 + GALLERY.length) % GALLERY.length));
  const next = () => setIndex((i) => (i === null ? null : (i + 1) % GALLERY.length));

  return (
    <section id="gallery" className="relative overflow-hidden py-28 lg:py-36">
      <div className="pointer-events-none absolute left-0 top-20 opacity-[0.06]">
        <WarliCluster size={260} />
      </div>

      <div className="container-shell relative">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal>
              <span className="eyebrow"><span className="h-px w-8 bg-amber-500" /> The Gallery</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="display-xl mt-6 text-[clamp(2.2rem,5vw,4.5rem)]">
                A feast for<br /><span className="gold-text italic">every sense.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <p className="max-w-sm text-cream-100/55">Every plate tells a story. Tap any image to step inside the kitchen and the streets that inspire us.</p>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="mt-12 columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4">
            {GALLERY.map((g, i) => (
              <motion.button
                key={g.src}
                onClick={() => setIndex(i)}
                className="group relative block w-full overflow-hidden rounded-2xl"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-5% 0px' }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: (i % 4) * 0.06 }}
                data-cursor="hover"
              >
                <img src={g.src} alt={g.alt} loading="lazy" className={`w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 ${g.tall ? 'aspect-[3/4]' : 'aspect-square'}`} />
                <div className="absolute inset-0 bg-gradient-to-t from-earth-900/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute inset-0 grid place-items-center opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <span className="grid h-12 w-12 place-items-center rounded-full border border-cream-100/20 bg-earth-900/50 text-cream-100 backdrop-blur-md">
                    <ZoomIn size={18} />
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </Reveal>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[150] grid place-items-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-earth-950/90 backdrop-blur-md" onClick={close} />
            <button onClick={close} className="absolute right-5 top-5 z-20 grid h-11 w-11 place-items-center rounded-full border border-cream-100/10 bg-earth-800/50 text-cream-100 backdrop-blur-md transition-colors hover:bg-heritage-700" aria-label="Close gallery">
              <X size={18} />
            </button>
            <button onClick={prev} className="absolute left-4 top-1/2 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-cream-100/10 bg-earth-800/50 text-cream-100 backdrop-blur-md transition-colors hover:bg-earth-700 md:left-8" aria-label="Previous image">
              <ChevronLeft size={22} />
            </button>
            <button onClick={next} className="absolute right-4 top-1/2 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-cream-100/10 bg-earth-800/50 text-cream-100 backdrop-blur-md transition-colors hover:bg-earth-700 md:right-8" aria-label="Next image">
              <ChevronRight size={22} />
            </button>

            <motion.figure key={index} className="relative z-10 max-h-[85vh] max-w-4xl overflow-hidden rounded-3xl" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} transition={{ type: 'spring', stiffness: 280, damping: 26 }}>
              <img src={GALLERY[index!]!.src} alt={GALLERY[index!]!.alt} className="max-h-[85vh] w-full object-contain" />
              <figcaption className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-earth-900/90 to-transparent p-6 text-center text-cream-100/80">{GALLERY[index!]!.alt}</figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
