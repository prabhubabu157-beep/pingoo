import { Instagram, Facebook, Linkedin, Twitter, Heart } from 'lucide-react';
import { site, waBooking } from '../data/site';

const columns = [
  {
    title: 'Company',
    links: [
      { label: 'About PINGOO', href: '/#about' },
      { label: 'Our Vision', href: '/#about' },
      { label: 'Our Services', href: '/#services' },
      { label: 'Latest Updates', href: '/updates' },
    ],
  },
  {
    title: 'Passengers',
    links: [
      { label: 'How It Works', href: '/#how-it-works' },
      { label: 'WhatsApp Booking', href: waBooking },
      { label: 'FAQ', href: '/#faq' },
      { label: 'Contact', href: '/#contact' },
    ],
  },
  {
    title: 'Drivers',
    links: [
      { label: 'Driver Network', href: '/#drivers' },
      { label: 'Driver Application', href: '/#drivers' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms and Conditions', href: '#' },
      { label: 'Cancellation Policy', href: '#' },
    ],
  },
];

const socials = [
  { icon: Instagram, href: site.social.instagram, label: 'Instagram' },
  { icon: Facebook, href: site.social.facebook, label: 'Facebook' },
  { icon: Linkedin, href: site.social.linkedin, label: 'LinkedIn' },
  { icon: Twitter, href: site.social.twitter, label: 'Twitter' },
];

export default function Footer() {
  return (
    <footer className="bg-graphite-950 border-t border-white/10 pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-10">
          <div className="col-span-2 md:col-span-2">
            <a href="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-whatsapp flex items-center justify-center">
                <span className="text-white font-extrabold text-lg">P</span>
              </div>
              <div className="leading-none">
                <span className="text-white font-extrabold text-lg">PINGOO</span>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-whatsapp mt-0.5">
                  {site.tagline}
                </span>
              </div>
            </a>
            <p className="text-white/60 text-sm mb-4 max-w-xs leading-relaxed">
              A technology-driven mobility platform. Your ride-booking journey
              begins with a simple WhatsApp conversation.
            </p>
            <div className="flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-whatsapp hover:text-black text-white/70 transition-colors"
                >
                  <s.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-white font-semibold text-sm mb-3">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      target={l.href.startsWith('http') ? '_blank' : undefined}
                      rel={l.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="text-white/60 text-sm hover:text-whatsapp transition-colors"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-white/50 text-sm">
            © {new Date().getFullYear()} {site.brand}. All Rights Reserved.
          </p>
          <p className="text-white/40 text-xs">
            Proprietor: {site.proprietor} · Made with{' '}
            <Heart className="w-3 h-3 text-red-500 fill-red-500 inline" /> in India
          </p>
        </div>
      </div>
    </footer>
  );
}
