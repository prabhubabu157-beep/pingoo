import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Menu, X, MessageCircle } from 'lucide-react';
import { site, waBooking } from '../data/site';

const links = [
  { label: 'About', href: '/#about' },
  { label: 'Services', href: '/#services' },
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'Drivers', href: '/#drivers' },
  { label: 'Cities', href: '/#cities' },
  { label: 'Updates', href: '/updates' },
  { label: 'Contact', href: '/#contact' },
];

const isHome = () => window.location.pathname === '/' || window.location.pathname === '';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const home = isHome();
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navClass = scrolled || !home
    ? 'bg-black/90 backdrop-blur-md shadow-lg'
    : 'bg-transparent';

  const linkColor = scrolled || !home ? 'text-white/70 hover:text-white' : 'text-white/90 hover:text-white';

  return (
    <motion.nav
      initial={reduce ? false : { y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${navClass}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <a href="/" className="flex items-center gap-2.5" aria-label="PINGOO home">
            <div className="w-9 h-9 rounded-xl bg-whatsapp flex items-center justify-center shadow-whatsapp">
              <span className="text-white font-extrabold text-lg">P</span>
            </div>
            <div className="leading-none">
              <span className="text-white font-extrabold text-lg tracking-wide">PINGOO</span>
              <span className="hidden sm:block text-[10px] uppercase tracking-[0.2em] text-whatsapp mt-0.5">
                {site.tagline}
              </span>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-7">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className={`text-sm font-medium transition-colors ${linkColor}`}
              >
                {l.label}
              </a>
            ))}
            <motion.a
              href={waBooking}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp flex items-center gap-2 text-sm px-4 py-2"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <MessageCircle className="w-4 h-4" />
              Start on WhatsApp
            </motion.a>
          </div>

          <button
            className="lg:hidden p-2 text-white"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-black/95 backdrop-blur-md overflow-hidden border-t border-white/10"
          >
            <div className="px-4 py-4 space-y-1">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-2.5 text-white/80 hover:text-whatsapp font-medium"
                >
                  {l.label}
                </a>
              ))}
              <a
                href={waBooking}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp flex items-center justify-center gap-2 w-full mt-2"
                onClick={() => setOpen(false)}
              >
                <MessageCircle className="w-5 h-5" />
                Start on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
