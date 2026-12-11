import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircle, FileText, Receipt, MapPin, Car, Smartphone, HeartHandshake } from 'lucide-react';
import { features } from '../data/content';
import { fadeUp, stagger, viewportOnce } from '../lib/motion';

const icons = [MessageCircle, FileText, Receipt, MapPin, Car, HeartHandshake];

export default function WhyChoose() {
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
            Why Choose PINGOO?
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="text-3xl md:text-4xl font-extrabold text-white tracking-tight"
          >
            Designed Around the Conversation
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
          {features.map((f, i) => {
            const Icon = icons[i];
            return (
              <motion.div
                key={f.title}
                variants={fadeUp}
                whileHover={reduce ? undefined : { y: -6 }}
                className="card-dark group"
              >
                <div className="w-11 h-11 rounded-xl bg-whatsapp/10 border border-whatsapp/20 flex items-center justify-center mb-4 group-hover:bg-whatsapp/20 transition-colors">
                  <Icon className="w-5 h-5 text-whatsapp" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{f.title}</h3>
                <p className="text-sm text-white/70 leading-relaxed">{f.desc}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Passenger experience strip */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6 }}
          className="mt-16 card-dark grid lg:grid-cols-2 gap-10 items-center p-8 md:p-12"
        >
          <div>
            <p className="text-whatsapp text-sm font-semibold uppercase tracking-[0.2em] mb-3">
              Passenger Experience
            </p>
            <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-6">
              Everything Begins with a Simple Ping.
            </h3>
            <ul className="space-y-3">
              {[
                'Start a WhatsApp conversation.',
                'Share your travel requirements.',
                'Receive applicable fare information.',
                'Confirm your booking request.',
                'Receive relevant ride and driver information.',
              ].map((item, i) => (
                <motion.li
                  key={item}
                  initial={reduce ? false : { opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={viewportOnce}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-3 text-white/80"
                >
                  <span className="w-6 h-6 rounded-full bg-whatsapp/15 border border-whatsapp/30 flex items-center justify-center text-whatsapp text-xs font-bold flex-shrink-0">
                    {i + 1}
                  </span>
                  {item}
                </motion.li>
              ))}
            </ul>
          </div>

          <div className="relative flex justify-center">
            <motion.div
              animate={reduce ? undefined : { y: [-6, 6, -6] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative"
            >
              <div className="absolute inset-0 bg-whatsapp/15 blur-3xl scale-125 rounded-full" />
              <div className="relative bg-zinc-900 rounded-[36px] p-2 ring-1 ring-white/10 w-52">
                <div className="rounded-[28px] bg-[#0b141a] h-96 flex flex-col overflow-hidden">
                  <div className="bg-[#1f2c34] px-3 py-2.5 flex items-center gap-2">
                    <div className="w-7 h-7 bg-whatsapp rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">P</span>
                    </div>
                    <p className="text-white text-xs font-semibold">PINGOO</p>
                  </div>
                  <div className="flex-1 p-2.5 space-y-1.5">
                    <div className="ml-auto w-3/4 h-8 rounded-xl bg-[#005c4b]" />
                    <div className="w-2/3 h-8 rounded-xl bg-[#1f2c34]" />
                    <div className="ml-auto w-2/3 h-12 rounded-xl bg-[#005c4b]" />
                    <div className="w-3/4 h-12 rounded-xl bg-[#1f2c34]" />
                  </div>
                  <div className="p-2.5 flex items-center gap-2">
                    <div className="flex-1 h-7 rounded-full bg-white/5" />
                    <div className="w-7 h-7 rounded-full bg-whatsapp flex items-center justify-center">
                      <Smartphone className="w-3 h-3 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
