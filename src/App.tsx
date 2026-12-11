import { useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown, ArrowRight, ArrowUpRight, Check, CheckCheck, ChevronDown,
  MapPin, Menu, MessageCircle, Navigation, ShieldCheck, Smartphone,
  Sparkles, Users, WalletCards, X, CarFront, Plane, HelpCircle, Mail,
  Instagram, Facebook, Linkedin, Send, Route, Globe2, Zap,
} from 'lucide-react';
import { announcements, faqs, siteConfig } from './content';

const waLink = (message = 'Hi PINGOO! I would like to know about ride availability.') =>
  `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;

const navItems = [
  ['About', '#about'], ['How it works', '#how-it-works'], ['Services', '#services'],
  ['For drivers', '#drivers'], ['Updates', '#updates'], ['FAQs', '#faqs'],
];

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <a href="#home" className="brand-mark" aria-label={`${siteConfig.legalName} home`}>
           <span className="brand-logo"><img src={siteConfig.logo} alt={siteConfig.legalName} style={{ filter: 'brightness(0) invert(1)' }} /></span>
      {!compact && <span className="brand-tag">{siteConfig.tagline}</span>}
    </a>
  );
}

function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >{children}</motion.div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24);
    handler(); window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);
  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav-wrap">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <a className="button button-green nav-cta" href={waLink('Hi PINGOO! I would like to enquire about a ride.')} target="_blank" rel="noreferrer">
          <MessageCircle size={17} /> Start on WhatsApp
        </a>
        <button className="mobile-menu-button" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <AnimatePresence>
        {open && <motion.nav className="mobile-nav" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
          {navItems.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
          <a className="button button-green" href={waLink()} target="_blank" rel="noreferrer"><MessageCircle size={17} /> Start on WhatsApp</a>
        </motion.nav>}
      </AnimatePresence>
    </header>
  );
}

function ChatDemo() {
  const [step, setStep] = useState(0);
  const reduce = useReducedMotion();
  const messages = [
    { side: 'user', text: 'Hi PINGOO! I need a ride.' },
    { side: 'pingoo', text: 'Hello! 👋 Where would you like to travel from?' },
    { side: 'user', text: 'Pickup: Indiranagar, Bengaluru' },
    { side: 'pingoo', text: 'Thanks! Please share your destination.' },
    { side: 'user', text: 'Drop: MG Road, Bengaluru' },
    { side: 'pingoo', text: 'Your trip details are received. Here is an illustrative fare-information step.' },
  ];
  useEffect(() => {
    if (reduce) { setStep(messages.length); return; }
    const timer = window.setInterval(() => setStep(s => s >= messages.length ? 0 : s + 1), 1900);
    return () => window.clearInterval(timer);
  }, [reduce]);
  return (
    <div className="phone-scene" aria-label="Illustrative WhatsApp booking conversation">
      <motion.div className="orbit orbit-one" animate={reduce ? {} : { rotate: 360 }} transition={{ duration: 32, repeat: Infinity, ease: 'linear' }} />
      <motion.div className="orbit orbit-two" animate={reduce ? {} : { rotate: -360 }} transition={{ duration: 42, repeat: Infinity, ease: 'linear' }} />
      <motion.div className="float-chip chip-location" animate={reduce ? {} : { y: [0, -9, 0] }} transition={{ duration: 4, repeat: Infinity }}><MapPin size={15} /> Location shared</motion.div>
      <motion.div className="float-chip chip-fare" animate={reduce ? {} : { y: [0, 8, 0] }} transition={{ duration: 4.5, repeat: Infinity }}><WalletCards size={15} /> Fare information</motion.div>
      <div className="phone-frame">
        <div className="phone-notch" />
        <div className="chat-topbar">
          <div className="chat-avatar">P<span /></div>
          <div><strong>PINGOO</strong><small>WhatsApp booking assistant</small></div>
          <MessageCircle size={19} className="chat-top-icon" />
        </div>
        <div className="chat-body">
          <div className="chat-date">TODAY</div>
          <AnimatePresence initial={false}>
            {messages.slice(0, step).map((message, index) => (
              <motion.div key={index} className={`chat-bubble ${message.side}`} initial={{ opacity: 0, y: 12, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: .28 }}>
                {message.text}<small>{`10:${String(31 + index).padStart(2, '0')}`} {message.side === 'user' && <CheckCheck size={12} />}</small>
              </motion.div>
            ))}
          </AnimatePresence>
          {step > 0 && step < messages.length && <div className="typing-bubble"><i /><i /><i /></div>}
          {step === messages.length && <motion.div className="chat-fare-card" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            <div className="fare-card-heading"><Route size={15} /> TRIP SUMMARY DEMO</div>
            <div className="fare-route"><span /><div><b>Indiranagar</b><small>Pickup location</small><b>MG Road</b><small>Destination</small></div></div>
            <div className="fare-note">Illustrative flow — actual fare and ride confirmation are shared through the official booking process.</div>
          </motion.div>}
        </div>
        <div className="chat-input"><span>Message</span><div><Send size={15} /></div></div>
      </div>
      <div className="demo-caption"><span className="pulse-dot" /> An illustrative booking journey</div>
    </div>
  );
}

function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-grid-bg" />
      <div className="hero-glow" />
      <div className="container hero-layout">
        <div className="hero-copy">
          <motion.div className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .15 }}><span className="pulse-dot" /> A new way to connect with mobility</motion.div>
          <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .25, duration: .7 }}>
            Your journey<br />starts with a <em>Ping.</em>
          </motion.h1>
          <motion.p className="hero-lead" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .38 }}>
            Meet PINGOO — a WhatsApp-first way to connect with everyday rides. Start a conversation, share your trip details and follow the booking journey in a familiar place.
          </motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .48 }}>
            <a className="button button-green button-large" href={waLink('Hi PINGOO! I would like to know about ride availability.')} target="_blank" rel="noreferrer"><MessageCircle size={19} /> Start on WhatsApp <ArrowUpRight size={17} /></a>
            <a className="button button-ghost button-large" href="#how-it-works">See how it works <ArrowDown size={17} /></a>
          </motion.div>
          <motion.div className="hero-proof" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .7 }}>
            <div className="proof-icon"><Smartphone size={17} /></div><span>WhatsApp-first experience</span><b />
            <div className="proof-icon"><MessageCircle size={17} /></div><span>Simple conversation flow</span>
          </motion.div>
        </div>
        <ChatDemo />
      </div>
      <div className="hero-bottom container"><span>MOVE THROUGH YOUR DAY, THE PINGOO WAY</span><span className="scroll-line" /></div>
    </section>
  );
}

const steps = [
  { n: '01', icon: MessageCircle, title: 'Say hello', text: 'Open the official PINGOO WhatsApp chat and tell us you need a ride.' },
  { n: '02', icon: MapPin, title: 'Share your trip', text: 'Send your pickup point and destination in the conversation.' },
  { n: '03', icon: WalletCards, title: 'Review fare details', text: 'Receive the applicable fare information for the trip you requested.' },
  { n: '04', icon: Check, title: 'Confirm your request', text: 'Follow the chat instructions. Ride confirmation depends on availability and assignment.' },
  { n: '05', icon: Navigation, title: 'Get ride information', text: 'When a driver is assigned, relevant driver and vehicle details are communicated.' },
];

function SectionHeading({ kicker, title, text, centered = true }: { kicker: string; title: React.ReactNode; text?: string; centered?: boolean }) {
  return <div className={`section-heading ${centered ? 'centered' : ''}`}><span className="section-kicker">{kicker}</span><h2>{title}</h2><div className="run-line" />{text && <p>{text}</p>}</div>;
}

const tickerItems = [
  [MessageCircle, 'Ping. Connect. Go.'],
  [MapPin, 'WhatsApp-first ride booking'],
  [Zap, 'Autos & cabs'],
  [Sparkles, 'Growing across cities'],
] as const;

function TickerStrip() {
  const row = (
    <div className="ticker-track" aria-hidden>
      {tickerItems.map(([Icon, label]) => (
        <span className="ticker-item" key={label}><Icon size={15} /> {label}</span>
      ))}
    </div>
  );
  return <div className="ticker-strip"><div style={{ display: 'flex', width: '100%' }}>{row}{row}{row}</div></div>;
}

function HowItWorks() {
  return <section id="how-it-works" className="section section-dark"><div className="container">
    <SectionHeading kicker="THE PINGOO FLOW" title={<>A few messages.<br /><em>A clearer journey.</em></>} text="The website explains the journey. Your actual ride request and confirmation happen through the official WhatsApp conversation." />
    <div className="steps-grid">{steps.map((step, i) => <Reveal key={step.n} delay={i * .07}><article className="step-card"><div className="step-top"><span>{step.n}</span><step.icon size={22} /></div><h3>{step.title}</h3><p>{step.text}</p>{i < steps.length - 1 && <div className="step-connector"><ArrowRight size={15} /></div>}</article></Reveal>)}</div>
    <div className="flow-footnote"><ShieldCheck size={17} /> Demo only: this animation does not create a live booking or guarantee a driver assignment.</div>
  </div></section>;
}

const features = [
  { icon: MessageCircle, title: 'Familiar channel', text: 'Start with a WhatsApp conversation instead of learning a new customer interface.' },
  { icon: MapPin, title: 'Location-led details', text: 'Share your pickup and destination directly in the booking conversation.' },
  { icon: WalletCards, title: 'Fare information', text: 'Review the applicable fare details communicated for your requested trip.' },
  { icon: Users, title: 'Ride information', text: 'Receive relevant driver and vehicle information when a ride is assigned.' },
  { icon: Smartphone, title: 'Simple customer journey', text: 'Keep the customer-facing interaction centred around a familiar messaging experience.' },
  { icon: HeadphonesIcon, title: 'A clear contact path', text: 'Use the official WhatsApp channel for enquiries and booking communication.' },
];
function HeadphonesIcon({ size = 20 }: { size?: number }) { return <HelpCircle size={size} />; }

function AboutFeatures() {
  return <section id="about" className="section section-black"><div className="container about-layout">
    <Reveal className="about-intro"><span className="section-kicker">MEET PINGOO</span><h2>Mobility that begins with a <em>conversation.</em></h2><p>PINGOO is building a customer-friendly mobility experience around a channel people already know — WhatsApp. The idea is straightforward: make it easier to begin a ride request, share trip details and receive relevant information through one conversation.</p><p>We are focused on making the process approachable, clear and convenient as the PINGOO network develops.</p><a className="text-link" href="#services">Explore the PINGOO experience <ArrowRight size={17} /></a></Reveal>
    <div className="feature-grid">{features.map((item, i) => <Reveal key={item.title} delay={i * .055}><article className="feature-card"><div className="feature-icon"><item.icon size={21} /></div><h3>{item.title}</h3><p>{item.text}</p></article></Reveal>)}</div>
  </div></section>;
}

const services = [
  { icon: CarFront, title: 'Auto rides', label: 'EVERYDAY CITY TRAVEL', text: 'A convenient option for short, everyday journeys, subject to availability in your area.' },
  { icon: CarFront, title: 'Cab rides', label: 'PERSONAL & CITY TRAVEL', text: 'Connect through WhatsApp to enquire about cab options for your travel requirements.' },
  { icon: Plane, title: 'Airport travel', label: 'AIRPORT CONNECTIONS', text: 'Enquire about airport pickup or drop requirements. Availability and trip terms are confirmed in the booking conversation.' },
  { icon: Route, title: 'Outstation trips', label: 'LONGER JOURNEYS', text: 'Ask about intercity travel requirements and receive information based on service availability.' },
];
function Services() {
  return <section id="services" className="section section-dark"><div className="container"><SectionHeading kicker="OUR MOBILITY CATEGORIES" title={<>One connection for<br /><em>different journeys.</em></>} text="Explore the types of travel you can enquire about through PINGOO. Specific services may vary by city and operating availability." />
    <div className="services-grid">{services.map((s, i) => <Reveal key={s.title} delay={i * .08}><article className="service-card"><div className="service-card-top"><div className="service-icon"><s.icon size={24} /></div><span>0{i + 1}</span></div><small>{s.label}</small><h3>{s.title}</h3><p>{s.text}</p><a href={waLink(`Hi PINGOO! I would like to enquire about ${s.title.toLowerCase()}.`)} target="_blank" rel="noreferrer" aria-label={`Enquire about ${s.title}`}><ArrowUpRight size={19} /></a></article></Reveal>)}</div>
  </div></section>;
}

function DriverSection() {
  return <section id="drivers" className="section driver-section"><div className="container driver-layout"><Reveal className="driver-copy"><span className="section-kicker">FOR DRIVER PARTNERS</span><h2>Good journeys need great <em>people.</em></h2><p>PINGOO is building a driver network to support its mobility experience. Driver onboarding is handled separately through the PINGOO driver application — not through this website.</p><div className="driver-points"><span><Check size={16} /> Separate driver app</span><span><Check size={16} /> Dedicated onboarding flow</span><span><Check size={16} /> Driver information managed in the driver platform</span></div>{siteConfig.driverAppUrl ? <a className="button button-green" href={siteConfig.driverAppUrl} target="_blank" rel="noreferrer">Open driver app <ArrowUpRight size={17} /></a> : <span className="app-link-pending">Driver app link will be added here.</span>}</Reveal>
    <Reveal className="driver-visual"><div className="driver-visual-orb"><Users size={48} /></div><div className="driver-mini-card"><div className="mini-avatar">P</div><div><b>PINGOO Driver Network</b><small>Separate application experience</small></div><span className="mini-status">APP</span></div><div className="driver-visual-caption"><Sparkles size={15} /> Built around a dedicated driver journey</div></Reveal></div></section>;
}

function Updates() {
  return <section id="updates" className="section section-black"><div className="container"><SectionHeading kicker="FROM PINGOO" title={<>The latest from<br /><em>our journey.</em></>} text="Company announcements, service availability and launch information will be shared here as they are confirmed." />
    <div className="updates-grid">{announcements.map((item, i) => <Reveal key={item.title} delay={i * .1}><article className="update-card"><div className="update-meta"><span>{item.category}</span><small>{item.date}</small></div><h3>{item.title}</h3><p>{item.excerpt}</p><div className="update-status"><span className="pulse-dot" /> {item.status}</div></article></Reveal>)}</div>
    <p className="edit-hint">Website updates are maintained in <code>src/content.ts</code> so announcements can be changed without editing the page layout.</p>
  </div></section>;
}

function Faqs() {
  const [active, setActive] = useState<number | null>(0);
  return <section id="faqs" className="section section-dark"><div className="container faq-layout"><div><SectionHeading centered={false} kicker="NEED TO KNOW" title={<>Questions, <em>answered.</em></>} text="A quick guide to how the PINGOO customer and driver journeys are designed to work." /><a className="text-link" href={waLink('Hi PINGOO! I have a question.')} target="_blank" rel="noreferrer">Ask us on WhatsApp <ArrowUpRight size={17} /></a></div>
    <div className="faq-list">{faqs.map((faq, i) => <div className={`faq-item ${active === i ? 'active' : ''}`} key={faq.question}><button onClick={() => setActive(active === i ? null : i)} aria-expanded={active === i}><span>{faq.question}</span><ChevronDown size={19} /></button><AnimatePresence>{active === i && <motion.div className="faq-answer" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}><p>{faq.answer}</p></motion.div>}</AnimatePresence></div>)}</div>
  </div></section>;
}

function Contact() {
  return <section id="contact" className="contact-section"><div className="container contact-layout"><div><span className="section-kicker">LET'S CONNECT</span><h2>Have a journey<br />in mind? <em>Ping us.</em></h2><p>For ride enquiries and general information, start a conversation through the official PINGOO WhatsApp channel.</p><a className="button button-green button-large" href={waLink()} target="_blank" rel="noreferrer"><MessageCircle size={19} /> Chat with PINGOO <ArrowUpRight size={17} /></a></div><div className="contact-card"><p className="contact-company-name">{siteConfig.legalName}</p><div className="contact-row"><div className="contact-icon"><MessageCircle size={19} /></div><div><small>WHATSAPP / PHONE</small><a href={`https://wa.me/${siteConfig.whatsappNumber}`} target="_blank" rel="noreferrer">{siteConfig.phone}</a></div></div><div className="contact-row"><div className="contact-icon"><MapPin size={19} /></div><div><small>REGISTERED OFFICE</small><span>{siteConfig.registeredAddress}</span></div></div><div className="contact-row"><div className="contact-icon"><Mail size={19} /></div><div><small>EMAIL</small><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></div></div><div className="contact-row"><div className="contact-icon"><Globe2 size={19} /></div><div><small>WEBSITE</small><span>Official PINGOO website</span></div></div></div></div></section>;
}

