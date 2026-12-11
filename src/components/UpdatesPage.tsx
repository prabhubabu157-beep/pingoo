import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, Calendar, Tag, Megaphone } from 'lucide-react';
import { publishedAnnouncements } from '../data/announcements';
import { viewportOnce } from '../lib/motion';

export default function UpdatesPage() {
  const reduce = useReducedMotion();
  const [expanded, setExpanded] = useState<string | null>(
    new URLSearchParams(window.location.search).get('item')
  );

  const dateFmt = (d: string) =>
    new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <main className="bg-graphite-950 min-h-screen pt-28 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <a
          href="/"
          className="inline-flex items-center gap-2 text-white/60 hover:text-whatsapp text-sm mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to home
        </a>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <p className="text-whatsapp text-sm font-semibold uppercase tracking-[0.2em] mb-3">
            PINGOO Updates
          </p>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Latest Updates &amp; Announcements
          </h1>
          <p className="mt-4 text-white/70">
            Company announcements, city launches, service updates and notices from
            the PINGOO team.
          </p>
        </motion.div>

        {publishedAnnouncements.length === 0 ? (
          <div className="card-dark p-10 text-center">
            <Megaphone className="w-8 h-8 text-whatsapp mx-auto mb-3" />
            <p className="text-white/60 text-sm">
              No announcements published yet. Add them in the announcements content file.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {publishedAnnouncements.map((a, i) => {
              const open = expanded === a.id;
              return (
                <motion.article
                  key={a.id}
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewportOnce}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="card-dark overflow-hidden p-0"
                >
                  {a.image && (
                    <div className="relative h-48 md:h-60 overflow-hidden">
                      <img src={a.image} alt={a.title} loading="lazy" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    </div>
                  )}
                  <div className="p-6 md:p-8">
                    <div className="flex flex-wrap items-center gap-3 mb-3 text-xs">
                      <span className="inline-flex items-center gap-1.5 text-whatsapp font-semibold bg-whatsapp/10 border border-whatsapp/20 px-2.5 py-1 rounded-full">
                        <Tag className="w-3 h-3" />
                        {a.category}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-white/50">
                        <Calendar className="w-3 h-3" />
                        {dateFmt(a.date)}
                      </span>
                    </div>
                    <h2 className="text-xl md:text-2xl font-bold text-white mb-3">{a.title}</h2>
                    <p className="text-white/70 leading-relaxed">{a.excerpt}</p>

                    {open && (
                      <motion.div
                        initial={reduce ? false : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="mt-4 space-y-4 border-t border-white/10 pt-4"
                      >
                        {a.content.split('\n\n').map((p, pi) => (
                          <p key={pi} className="text-white/70 leading-relaxed">
                            {p}
                          </p>
                        ))}
                      </motion.div>
                    )}

                    <button
                      onClick={() => setExpanded(open ? null : a.id)}
                      className="mt-4 text-sm font-semibold text-whatsapp hover:text-whatsapp-dark transition-colors"
                    >
                      {open ? 'Show less' : 'Read full update'}
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
