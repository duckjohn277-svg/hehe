import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '@/data/menu';
import Reveal from './Reveal';

function Stars({ n }: { n: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.span
          key={i}
          initial={{ scale: 0, rotate: -30 }}
          whileInView={{ scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.06, type: 'spring', stiffness: 300, damping: 14 }}
        >
          <Star size={14} className={i < n ? 'fill-amber-500 text-amber-500' : 'text-cream-100/20'} />
        </motion.span>
      ))}
    </div>
  );
}

function Card({ t }: { t: (typeof TESTIMONIALS)[number] }) {
  return (
    <figure className="glass relative w-[340px] shrink-0 rounded-3xl p-6 sm:w-[400px]">
      <Quote size={28} className="mb-3 text-amber-500/40" />
      <blockquote className="text-pretty text-sm leading-relaxed text-cream-100/80">“{t.quote}”</blockquote>
      <figcaption className="mt-5 flex items-center justify-between border-t border-cream-100/10 pt-4">
        <div>
          <p className="font-display text-base text-cream-100">{t.name}</p>
          <p className="text-xs text-cream-100/50">{t.role}</p>
        </div>
        <Stars n={t.rating} />
      </figcaption>
    </figure>
  );
}

export default function Testimonials() {
  const half = Math.ceil(TESTIMONIALS.length / 2);
  const rowA = TESTIMONIALS.slice(0, half);
  const rowB = TESTIMONIALS.slice(half).concat(TESTIMONIALS.slice(0, 1));

  return (
    <section id="testimonials" className="relative overflow-hidden py-28 lg:py-36">
      <div className="container-shell relative">
        <div className="text-center">
          <Reveal>
            <span className="eyebrow justify-center">
              <span className="h-px w-8 bg-amber-500" /> Loved by the City <span className="h-px w-8 bg-amber-500" />
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="display-xl mx-auto mt-6 max-w-3xl text-[clamp(2.2rem,5vw,4.5rem)]">
              The streets are talking,<br /><span className="gold-text italic">and they are kind.</span>
            </h2>
          </Reveal>
        </div>
      </div>

      <div className="mask-fade-x mt-14 space-y-5">
        <motion.div className="flex gap-5" animate={{ x: ['0%', '-50%'] }} transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}>
          {[...rowA, ...rowA].map((t, i) => <Card key={`a-${i}`} t={t} />)}
        </motion.div>
        <motion.div className="flex gap-5" animate={{ x: ['-50%', '0%'] }} transition={{ duration: 46, repeat: Infinity, ease: 'linear' }}>
          {[...rowB, ...rowB].map((t, i) => <Card key={`b-${i}`} t={t} />)}
        </motion.div>
      </div>
    </section>
  );
}
