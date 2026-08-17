import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { TIMELINE } from '@/data/menu';
import { WarliVillage, WarliBorder, WarliTreeStandalone, WarliProcession } from './warli/WarliArt';
import Reveal, { RevealStagger, RevealItem } from './Reveal';
import stallPhoto from '@/assets/story/chapter-1-stall.jpg';
import interiorPhoto from '@/assets/story/chapter-2-interior.jpg';
import finishedInteriorAsset from '@/assets/thhela-interior-finished.jpg.asset.json';
import logoAsset from '@/assets/thhela-logo-badge.png.asset.json';

const TIMELINE_IMAGES: Record<string, { url: string; alt: string }> = {
  stall: { url: stallPhoto, alt: 'THE BIG BITE street food cart' },
  interior: { url: interiorPhoto, alt: 'THHELA & CO. interior space under construction' },
  finishedInterior: { url: finishedInteriorAsset.url, alt: 'THHELA & CO. finished interior dining space' },
  logo: { url: logoAsset.url, alt: 'THHELA & CO. circular logo badge' },
};

export default function Story() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const lineScale = useTransform(scrollYProgress, [0.1, 0.85], [0, 1]);
  const villageY = useTransform(scrollYProgress, [0, 1], ['10%', '-10%']);

  return (
    <section id="story" className="relative overflow-hidden py-28 lg:py-40">
      {/* kraft paper band */}
      <div className="kraft-section absolute inset-x-0 top-0 h-2/3" />

      {/* warli village across the kraft band */}
      <motion.div className="pointer-events-none absolute inset-x-0 top-[18%] opacity-[0.10]" style={{ y: villageY }}>
        <WarliVillage width={1500} height={260} className="w-full" />
      </motion.div>
      <div className="pointer-events-none absolute right-0 top-12 opacity-[0.08] lg:opacity-[0.12]">
        <WarliTreeStandalone size={240} />
      </div>

      <div className="container-shell relative">
        {/* intro */}
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <Reveal>
              <span className="eyebrow text-kraft-dark">
                <span className="h-px w-8 bg-kraft-dark" /> Our Story
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="display-xl mt-6 text-[clamp(2.2rem,5vw,4.5rem)] text-earth-900">
                From a wooden cart<br />
                <span className="italic text-heritage-700">to a celebration.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <p className="text-pretty text-lg leading-relaxed text-earth-800/80">
              In 2025, a single handcart rolled onto a crowded Mumbai lane. One pot of bhaji, a stack
              of pav, and a belief that street food deserves reverence. Three decades later, that
              belief is still the recipe — only the roof changed.
            </p>
          </Reveal>
        </div>

        <div className="my-14 opacity-50">
          <WarliBorder width={1400} height={48} className="h-10 w-full text-earth-900" />
        </div>

        {/* timeline */}
        <div ref={ref} className="relative">
          <div className="absolute left-4 top-0 h-full w-px bg-earth-900/15 md:left-1/2 md:-translate-x-1/2">
            <motion.div
              className="absolute left-0 top-0 h-full w-px origin-top bg-gradient-to-b from-amber-600 via-heritage-700 to-transparent"
              style={{ scaleY: lineScale }}
            />
          </div>

          <RevealStagger staggerChildren={0.18} className="space-y-14 md:space-y-24">
            {TIMELINE.map((t, i) => {
              const left = i % 2 === 0;
              return (
                <RevealItem key={t.year}>
                  <div className={`relative grid items-center gap-6 pl-12 md:grid-cols-2 md:gap-16 md:pl-0 ${left ? '' : 'md:[direction:rtl]'}`}>
                    <motion.span
                      className="absolute left-4 top-2 z-10 grid h-3.5 w-3.5 -translate-x-1/2 place-items-center rounded-full bg-amber-500 shadow-glow md:left-1/2"
                      whileInView={{ scale: [0, 1.4, 1] }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <span className="absolute inset-0 animate-pulse-ring rounded-full bg-amber-500" />
                    </motion.span>

                    <div className={`md:[direction:ltr] ${left ? 'md:text-right md:pr-16' : 'md:order-2 md:pl-16'}`}>
                      <span className="font-display text-5xl font-light text-amber-700 lg:text-6xl">{t.year}</span>
                      <h3 className="mt-3 font-display text-2xl text-cream-100 lg:text-3xl">{t.title}</h3>
                      <p className="mt-1 font-hindi text-base text-heritage-400">{t.hindi}</p>
                      <p className="mt-4 max-w-md text-pretty leading-relaxed text-cream-100/60 md:ml-auto">{t.text}</p>
                    </div>

                    <div className={`md:[direction:ltr] ${left ? 'md:order-2' : ''}`}>
                      <motion.div
                        className="glass group relative h-48 overflow-hidden rounded-3xl lg:h-60"
                        whileHover={{ y: -6 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      >
                        <div className="absolute inset-0">
                        <img
                          src={TIMELINE_IMAGES[t.image]?.url ?? stallPhoto}
                          alt={TIMELINE_IMAGES[t.image]?.alt ?? 'Vibrant blue Indian street food stall'}
                          className="h-full w-full object-cover"
                        />
                          <div className="absolute inset-0 bg-gradient-to-br from-heritage-800/40 via-earth-800 to-kraft-dark/30" />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-earth-900/80 via-transparent to-transparent" />
                        <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                          <span className="rounded-full border border-cream-100/15 bg-earth-900/50 px-3 py-1 text-xs text-cream-100/70 backdrop-blur-md">
                            Chapter {i + 1}
                          </span>
                          <span className="font-display text-lg text-amber-500">{t.hindi}</span>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </RevealItem>
              );
            })}
          </RevealStagger>
        </div>
      </div>

      {/* procession at the bottom — figures walking across the section break */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 opacity-[0.10]">
        <WarliProcession width={1600} height={70} className="w-full" />
      </div>
    </section>
  );
}
