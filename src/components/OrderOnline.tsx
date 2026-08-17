import { motion } from 'framer-motion';
import { ShoppingBag, Clock, Star, ArrowUpRight, Bike, MapPin } from 'lucide-react';
import { WarliCluster, WarliBorder } from './warli/WarliArt';
import Reveal from './Reveal';
import Magnetic from './Magnetic';
import { EASE } from '@/lib/anim';

const SWIGGY_URL = 'https://www.swiggy.com/menu/1372928?source=sharing';
const ZOMATO_URL = 'https://www.zomato.com/pune/thela-co-1-sus';

function PlatformCard({
  name,
  tagline,
  rating,
  deliveryTime,
  href,
  accent,
  delay,
}: {
  name: string;
  tagline: string;
  rating: string;
  deliveryTime: string;
  href: string;
  accent: string;
  delay: number;
}) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      variants={{
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE, delay } },
      }}
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
      className="glass group relative flex flex-col overflow-hidden rounded-[2rem] p-8 sm:p-10"
      data-cursor="hover"
    >
      <div className={`pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full ${accent} opacity-[0.12] blur-3xl transition-opacity duration-500 group-hover:opacity-[0.22]`} />

      <div className="relative flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span className={`grid h-16 w-16 place-items-center rounded-2xl ${accent} text-2xl font-display font-bold text-white shadow-lg`}>
            {name.charAt(0)}
          </span>
          <div>
            <h3 className="font-display text-2xl text-cream-100">{name}</h3>
            <p className="text-sm text-cream-100/55">{tagline}</p>
          </div>
        </div>
        <ArrowUpRight size={24} className="text-cream-100/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-amber-500" />
      </div>

      <div className="relative mt-8 flex items-center gap-6">
        <div className="flex items-center gap-2">
          <Star size={16} className="fill-amber-500 text-amber-500" />
          <span className="text-sm font-medium text-cream-100">{rating}</span>
          <span className="text-xs text-cream-100/45">rating</span>
        </div>
        <div className="h-4 w-px bg-cream-100/10" />
        <div className="flex items-center gap-2">
          <Bike size={16} className="text-amber-500" />
          <span className="text-sm font-medium text-cream-100">{deliveryTime}</span>
        </div>
      </div>

      <div className="relative mt-8 flex items-center justify-between border-t border-cream-100/10 pt-6">
        <span className="text-xs uppercase tracking-wider text-cream-100/50">Order now</span>
        <span className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white transition-all duration-300 ${accent}`}>
          <ShoppingBag size={15} /> Order on {name}
        </span>
      </div>
    </motion.a>
  );
}

export default function OrderOnline() {
  return (
    <section id="order" className="relative overflow-hidden py-28 lg:py-36">
      <div className="pointer-events-none absolute left-0 top-10 opacity-[0.06]">
        <WarliCluster size={260} />
      </div>

      <div className="container-shell relative">
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <span className="eyebrow"><span className="h-px w-8 bg-amber-500" /> Order Online</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="display-xl mt-6 text-[clamp(2.2rem,5vw,4.5rem)]">
              Can't make it in?<br /><span className="gold-text italic">We'll come to you.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-xl text-cream-100/60">
              Get your favourite street food delivered hot to your doorstep. Order through Swiggy or Zomato —
              same recipes, same love, no wait.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <motion.div
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="mt-14 grid gap-6 lg:grid-cols-2"
          >
            <PlatformCard
              name="Swiggy"
              tagline="Lightning-fast delivery"
              rating="4.8"
              deliveryTime="25–35 min"
              href={SWIGGY_URL}
              accent="bg-[#FC8019]"
              delay={0}
            />
            <PlatformCard
              name="Zomato"
              tagline="Dine-in & delivery"
              rating="4.7"
              deliveryTime="30–40 min"
              href={ZOMATO_URL}
              accent="bg-[#E23744]"
              delay={0.1}
            />
          </motion.div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-cream-100/55">
            <span className="flex items-center gap-2"><Clock size={15} className="text-amber-500" /> big party order should be given 1 day before</span>
            <span className="flex items-center gap-2"><MapPin size={15} className="text-amber-500" /> Shop 10, Teerth Avila Society, Sus, Pune-411021</span>
          </div>
        </Reveal>

        <div className="mt-16 opacity-30">
          <WarliBorder width={1400} height={40} className="h-8 w-full" />
        </div>
      </div>
    </section>
  );
}
