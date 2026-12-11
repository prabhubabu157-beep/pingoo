import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Megaphone } from 'lucide-react';
import { publishedAnnouncements } from '../data/announcements';
import { fadeUp, stagger, viewportOnce } from '../lib/motion';

export default function UpdatesPreview() {
  const reduce = useReducedMotion();
  const latest = publishedAnnouncements.slice(0, 3);

  return (
    <section id="updates" className="py-20 md:py-28 bg-graphite-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={stagger}
          animate={reduce ? 'visible' : undefined}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <motion.p
              variants={fadeUp}
              className="text-whatsapp text-sm font-semibold uppercase tracking-[0.2em] mb-3"
            >
              Latest Updates
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="text-3xl md:text-4xl font-extrabold text-white tracking-tight"
            >
              News &amp; Announcements
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-4 text-white/70">
              City launches, service updates and company announcements — all in one place.
            </motion.p>
          </div>
          <motion.a
            variants={fadeUp}
            href="/updates"
            className="btn-ghost inline-flex items-center gap-2 flex-shrink-0"
          >
            View All Updates
            <ArrowRight className="w-4 h-4" />
          </motion.a>
        </motion.div>

        {latest.length === 0 ? (
          <p className="text-white/50 text-center py-10">No announcements published yet.</p>
        ) : (
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={stagger}
            animate={reduce ? 'visible' : undefined}
            className="grid md:grid-cols-3 gap-5"
          >
            {latest.map((a) => (
              <motion.a
                key={a.id}
                href={`/updates?item=${a.id}`}
                variants={fadeUp}
                whileHover={reduce ? undefined : { y: -6 }}
                className="card-dark overflow-hidden p-0 group"
              >
                {a.image && (
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={a.image}
                      alt={a.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  </div>
                )}
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-3 text-xs">
                    <span className="text-whatsapp font-semibold">{a.category}</span>
                    <span className="text-white/40">
                      {new Date(a.date).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                  <h3 className="text-white font-bold mb-2 leading-snug group-hover:text-whatsapp transition-colors">
                    {a.title}
                  </h3>
                  <p className="text-sm text-white/60 leading-relaxed">{a.excerpt}</p>
                </div>
              </motion.a>
            ))}
          </motion.div>
        )}

        {publishedAnnouncements.length === 0 && (
          <div className="card-dark p-10 text-center">
            <Megaphone className="w-8 h-8 text-whatsapp mx-auto mb-3" />
            <p className="text-white/60 text-sm">
              Announcements will appear here. Add them in the announcements content file.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
