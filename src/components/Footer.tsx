import { Camera as Instagram, Clock, Phone, ArrowUp } from 'lucide-react';
import { WarliBorder, WarliTarpa } from './warli/WarliArt';
import { motion } from 'framer-motion';

const NAV = [
  { label: 'Story', href: '#story' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Specialities', href: '#specialities' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
  { label: 'Order', href: '#order' },
];

const HOURS = [
  { d: 'Monday', h: 'closed' },
  { d: 'Tuesday-Thursday and sunday', h: '1 pm to 12pm' },
  { d: 'Friay-Saturday', h: '1 pm to 1 am' },
];

export default function Footer() {
  const go = (href: string) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  return (
    <footer className="relative overflow-hidden border-t border-cream-100/5 pt-20">
      {/* warli top border */}
      <div className="absolute inset-x-0 top-0 opacity-25">
        <WarliBorder width={1600} height={48} className="h-10 w-full" />
      </div>

      {/* rotating tarpa */}
      <motion.div className="pointer-events-none absolute -right-24 -top-24 opacity-[0.08]" animate={{ rotate: 360 }} transition={{ duration: 160, repeat: Infinity, ease: 'linear' }}>
        <WarliTarpa size={360} />
      </motion.div>

      <div className="container-shell relative">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr]">
          {/* brand */}
          <div>
            <div className="flex items-center gap-3">
              <img src="/thhela-logo.png" alt="THHELA & CO. logo" className="h-14 w-14 rounded-full object-cover ring-1 ring-amber-500/40 shadow-glow" />
              <div>
                <p className="font-display text-2xl text-cream-100">THHELA &amp; CO.</p>
                <p className="text-xs uppercase tracking-ultra text-amber-500">Indian Street Food Café</p>
              </div>
            </div>
            <p className="mt-6 max-w-sm text-pretty text-sm leading-relaxed text-cream-100/50">
              Flavours that tell stories. We have been telling ours since 2025 — one plate of honest,
              flavourful street food at a time.
            </p>
            <div className="mt-6 flex gap-3">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="grid h-11 w-11 place-items-center rounded-full border border-cream-100/10 bg-earth-800/40 text-cream-100 transition-all hover:border-amber-500/50 hover:text-amber-500" aria-label="Instagram">
                <Instagram size={18} />
              </a>
              <a href="https://api.whatsapp.com/send/?phone=918411825109&text&type=phone_number&app_absent=0" target="_blank" rel="noopener noreferrer" className="grid h-11 w-11 place-items-center rounded-full border border-cream-100/10 bg-earth-800/40 text-cream-100 transition-all hover:border-amber-500/50 hover:text-amber-500" aria-label="WhatsApp">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.521.074-.797.372-.275.299-1.051 1.027-1.051 2.504 0 1.478 1.075 2.901 1.225 3.098.149.198 2.096 3.2 5.077 4.486.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-9.763c3.866 0 7.007 3.141 7.007 7.007 0 3.866-3.141 7.007-7.007 7.007-1.22 0-2.368-.312-3.368-.859l-2.48.65.663-2.42C3.984 15.4 3.5 14.23 3.5 12.988c0-3.866 3.141-7.007 7.007-7.007m0-1.5c-4.694 0-8.507 3.813-8.507 8.507 0 1.71.507 3.297 1.377 4.63l-1.015 3.71 3.81-1.001c1.25.681 2.672 1.068 4.185 1.068 4.694 0 8.507-3.813 8.507-8.507S17.113 3.119 12.419 3.119z" /></svg>
              </a>
              <a href="tel:+912266554321" className="grid h-11 w-11 place-items-center rounded-full border border-cream-100/10 bg-earth-800/40 text-cream-100 transition-all hover:border-amber-500/50 hover:text-amber-500" aria-label="Call">
                <Phone size={18} />
              </a>
            </div>
          </div>

          <div>
            <p className="eyebrow mb-5">Explore</p>
            <ul className="space-y-3">
              {NAV.map((n) => (
                <li key={n.href}>
                  <button onClick={() => go(n.href)} className="text-sm text-cream-100/55 transition-colors hover:text-amber-500">{n.label}</button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-5 flex items-center gap-2"><Clock size={13} /> Hours</p>
            <ul className="space-y-3">
              {HOURS.map((h) => (
                <li key={h.d}>
                  <p className="text-sm text-cream-100/55">{h.d}</p>
                  <p className="text-sm font-medium text-cream-100">{h.h}</p>
                </li>
              ))}
            </ul>
          </div>

        </div>


        <div className="flex flex-col items-center justify-between gap-4 border-t border-cream-100/5 py-8 sm:flex-row">
          <p className="text-xs text-cream-100/35">© {new Date().getFullYear()} THHELA &amp; CO. · Crafted with tradition in Mumbai.</p>
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-2 text-xs text-cream-100/55 transition-colors hover:text-amber-500">
            Back to top <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
