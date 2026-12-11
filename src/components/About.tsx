import { motion, useReducedMotion } from 'framer-motion';
import { Eye, Target } from 'lucide-react';
import { about } from '../data/content';
import { fadeUp, stagger, viewportOnce } from '../lib/motion';

export default function About() {
  const reduce = useReducedMotion();
  const anim = reduce ? undefined : 'visible';

  return (
    <section id="about" className="py-20 md:py-28 bg-graphite-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial="hidden"
          animate={anim}
          whileInView="visible"
          viewport={viewportOnce}
          variants={stagger}
          className="max-w-3xl"
        >
          <motion.p
            variants={fadeUp}
            className="text-whatsapp text-sm font-semibold uppercase tracking-[0.2em] mb-3"
          >
            About PINGOO
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="text-3xl md:text-4xl font-extrabold text-white leading-tight tracking-tight"
          >
            {about.headline}
          </motion.h2>
          <div className="mt-6 space-y-4">
            {about.body.map((p, i) => (
              <motion.p key={i} variants={fadeUp} className="text-white/70 leading-relaxed">
                {p}
              </motion.p>
            ))}
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5 mt-12">
          {[
            { icon: Eye, title: 'Our Vision', text: about.vision },
            { icon: Target, title: 'Our Mission', text: about.mission },
          ].map((card, i) => (
            <motion.div
              key={card.title}
              initial={reduce ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="card-dark group"
            >
              <div className="w-11 h-11 rounded-xl bg-whatsapp/10 border border-whatsapp/20 flex items-center justify-center mb-4 group-hover:bg-whatsapp/20 transition-colors">
                <card.icon className="w-5 h-5 text-whatsapp" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{card.title}</h3>
              <p className="text-white/70 leading-relaxed">{card.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
