import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  MapPin,
  Car,
  Star,
  ShieldCheck,
  RotateCcw,
  Send,
} from 'lucide-react';

// ------------------------------------------------------------------
// Visual demonstration only. This conversation is an illustration of
// how a PINGOO booking chat works — it is NOT a live booking system,
// and the fare and driver details shown are illustrative examples.
// ------------------------------------------------------------------

type Msg =
  | { kind: 'text'; from: 'user' | 'pingoo'; text: string; time: string }
  | { kind: 'location'; from: 'user'; label: string; address: string; time: string }
  | { kind: 'fare'; from: 'pingoo'; vehicle: string; eta: string; fare: string; time: string }
  | { kind: 'driver'; from: 'pingoo'; name: string; rating: string; vehicle: string; plate: string; eta: string; time: string };

const CONVERSATION: Msg[] = [
  { kind: 'text', from: 'user', text: 'Hi PINGOO! I need a ride.', time: '10:30' },
  {
    kind: 'text',
    from: 'pingoo',
    text: 'Welcome to PINGOO! Where would you like to go?',
    time: '10:30',
  },
  {
    kind: 'location',
    from: 'user',
    label: 'Pickup location',
    address: 'MG Road Metro Station',
    time: '10:31',
  },
  {
    kind: 'location',
    from: 'user',
    label: 'Destination',
    address: 'Kempegowda Airport',
    time: '10:31',
  },
  {
    kind: 'fare',
    from: 'pingoo',
    vehicle: 'Cab',
    eta: '~45 min journey',
    fare: 'Illustrative estimate',
    time: '10:32',
  },
  { kind: 'text', from: 'user', text: 'Please confirm my ride.', time: '10:32' },
  {
    kind: 'driver',
    from: 'pingoo',
    name: 'Illustrative Driver Card',
    rating: '4.9',
    vehicle: 'Sedan',
    plate: 'Example: KA-01-AB-1234',
    eta: 'Arriving in 5 mins',
    time: '10:33',
  },
];

const TYPING_MS = 900;
const READ_MS = 1400;

