import { motion, useReducedMotion } from 'framer-motion';
import { ShieldCheck, MessageCircle, Phone, Mail } from 'lucide-react';
import { trustItems } from '../data/content';
import { site, waBooking } from '../data/site';
import { fadeUp, stagger, viewportOnce } from '../lib/motion';

const icons = [ShieldCheck, MessageCircle, ShieldCheck, Phone, Mail];

export default function Trust() {
  const reduce = useReducedMotion();

  return (
    <section className="py-20 md:py-28 bg-graphite-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={stagger}
          animate={reduce ? 'visible' : undefined}
          className="max-w-3xl mx-auto text-center mb-12"
        >
          <motion.p
            variants={fadeUp}
            className="text-whatsapp text-sm font-semibold uppercase tracking-[0.2em] mb-3"
          >
            Customer Trust &amp; Support
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="text-3xl md:text-4xl font-extrabold text-white tracking-tight"
          >
            Here When You Need Us
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={stagger}
          animate={reduce ? 'visible' : undefined}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {trustItems.map((t, i) => {
            const Icon = icons[i];
            return (
              <motion.div key={t.title} variants={fadeUp} className="card-dark">
                <div className="w-11 h-11 rounded-xl bg-whatsapp/10 border border-whatsapp/20 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-whatsapp" />
                </div>
                <h3 className="text-base font-bold text-white mb-2">{t.title}</h3>
                <p className="text-sm text-white/70 leading-relaxed">{t.desc}</p>
              </motion.div>
            );
          })}

          <motion.a
            variants={fadeUp}
            href={waBooking}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={reduce ? undefined : { y: -6 }}
            className="card-dark group bg-whatsapp/10 border-whatsapp/30 flex flex-col justify-between"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-whatsapp flex items-center justify-center mb-4">
                <MessageCircle className="w-5 h-5 text-black" />
              </div>
              <h3 className="text-base font-bold text-white mb-2">Talk to us on WhatsApp</h3>
              <p className="text-sm text-white/70 leading-relaxed">
                The fastest way to reach PINGOO. Message us at {site.phone}.
              </p>
            </div>
            <span className="mt-4 text-sm font-semibold text-whatsapp group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
              Start a conversation →
            </span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
