import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X, Flame, Star, Plus, IndianRupee } from 'lucide-react';
import { CATEGORIES, MENU, type MenuItem, type MenuCategory } from '@/data/menu';
import { WarliBorder, WarliCluster } from './warli/WarliArt';
import Reveal, { RevealStagger } from './Reveal';
import { EASE } from '@/lib/anim';

function Spicy({ level }: { level: number }) {
  if (level === 0) return null;
  return (
    <span className="inline-flex items-center gap-0.5" title={`Spice level: ${level}`}>
      {Array.from({ length: level }).map((_, i) => (
        <Flame key={i} size={12} className="fill-heritage-600 text-heritage-600" />
      ))}
    </span>
  );
}

function VegMark({ veg }: { veg: boolean }) {
  return (
    <span className={`grid h-4 w-4 place-items-center rounded-[3px] border ${veg ? 'border-emerald-500/70' : 'border-heritage-600/70'}`} title={veg ? 'Vegetarian' : 'Contains egg'}>
      <span className={`h-1.5 w-1.5 rounded-full ${veg ? 'bg-emerald-500' : 'bg-heritage-600'}`} />
    </span>
  );
}

function MenuCard({ item, onOpen }: { item: MenuItem; onOpen: (i: MenuItem) => void }) {
  return (
    <motion.article
      layout
      variants={{
        hidden: { opacity: 0, y: 28, scale: 0.97 },
        visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: EASE } },
        exit: { opacity: 0, scale: 0.95, transition: { duration: 0.3 } },
      }}
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
      className="glass group relative flex flex-col overflow-hidden rounded-3xl"
      data-cursor="hover"
    >
      <div className="relative h-52 overflow-hidden">
        <img src={item.image} alt={item.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-earth-900/90 via-earth-900/20 to-transparent" />

        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          {item.bestSeller && (
            <span className="flex items-center gap-1 rounded-full border border-amber-500/40 bg-earth-900/70 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-amber-500 backdrop-blur-md">
              <Star size={10} className="fill-amber-500 text-amber-500" /> Bestseller
            </span>
          )}
          {item.tag && (
            <span className="rounded-full border border-heritage-600/40 bg-earth-900/70 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-heritage-400 backdrop-blur-md">
              {item.tag}
            </span>
          )}
        </div>
        <div className="absolute right-3 top-3"><VegMark veg={item.veg} /></div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl leading-tight text-cream-100">{item.name}</h3>
          <span className="flex shrink-0 items-center font-display text-lg gold-text">
            <IndianRupee size={14} className="mt-0.5" />{item.price}
          </span>
        </div>
        {item.hindiName && <p className="mt-1 font-hindi text-sm text-heritage-400">{item.hindiName}</p>}
        <p className="mt-3 line-clamp-2 flex-1 text-sm leading-relaxed text-cream-100/55">{item.description}</p>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Spicy level={item.spicy} />
            {item.spicy === 0 && <span className="text-xs text-cream-100/40">Mild</span>}
          </div>
          <button
            onClick={() => onOpen(item)}
            className="flex items-center gap-1.5 rounded-full border border-cream-100/10 bg-earth-700/40 px-4 py-2 text-xs font-medium text-cream-100 transition-all hover:border-amber-500/50 hover:text-amber-500"
          >
            Quick View <Plus size={13} />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

function QuickView({ item, onClose }: { item: MenuItem | null; onClose: () => void }) {
  return (
    <AnimatePresence>
      {item && (
        <motion.div className="fixed inset-0 z-[150] grid place-items-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div className="absolute inset-0 bg-earth-950/85 backdrop-blur-md" onClick={onClose} />
          <motion.div
            className="glass-strong relative z-10 grid w-full max-w-3xl overflow-hidden rounded-3xl md:grid-cols-2"
            initial={{ scale: 0.92, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 20 }}
            transition={{ type: 'spring', stiffness: 280, damping: 26 }}
          >
            <button onClick={onClose} className="absolute right-4 top-4 z-20 grid h-9 w-9 place-items-center rounded-full border border-cream-100/10 bg-earth-900/60 text-cream-100 backdrop-blur-md transition-colors hover:bg-heritage-700" aria-label="Close">
              <X size={16} />
            </button>
            <div className="relative h-64 md:h-full">
              <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-earth-900/60 to-transparent" />
            </div>
            <div className="flex flex-col p-7">
              <div className="flex items-center gap-3">
                <VegMark veg={item.veg} />
                <Spicy level={item.spicy} />
                {item.bestSeller && (
                  <span className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-amber-500">
                    <Star size={11} className="fill-amber-500 text-amber-500" /> Bestseller
                  </span>
                )}
              </div>
              <h3 className="mt-4 font-display text-3xl text-cream-100">{item.name}</h3>
              {item.hindiName && <p className="mt-1 font-hindi text-lg text-heritage-400">{item.hindiName}</p>}
              <p className="mt-4 text-pretty leading-relaxed text-cream-100/70">{item.description}</p>
              <div className="mt-6 flex items-center justify-between border-t border-cream-100/10 pt-5">
                <span className="flex items-center font-display text-2xl gold-text"><IndianRupee size={18} className="mt-1" />{item.price}</span>
                <button className="btn-amber !py-3 text-sm" onClick={() => document.querySelector('#order')?.scrollIntoView({ behavior: 'smooth' })}>
                  Order to Try
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Menu() {
  const [active, setActive] = useState<MenuCategory | 'All'>('All');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<MenuItem | null>(null);

  const filtered = useMemo(() => {
    return MENU.filter((m) => {
      const inCat = active === 'All' || m.category === active;
      const q = query.trim().toLowerCase();
      const inQ = !q || m.name.toLowerCase().includes(q) || m.description.toLowerCase().includes(q) || m.category.toLowerCase().includes(q);
      return inCat && inQ;
    });
  }, [active, query]);

  return (
    <section id="menu" className="relative overflow-hidden py-28 lg:py-36">
      <div className="pointer-events-none absolute left-0 top-20 opacity-[0.06]">
        <WarliCluster size={240} />
      </div>

      <div className="container-shell relative">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <Reveal>
              <span className="eyebrow"><span className="h-px w-8 bg-amber-500" /> The Menu</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="display-xl mt-6 text-[clamp(2.2rem,5vw,4.5rem)]">
                Crafted by hand,<br /><span className="gold-text italic">served with pride.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <div className="relative w-full max-w-xs">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-cream-100/40" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search dishes…" className="glass-input !py-3 !pl-11 text-sm" aria-label="Search menu" />
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="mask-fade-x mt-10 flex gap-2 overflow-x-auto pb-3">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                onClick={() => setActive(c.id)}
                className={`relative shrink-0 rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                  active === c.id
                    ? 'border-heritage-600 bg-heritage-700 text-cream-50 shadow-glow-red'
                    : 'border-cream-100/10 bg-earth-800/40 text-cream-100/65 hover:border-amber-500/40 hover:text-cream-100'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </Reveal>

        <motion.div layout className="mt-10">
          <RevealStagger staggerChildren={0.07} className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((item) => (
                <MenuCard key={item.id} item={item} onOpen={setSelected} />
              ))}
            </AnimatePresence>
          </RevealStagger>
        </motion.div>

        {filtered.length === 0 && (
          <div className="py-20 text-center">
            <p className="font-display text-2xl text-cream-100/50">No dishes match your search.</p>
            <button onClick={() => { setQuery(''); setActive('All'); }} className="mt-4 text-sm text-amber-500 underline underline-offset-4">Clear filters</button>
          </div>
        )}

        <div className="mt-16 opacity-30">
          <WarliBorder width={1400} height={40} className="h-8 w-full" />
        </div>
      </div>

      <QuickView item={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
