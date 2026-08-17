import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { Menu, X, Phone, MapPin, Clock, Camera as Instagram } from 'lucide-react';
import Magnetic from './Magnetic';

const LINKS = [
  { label: 'Story', href: '#story' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Specialities', href: '#specialities' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
  { label: 'Order', href: '#order' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 40));

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const go = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className="fixed inset-x-0 top-0 z-[100] flex justify-center px-4 pt-4"
      >
        <nav
          className={`flex w-full max-w-shell items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 ${
            scrolled ? 'glass-strong shadow-card' : 'border border-transparent bg-transparent'
          }`}
        >
          {/* logo — using the actual badge image */}
          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); go('#home'); }}
            className="flex items-center gap-3"
            aria-label="THHELA & CO. home"
          >
            <img
              src="/thhela-logo.png"
              alt="THHELA & CO. logo"
              className="h-11 w-11 rounded-full object-cover ring-1 ring-amber-500/40 shadow-glow"
            />
            <span className="flex flex-col leading-none">
              <span className="font-display text-base font-medium tracking-cinem text-cream-100">THHELA &amp; CO.</span>
              <span className="text-[10px] uppercase tracking-ultra text-amber-500">Indian Street Food</span>
            </span>
          </a>

          {/* desktop links */}
          <div className="hidden items-center gap-1 lg:flex">
            {LINKS.map((l) => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className="group relative rounded-full px-4 py-2 text-sm font-medium text-cream-100/75 transition-colors hover:text-cream-100"
              >
                {l.label}
                <span className="absolute inset-x-4 -bottom-0.5 h-px origin-left scale-x-0 bg-amber-500 transition-transform duration-300 group-hover:scale-x-100" />
              </button>
            ))}
          </div>

          {/* reserve cta + mobile toggle */}
          <div className="flex items-center gap-2">
            <Magnetic strength={0.3} className="hidden sm:block">
              <button onClick={() => go('#order')} className="btn-amber !px-5 !py-2.5 text-xs">
                Order Online
              </button>
            </Magnetic>
            <button
              onClick={() => setOpen(true)}
              className="grid h-10 w-10 place-items-center rounded-full border border-cream-100/15 bg-earth-800/50 text-cream-100 lg:hidden"
              aria-label="Open menu"
            >
              <Menu size={18} />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* mobile bottom-sheet menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[200] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div className="absolute inset-0 bg-earth-950/80 backdrop-blur-md" onClick={() => setOpen(false)} />
            <motion.div
              className="absolute inset-x-0 bottom-0 rounded-t-[2.5rem] border-t border-cream-100/10 bg-earth-800/95 px-6 pb-10 pt-4 backdrop-blur-2xl"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            >
              <div className="mx-auto mb-6 h-1.5 w-12 rounded-full bg-cream-100/15" />
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img src="/thhela-logo.png" alt="" className="h-9 w-9 rounded-full object-cover ring-1 ring-amber-500/40" />
                  <span className="font-display text-xl text-cream-100">Menu</span>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  className="grid h-10 w-10 place-items-center rounded-full border border-cream-100/10 bg-earth-700/50 text-cream-100"
                  aria-label="Close menu"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="grid grid-cols-1 gap-1">
                {LINKS.map((l, i) => (
                  <motion.button
                    key={l.href}
                    onClick={() => go(l.href)}
                    className="flex items-center justify-between rounded-2xl px-4 py-4 text-left text-lg font-display text-cream-100 transition-colors hover:bg-cream-100/5"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.05 }}
                  >
                    {l.label}
                    <span className="text-amber-500/50">→</span>
                  </motion.button>
                ))}
              </div>
              <button onClick={() => go('#order')} className="btn-amber mt-6 w-full">
                Order Online
              </button>
              <div className="mt-6 grid grid-cols-2 gap-3 text-sm text-cream-100/70">
                <a href="tel:+912266554321" className="flex items-center gap-2 rounded-xl border border-cream-100/10 bg-earth-700/40 px-4 py-3">
                  <Phone size={15} className="text-amber-500" /> Call
                </a>
                <a href="https://maps.google.com/?q=Carter+Road+Bandra+West+Mumbai" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-xl border border-cream-100/10 bg-earth-700/40 px-4 py-3">
                  <MapPin size={15} className="text-amber-500" /> Directions
                </a>
              </div>
              <div className="mt-3 flex items-center justify-center gap-4 text-cream-100/60">
                <Instagram size={18} />
                <span className="flex items-center gap-1 text-xs"><Clock size={13} /> Open till 11 PM</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