function Footer() {
  const social = [
    { icon: Instagram, href: siteConfig.social.instagram, label: 'Instagram' },
    { icon: Facebook, href: siteConfig.social.facebook, label: 'Facebook' },
    { icon: Linkedin, href: siteConfig.social.linkedin, label: 'LinkedIn' },
  ].filter((item) => item.href !== '#');
  return <footer className="site-footer"><div className="container"><div className="footer-main"><div><Brand /><p className="footer-about">A WhatsApp-first mobility experience. Start with a ping and follow your journey through a familiar conversation.</p><p className="footer-address"><MapPin size={13} /> {siteConfig.registeredAddress}</p><div className="footer-social">{social.length ? social.map(({ icon: Icon, href, label }) => <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}><Icon size={17} /></a>) : <span>Social channels coming soon</span>}</div></div><div className="footer-links"><div><b>Explore</b><a href="#about">About PINGOO</a><a href="#services">Services</a><a href="#how-it-works">How it works</a></div><div><b>Information</b><a href="#drivers">Driver network</a><a href="#updates">Latest updates</a><a href="#faqs">FAQs</a></div><div><b>Connect</b><a href="#contact">Contact us</a><a href={waLink()} target="_blank" rel="noreferrer">WhatsApp</a></div></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} PINGOO. All rights reserved.</span><span>{siteConfig.tagline}</span></div></div></footer>;
}

function FloatingWhatsApp() {
  return <motion.a className="floating-wa" href={waLink()} target="_blank" rel="noreferrer" aria-label="Contact PINGOO on WhatsApp" initial={{ scale: 0 }} animate={{ scale: 1 }} whileHover={{ scale: 1.08 }} whileTap={{ scale: .94 }}><MessageCircle size={25} /><span>Chat with us</span></motion.a>;
}

export default function App() {
  useEffect(() => {
    document.title = 'PINGOO | Ping. Connect. Go.';
    const description = 'Discover PINGOO, a WhatsApp-first mobility experience. Start a ride enquiry, share trip details and receive booking information through a familiar conversation.';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement('meta'); meta.setAttribute('name', 'description'); document.head.appendChild(meta); }
    meta.setAttribute('content', description);
  }, []);
  return <div className="app-shell"><Navbar /><main><Hero /><TickerStrip /><HowItWorks /><AboutFeatures /><Services /><DriverSection /><Updates /><Faqs /><TickerStrip /><Contact /></main><Footer /><FloatingWhatsApp /></div>;
}
