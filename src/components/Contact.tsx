import { MapPin, Phone, Mail, Clock, Store, Camera as Instagram, MessageCircle, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Reveal from './Reveal';
import { EASE, viewportOnce } from '@/lib/anim';

// Keyless embed — works on any domain, no API key / billing account required.
const MAP_EMBED_URL = `https://www.google.com/maps?q=18.5512824,73.7515227&z=18&output=embed`;

const CONTACT = [
  {
    icon: MapPin,
    label: 'Visit Us',
    value: 'Shop 10, Teerth Avila Society, Pune 411021',
    href: 'https://www.google.com/maps/place/Thhela+%26+Co/@18.5514625,73.7515099,20.64z/data=!4m8!3m7!1s0x3bc2bf12f27d2dc7:0x94e4ce47db7d482e!8m2!3d18.5512824!4d73.7515227!9m1!1b1!16s%2Fg%2F11n3n40y_s?entry=ttu&g_ep=EgoyMDI2MDgxMi4wIKXMDSoASAFQAw%3D%3D',
    action: 'Open in Maps',
  },
  {
    icon: Phone,
    label: 'Call Us',
    value: '8411825109\n9970334522',
    href: 'tel:8411825109',
    action: 'Call Now',
  },
  {
    icon: Mail,
    label: 'Email Us',
    value: 'atharvas@thelaandco.com\n\n',
    href: 'mailto:atharvas@thelaandco.com',
    action: 'Send Email',
  },
  {
    icon: Clock,
    label: 'Opening Hours',
    value: 'Mon – closed\nFri – Sat: 1pm\u00a0 – 1 am\nTues to thurs and sun-1pm to 1 am',
    href: null,
    action: null,
  },
  {
    icon: Store,
    label: 'Franchise Queries',
    value: 'Want to bring THHELA & Co. to your city?\nWrite to us for franchise details.',
    href: 'https://api.whatsapp.com/send/?phone=918411825109&text&type=phone_number&app_absent=0',
    action: 'Enquire on WhatsApp',
  },
];

const SOCIALS = [
  { icon: Instagram, label: 'Instagram', href: 'https://instagram.com' },
  { icon: MessageCircle, label: 'WhatsApp', href: 'https://api.whatsapp.com/send/?phone=918411825109&text&type=phone_number&app_absent=0' },
];

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-28 lg:py-36">
      <div className="container-shell relative">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <Reveal>
              <span className="eyebrow"><span className="h-px w-8 bg-amber-500" /> Get in Touch</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="display-xl mt-6 text-[clamp(2.2rem,4.5vw,4rem)]">
                Come hungry,<br /><span className="gold-text italic">leave happy.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-md text-cream-100/60">
                Whether you want to book a table, plan a celebration, or just say hello — we are always happy to hear from you.
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-10 flex gap-3">
                {SOCIALS.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="group grid h-12 w-12 place-items-center rounded-full border border-cream-100/10 bg-earth-800/40 text-cream-100 transition-all hover:border-amber-500/50 hover:text-amber-500"
                  >
                    <s.icon size={20} />
                  </a>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {CONTACT.map((c, i) => (
              <motion.div
                key={c.label}
                className="glass group relative flex flex-col rounded-3xl border border-cream-100/5 p-6 transition-all duration-300 hover:border-amber-500/20 hover:bg-cream-100/[0.03]"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ duration: 0.6, ease: EASE, delay: i * 0.08 }}
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full border border-amber-500/20 bg-amber-500/10 text-amber-500">
                  <c.icon size={20} />
                </div>
                <p className="text-xs uppercase tracking-ultra text-cream-100/40">{c.label}</p>
                <p className="mt-2 whitespace-pre-line font-display text-lg leading-snug text-cream-100">{c.value}</p>
                {c.href && c.action && (
                  <a
                    href={c.href}
                    target={c.href.startsWith('http') ? '_blank' : undefined}
                    rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="mt-4 inline-flex items-center gap-1 text-sm text-amber-500 transition-colors hover:text-amber-400"
                  >
                    {c.action} <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                )}
              </motion.div>
            ))}
          </div>

          <Reveal delay={0.3}>
            <div className="glass overflow-hidden rounded-3xl border border-cream-100/5 lg:col-span-2">
              <iframe
                title="THHELA & Co. location on Google Maps"
                src={MAP_EMBED_URL}
                width="100%"
                height="360"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
