import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SPECIALITIES } from '@/data/menu';
import { WarliTreeStandalone } from './warli/WarliArt';
import Reveal from './Reveal';
import { EASE, viewportOnce } from '@/lib/anim';

export default function Specialities() {
  const [active, setActive] = useState(0);

  return (
    <section id="specialities" className="relative overflow-hidden py-28 lg:py-36">
      <div className="pointer-events-none absolute right-0 bottom-10 opacity-[0.07]">
        <WarliTreeStandalone size={260} />
      </div>

      <div className="container-shell relative">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <Reveal>
              <span className="eyebrow"><span className="h-px w-8 bg-amber-500" /> Our Specialities</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="display-xl mt-6 text-[clamp(2.2rem,4.5vw,4rem)]">
                Twelve ways<br /><span className="gold-text italic">to fall in love.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-md text-cream-100/60">
                From the iconic pav bhaji to hand-folded momos and wood-fired pizza — every speciality
                is rooted in the streets, refined for the table.
              </p>
            </Reveal>

            <div className="mt-10 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {SPECIALITIES.map((s, i) => (
                <motion.button
                  key={s.name}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => { setActive(i); document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' }); }}
                  className={`group relative overflow-hidden rounded-2xl border px-4 py-3 text-left transition-all duration-300 ${
                    active === i ? 'border-amber-500/50 bg-cream-100/5' : 'border-cream-100/8 bg-earth-800/30 hover:border-cream-100/15'
                  }`}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewportOnce}
                  transition={{ duration: 0.5, ease: EASE, delay: (i % 6) * 0.05 }}
                  data-cursor="hover"
                >
                  <span className={`block font-display text-sm ${active === i ? 'text-amber-500' : 'text-cream-100'}`}>{s.name}</span>
                  <span className="font-hindi text-xs text-heritage-400">{s.hindi}</span>
                  <ArrowUpRight size={14} className={`absolute right-3 top-3 transition-all duration-300 ${active === i ? 'text-amber-500 opacity-100' : 'text-cream-100/30 opacity-0 group-hover:opacity-100'}`} />
                </motion.button>
              ))}
            </div>
          </div>

          <Reveal delay={0.15}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] lg:aspect-[5/6]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={active}
                  src={SPECIALITIES[active]!.image}
                  alt={SPECIALITIES[active]!.name}
                  className="absolute inset-0 h-full w-full object-cover"
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1 }}
                  transition={{ duration: 0.7, ease: EASE }}
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-earth-900 via-earth-900/30 to-transparent" />

              <motion.div
                className="glass-strong absolute bottom-6 left-6 right-6 rounded-3xl p-6"
                key={`cap-${active}`}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE, delay: 0.15 }}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-2xl text-cream-100">{SPECIALITIES[active]!.name}</h3>
                  <span className="font-hindi text-lg text-heritage-400">{SPECIALITIES[active]!.hindi}</span>
                </div>
                <p className="mt-2 text-sm text-cream-100/70">{SPECIALITIES[active]!.blurb}</p>
                <div className="mt-4 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                  <span className="text-xs uppercase tracking-wider text-cream-100/50">
                    {String(active + 1).padStart(2, '0')} / {String(SPECIALITIES.length).padStart(2, '0')}
                  </span>
                </div>
              </motion.div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