export default function WhatsAppDemo() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0); // number of visible messages
  const [typing, setTyping] = useState<'user' | 'pingoo' | null>(null);
  const [cycle, setCycle] = useState(0);

  const replay = useCallback(() => {
    setStep(0);
    setTyping(null);
    setCycle((c) => c + 1);
  }, []);

  useEffect(() => {
    if (reduce) {
      setStep(CONVERSATION.length);
      return;
    }
    if (step >= CONVERSATION.length) {
      const restart = setTimeout(replay, 6000);
      return () => clearTimeout(restart);
    }
    const current = CONVERSATION[step];
    const t = setTimeout(() => {
      if (current.kind === 'text' || current.kind === 'location') {
        setTyping(current.from);
        const t2 = setTimeout(() => {
          setTyping(null);
          setStep((s) => s + 1);
        }, TYPING_MS);
        return () => clearTimeout(t2);
      }
      setStep((s) => s + 1);
    }, READ_MS);
    return () => clearTimeout(t);
  }, [step, reduce, cycle, replay]);

  const visible = CONVERSATION.slice(0, step);

  return (
    <div className="relative">
      {/* Glow */}
      <div className="absolute inset-0 bg-whatsapp/20 blur-3xl scale-110 rounded-full pointer-events-none" />

      {/* Phone */}
      <div className="relative bg-zinc-900 rounded-[44px] p-2.5 shadow-2xl ring-1 ring-white/10 max-w-[340px] mx-auto">
        <div className="relative w-full h-[600px] bg-[#0b141a] rounded-[36px] overflow-hidden flex flex-col">
          {/* Header */}
          <div className="bg-[#1f2c34] px-4 py-3 flex items-center gap-3 flex-shrink-0">
            <div className="w-9 h-9 bg-whatsapp rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">P</span>
            </div>
            <div className="flex-1">
              <p className="text-white font-semibold text-sm">PINGOO</p>
              <p className="text-green-300 text-xs flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full" />
                online
              </p>
            </div>
            <ShieldCheck className="w-4 h-4 text-white/40" />
          </div>

          {/* Chat area */}
          <div
            className="flex-1 overflow-y-auto px-3 py-3 space-y-2 bg-chat-bg"
            style={{ backgroundColor: '#0b141a' }}
          >
            <p className="text-center text-[10px] text-white/40 bg-white/5 rounded-full px-3 py-1 mx-auto w-fit">
              This is a sample conversation for illustration
            </p>

            <AnimatePresence initial={false}>
              {visible.map((m, i) => (
                <motion.div
                  key={cycle + '-' + i}
                  initial={reduce ? false : { opacity: 0, y: 14, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {m.kind === 'text' && (
                    <Bubble from={m.from} time={m.time}>
                      {m.text}
                    </Bubble>
                  )}

                  {m.kind === 'location' && (
                    <Bubble from={m.from} time={m.time} wide>
                      <div className="flex items-start gap-2">
                        <div className="w-8 h-8 rounded-lg bg-whatsapp/20 flex items-center justify-center flex-shrink-0">
                          <MapPin className="w-4 h-4 text-whatsapp" />
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-wide text-white/50">
                            {m.label}
                          </p>
                          <p className="text-sm font-medium text-white">{m.address}</p>
                        </div>
                      </div>
                    </Bubble>
                  )}

                  {m.kind === 'fare' && (
                    <Bubble from={m.from} time={m.time} wide>
                      <p className="text-[10px] uppercase tracking-wide text-white/50 mb-1.5">
                        Fare information
                      </p>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-8 rounded-lg bg-whatsapp/20 flex items-center justify-center">
                          <Car className="w-4 h-4 text-whatsapp" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-white">{m.vehicle}</p>
                          <p className="text-xs text-white/60">{m.eta}</p>
                        </div>
                      </div>
                      <p className="text-xs text-white/70 border-t border-white/10 pt-2">
                        {m.fare} — actual fare is confirmed in your booking chat
                      </p>
                    </Bubble>
                  )}

                  {m.kind === 'driver' && (
                    <Bubble from={m.from} time={m.time} wide>
                      <p className="text-[10px] uppercase tracking-wide text-white/50 mb-1.5">
                        Driver information (example)
                      </p>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-9 h-9 rounded-full bg-whatsapp flex items-center justify-center">
                          <Car className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-white">{m.name}</p>
                          <p className="text-xs text-yellow-400 flex items-center gap-1">
                            <Star className="w-3 h-3 fill-yellow-400" /> {m.rating}
                          </p>
                        </div>
                      </div>
                      <p className="text-xs text-white/70">{m.vehicle}</p>
                      <p className="text-xs text-white/70">{m.plate}</p>
                      <p className="text-xs text-whatsapp font-semibold mt-1.5 border-t border-white/10 pt-2">
                        {m.eta}
                      </p>
                    </Bubble>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Typing indicator */}
            <AnimatePresence>
              {typing && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className={`flex ${typing === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`px-3 py-2.5 rounded-2xl flex items-center gap-1 ${
                      typing === 'user' ? 'bg-whatsapp/90' : 'bg-[#1f2c34]'
                    }`}
                  >
                    {[0, 1, 2].map((d) => (
                      <motion.span
                        key={d}
                        className={`w-1.5 h-1.5 rounded-full ${
                          typing === 'user' ? 'bg-white' : 'bg-white/60'
                        }`}
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.18 }}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Input bar */}
          <div className="bg-[#1f2c34] px-3 py-2.5 flex items-center gap-2 flex-shrink-0">
            <div className="flex-1 bg-white/5 rounded-full px-4 py-2 text-xs text-white/40">
              Type a message...
            </div>
            <div className="w-9 h-9 bg-whatsapp rounded-full flex items-center justify-center">
              <Send className="w-4 h-4 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Replay */}
      <div className="flex justify-center mt-4">
        <button
          onClick={replay}
          className="flex items-center gap-2 text-sm text-white/60 hover:text-whatsapp transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          Replay conversation
        </button>
      </div>
    </div>
  );
}

function Bubble({
  from,
  time,
  wide,
  children,
}: {
  from: 'user' | 'pingoo';
  time: string;
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`px-3 py-2 rounded-2xl max-w-[85%] shadow-sm ${
        from === 'user' ? 'bg-[#005c4b] text-white' : 'bg-[#1f2c34] text-white'
      } ${wide ? 'min-w-[190px]' : ''}`}
    >
      <div>{children}</div>
      <p className="text-[10px] text-white/50 mt-1 text-right flex items-center justify-end gap-1">
        {time}
        {from === 'user' && <CheckCircle2 className="w-3 h-3 text-sky-400" />}
      </p>
    </div>
  );
}
