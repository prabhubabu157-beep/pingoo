import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircle, Phone, Mail, MapPin, Globe } from 'lucide-react';
import { site, waBooking } from '../data/site';
import { viewportOnce } from '../lib/motion';

export default function Contact() {
  const reduce = useReducedMotion();

  const cards = [
    {
      icon: MessageCircle,
      label: 'WhatsApp Booking',
      value: site.phone,
      href: waBooking,
      external: true,
    },
    { icon: Phone, label: 'Official Phone', value: site.phone, href: `tel:${site.phone.replace(/\s/g, '')}` },
    { icon: Mail, label: 'Email', value: site.email, href: `mailto:${site.email}` },
    { icon: MapPin, label: 'Office', value: site.office, href: '#cities' },
    { icon: Globe, label: 'Website', value: site.website, href: site.website, external: true },
  ];

  return (
    <section id="contact" className="py-20 md:py-28 bg-graphite-900 relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[36rem] h-[36rem] bg-whatsapp/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          className="max-w-3xl mx-auto text-center mb-12"
        >
          <p className="text-whatsapp text-sm font-semibold uppercase tracking-[0.2em] mb-3">
            Contact
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Let's Make Your Next Journey Simple.
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {cards.map((c, i) => (
            <motion.a
              key={c.label}
              href={c.href}
              target={c.external ? '_blank' : undefined}
              rel={c.external ? 'noopener noreferrer' : undefined}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={reduce ? undefined : { y: -6 }}
              className={`card-dark ${c.label === 'WhatsApp Booking' ? 'bg-whatsapp/10 border-whatsapp/30 sm:col-span-2 lg:col-span-1' : ''}`}
            >
              <div className="w-11 h-11 rounded-xl bg-whatsapp/10 border border-whatsapp/20 flex items-center justify-center mb-4">
                <c.icon className="w-5 h-5 text-whatsapp" />
              </div>
              <p className="text-xs uppercase tracking-wide text-white/50 mb-1">{c.label}</p>
              <p className="font-semibold text-white">{c.value}</p>
            </motion.a>
          ))}
        </div>

        <motion.p
          initial={reduce ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={viewportOnce}
          className="text-center text-xs text-white/40 mt-8"
        >
          Placeholder details — update the contact file with confirmed company
          information before publishing.
        </motion.p>
      </div>
    </section>
  );
}
