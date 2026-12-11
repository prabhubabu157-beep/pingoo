import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircle, ArrowRight, Network, Smartphone, Users, Sparkles } from 'lucide-react';
import { driverBenefits } from '../data/content';
import { waDriver, site } from '../data/site';
import { fadeUp, stagger, viewportOnce } from '../lib/motion';

const benefitIcons = [Network, MessageCircle, Smartphone, Users];

export default function Drivers() {
  const reduce = useReducedMotion();

  return (
    <section id="drivers" className="py-20 md:py-28 bg-graphite-900 relative overflow-hidden">
      <div className="absolute -top-20 right-0 w-96 h-96 bg-whatsapp/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={reduce ? false : { opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6 }}
        >
          <p className="text-whatsapp text-sm font-semibold uppercase tracking-[0.2em] mb-3">
            Driver Network
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
            Be Part of the <span className="text-whatsapp">PINGOO Network.</span>
          </h2>
          <p className="mt-5 text-white/70 leading-relaxed">
            PINGOO is building a mobility network that connects passengers and
            drivers through a technology-driven platform.
          </p>
          <p className="mt-3 text-white/70 leading-relaxed">
            Drivers interested in joining the PINGOO network can explore the
            separate driver application and its onboarding process.
          </p>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={stagger}
            animate={reduce ? 'visible' : undefined}
            className="grid sm:grid-cols-2 gap-4 mt-8"
          >
            {driverBenefits.map((b, i) => {
              const Icon = benefitIcons[i];
              return (
                <motion.div key={b.title} variants={fadeUp} className="bg-white/[0.03] border border-white/10 rounded-xl p-4">
                  <div className="w-9 h-9 rounded-lg bg-whatsapp/10 flex items-center justify-center mb-2.5">
                    <Icon className="w-4 h-4 text-whatsapp" />
                  </div>
                  <h4 className="text-white font-semibold text-sm mb-1">{b.title}</h4>
                  <p className="text-xs text-white/60 leading-relaxed">{b.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <motion.a
              href={site.driverAppUrl}
              className="btn-whatsapp inline-flex items-center justify-center gap-2 px-6 py-3"
              whileHover={reduce ? undefined : { scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <Smartphone className="w-5 h-5" />
              Driver Application
              <ArrowRight className="w-4 h-4" />
            </motion.a>
            <motion.a
              href={waDriver}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost inline-flex items-center justify-center gap-2 px-6 py-3"
              whileHover={reduce ? undefined : { scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <MessageCircle className="w-5 h-5" />
              Ask on WhatsApp
            </motion.a>
          </div>
          <p className="mt-3 text-xs text-white/40">
            The driver application link will point to the official PINGOO driver app once published.
          </p>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative"
        >
          <motion.div
            whileHover={reduce ? undefined : { scale: 1.02 }}
            transition={{ duration: 0.3 }}
            className="relative rounded-3xl overflow-hidden"
          >
            <img
              src="https://images.pexels.com/photos/1294364/pexels-photo-1294364.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
              alt="Driver at the wheel"
              loading="lazy"
              className="w-full h-[26rem] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 bg-black/60 backdrop-blur-md border border-white/10 rounded-2xl p-5 flex items-center gap-4">
              <div className="w-12 h-12 bg-whatsapp rounded-xl flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-6 h-6 text-black" />
              </div>
              <div>
                <p className="text-white font-bold">Built with drivers, for drivers</p>
                <p className="text-sm text-white/70">
                  The network grows when drivers succeed.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
