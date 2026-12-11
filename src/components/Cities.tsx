import { motion, useReducedMotion } from 'framer-motion';
import { MapPin, Clock } from 'lucide-react';
import { cities } from '../data/cities';
import { fadeUp, stagger, viewportOnce } from '../lib/motion';

export default function Cities() {
  const reduce = useReducedMotion();

  return (
    <section id="cities" className="py-20 md:py-28 bg-graphite-900">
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
            Operating Locations
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="text-3xl md:text-4xl font-extrabold text-white tracking-tight"
          >
            Growing Across Cities. Connecting More Journeys.
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={stagger}
          animate={reduce ? 'visible' : undefined}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {cities.map((city) => (
            <motion.div
              key={city.name}
              variants={fadeUp}
              whileHover={reduce ? undefined : { y: -6 }}
              className="card-dark overflow-hidden p-0 group"
            >
              {city.image && (
                <div className="relative h-36 overflow-hidden">
                  <img
                    src={city.image}
                    alt={city.name}
                    loading="lazy"
                    className={`w-full h-full object-cover transition-transform duration-500 ${
                      reduce ? '' : 'group-hover:scale-105'
                    } ${city.status === 'upcoming' ? 'grayscale-[50%]' : ''}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <span
                    className={`absolute top-3 right-3 text-[11px] font-semibold uppercase tracking-wide px-2.5 py-1 rounded-full flex items-center gap-1 ${
                      city.status === 'operating'
                        ? 'bg-whatsapp text-black'
                        : 'bg-white/10 text-white/80 border border-white/20 backdrop-blur'
                    }`}
                  >
                    {city.status === 'operating' ? (
                      'Operating'
                    ) : (
                      <>
                        <Clock className="w-3 h-3" /> Upcoming
                      </>
                    )}
                  </span>
                </div>
              )}
              <div className="p-5">
                <h3 className="flex items-center gap-2 text-white font-bold mb-1.5">
                  <MapPin className="w-4 h-4 text-whatsapp" />
                  {city.name}
                </h3>
                <p className="text-sm text-white/70 leading-relaxed">{city.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
