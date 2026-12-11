import { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircle, MapPin, Receipt, CheckCircle2, Car } from 'lucide-react';
import { steps } from '../data/content';
import { viewportOnce } from '../lib/motion';

const stepIcons = [MessageCircle, MapPin, Receipt, CheckCircle2, Car];

export default function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  return (
    <section id="how-it-works" className="py-20 md:py-28 bg-graphite-900 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[40rem] h-[40rem] bg-whatsapp/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          className="text-center mb-16"
        >
          <p className="text-whatsapp text-sm font-semibold uppercase tracking-[0.2em] mb-3">
            How PINGOO Works
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Your Ride. Just a Conversation Away.
          </h2>
        </motion.div>

        <div ref={ref} className="relative max-w-4xl mx-auto">
          {/* Connecting line (desktop) */}
          <motion.div
            className="hidden md:block absolute top-6 left-0 right-0 h-px bg-gradient-to-r from-transparent via-whatsapp/40 to-transparent"
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={viewportOnce}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            style={{ transformOrigin: 'center' }}
          />

          <div className="grid md:grid-cols-5 gap-10 md:gap-4">
            {steps.map((step, i) => {
              const Icon = stepIcons[i];
              return (
                <motion.div
                  key={step.title}
                  initial={reduce ? false : { opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewportOnce}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="relative flex md:flex-col items-start md:items-center gap-4 md:text-center"
                >
                  <div className="relative z-10 flex-shrink-0">
                    <motion.div
                      className="w-12 h-12 rounded-2xl bg-whatsapp text-black font-extrabold flex items-center justify-center shadow-whatsapp"
                      whileHover={reduce ? undefined : { scale: 1.1, rotate: -4 }}
                    >
                      <Icon className="w-5 h-5" />
                    </motion.div>
                    <span className="md:hidden ml-1 text-whatsapp font-bold text-sm">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div>
                    <span className="hidden md:block text-whatsapp/60 text-xs font-bold tracking-widest mb-1">
                      STEP {i + 1}
                    </span>
                    <h3 className="text-white font-bold mb-1">{step.title}</h3>
                    <p className="text-sm text-white/60 leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
