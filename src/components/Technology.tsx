import { motion, useReducedMotion } from 'framer-motion';
import { User, MessageCircle, Cpu, CarFront, BellRing, ChevronRight } from 'lucide-react';
import { techFlow } from '../data/content';
import { viewportOnce } from '../lib/motion';

const flowIcons = [User, MessageCircle, Cpu, CarFront, BellRing];

export default function Technology() {
  const reduce = useReducedMotion();

  return (
    <section className="py-20 md:py-28 bg-graphite-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <p className="text-whatsapp text-sm font-semibold uppercase tracking-[0.2em] mb-3">
            Technology &amp; Innovation
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Technology That Simplifies Every Connection.
          </h2>
          <p className="mt-4 text-white/70">
            The PINGOO ecosystem links customers, WhatsApp, our booking system and
            the driver network into one simple flow.
          </p>
        </motion.div>

        {/* Flow diagram */}
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 sm:gap-2">
            {techFlow.map((t, i) => {
              const Icon = flowIcons[i];
              return (
                <motion.div
                  key={t.label}
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewportOnce}
                  transition={{ duration: 0.5, delay: i * 0.18 }}
                  className="relative flex sm:flex-col items-center sm:text-center gap-3 bg-white/[0.03] border border-white/10 rounded-2xl p-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-whatsapp/10 border border-whatsapp/20 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-whatsapp" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{t.label}</p>
                    <p className="text-xs text-white/60 mt-0.5">{t.desc}</p>
                  </div>
                  {i < techFlow.length - 1 && (
                    <ChevronRight className="hidden sm:block absolute -right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-whatsapp z-10" />
                  )}
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={viewportOnce}
            transition={{ duration: 1.4, ease: 'easeOut' }}
            className="mt-8 h-px bg-gradient-to-r from-transparent via-whatsapp/50 to-transparent"
            style={{ transformOrigin: 'center' }}
          />

          <div className="grid sm:grid-cols-3 gap-4 mt-8 text-center">
            {[
              'WhatsApp-based customer interaction',
              'Digital location sharing in the chat',
              'Fare information through the booking process',
              'Driver information communicated directly',
              'Dedicated driver application',
              'Separate operational management system',
            ].map((item) => (
              <p key={item} className="text-sm text-white/60 bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3">
                {item}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
