import { motion, useReducedMotion } from 'framer-motion';
import { Car, Plane, MapPin, Route, Briefcase, Info } from 'lucide-react';
import { services, type Service } from '../data/services';
import { fadeUp, stagger, viewportOnce } from '../lib/motion';

const icons = [Car, Car, MapPin, Plane, Route, Briefcase];

function ServiceCard({ service, icon: Icon }: { service: Service; icon: typeof Car }) {
  const reduce = useReducedMotion();
  const available = service.status === 'available';

  return (
    <motion.div
      variants={fadeUp}
      whileHover={reduce ? undefined : { y: -6 }}
      transition={{ duration: 0.25 }}
      className="card-dark overflow-hidden p-0 group"
    >
      <div className="relative h-44 overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          loading="lazy"
          className={`w-full h-full object-cover transition-transform duration-500 ${
            reduce ? '' : 'group-hover:scale-105'
          } ${available ? '' : 'grayscale-[40%]'}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <span
          className={`absolute top-3 right-3 text-[11px] font-semibold uppercase tracking-wide px-2.5 py-1 rounded-full ${
            available
              ? 'bg-whatsapp text-black'
              : 'bg-white/10 text-white/80 border border-white/20 backdrop-blur'
          }`}
        >
          {available ? 'Available' : 'Upcoming'}
        </span>
        <div className="absolute bottom-3 left-4 flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-white/10 backdrop-blur border border-white/20 flex items-center justify-center">
            <Icon className="w-4 h-4 text-whatsapp" />
          </div>
          <h3 className="text-white font-bold">{service.title}</h3>
        </div>
      </div>
      <div className="p-5">
        <p className="text-sm text-white/70 leading-relaxed">{service.desc}</p>
      </div>
    </motion.div>
  );
}

export default function Services() {
  const reduce = useReducedMotion();

  return (
    <section id="services" className="py-20 md:py-28 bg-graphite-950">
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
            Our Services
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="text-3xl md:text-4xl font-extrabold text-white tracking-tight"
          >
            Mobility for Every Kind of Journey
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-white/70">
            From everyday city rides to long-distance travel, PINGOO is building
            services around the way people actually move.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={stagger}
          animate={reduce ? 'visible' : undefined}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {services.map((s, i) => (
            <ServiceCard key={s.title} service={s} icon={icons[i]} />
          ))}
        </motion.div>

        <motion.p
          initial={reduce ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={viewportOnce}
          className="mt-8 flex items-start gap-2 text-xs text-white/50 max-w-2xl mx-auto text-center justify-center"
        >
          <Info className="w-4 h-4 flex-shrink-0 mt-0.5 text-whatsapp" />
          Services marked "Upcoming" are planned and subject to launch. Availability
          varies by city — check the Operating Locations section or ask us on WhatsApp.
        </motion.p>
      </div>
    </section>
  );
}
