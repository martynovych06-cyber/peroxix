import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaTelegram } from 'react-icons/fa';
import { Clock, Flame } from 'lucide-react';

const PARTICLES = [
  { left: '12%', top: '22%', size: 3, dur: 4.2, delay: 0 },
  { left: '28%', top: '55%', size: 2, dur: 3.8, delay: 0.6 },
  { left: '60%', top: '18%', size: 4, dur: 5.0, delay: 1.1 },
  { left: '75%', top: '65%', size: 2, dur: 3.5, delay: 0.3 },
  { left: '88%', top: '35%', size: 3, dur: 4.5, delay: 0.8 },
  { left: '45%', top: '78%', size: 2, dur: 3.9, delay: 1.5 },
  { left: '5%',  top: '70%', size: 2, dur: 4.8, delay: 0.2 },
  { left: '92%', top: '80%', size: 3, dur: 3.6, delay: 1.0 },
];

function getTimeUntilMidnight() {
  const now = new Date();
  const midnight = new Date();
  midnight.setHours(24, 0, 0, 0);
  const diff = midnight.getTime() - now.getTime();
  return {
    h: Math.floor(diff / 3_600_000),
    m: Math.floor((diff % 3_600_000) / 60_000),
    s: Math.floor((diff % 60_000) / 1_000),
  };
}

function pad(n: number) {
  return String(n).padStart(2, '0');
}

export default function Hero() {
  const [time, setTime] = useState(getTimeUntilMidnight);
  useEffect(() => {
    const id = setInterval(() => setTime(getTimeUntilMidnight()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative min-h-screen bg-[#0a0f1e] flex flex-col overflow-hidden">
      {/* Background glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-blue-600/[0.18] rounded-full blur-[140px]" />
        <div className="absolute bottom-10 right-0 w-[450px] h-[450px] bg-indigo-600/[0.12] rounded-full blur-[100px]" />
        <div className="absolute top-1/3 left-0 w-[300px] h-[300px] bg-cyan-500/[0.08] rounded-full blur-[80px]" />
      </div>
      <div className="absolute inset-0 opacity-[0.035] pointer-events-none grid-pattern" />

      {PARTICLES.map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-blue-400/50 pointer-events-none"
          style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
          animate={{ y: [-18, 18, -18], opacity: [0.2, 0.9, 0.2] }}
          transition={{ repeat: Infinity, duration: p.dur, delay: p.delay, ease: 'easeInOut' }}
        />
      ))}

      <div className="relative z-10 flex-1 flex flex-col justify-center max-w-6xl mx-auto w-full px-5 sm:px-8 pt-32 pb-16">
        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-12 lg:gap-20">

          {/* ── LEFT: Text ── */}
          <motion.div
            className="flex-1 min-w-0 text-center md:text-left"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
          >
            <motion.div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-300 text-xs font-semibold tracking-widest uppercase mb-6"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
              MACHEREY-NAGEL · REF 91319
            </motion.div>

            <h1 className="font-display font-bold leading-[1.05] mb-5">
              <span className="block text-5xl sm:text-6xl lg:text-7xl gradient-text">QUANTOFIX®</span>
              <span className="block text-2xl sm:text-3xl text-blue-400/80 font-medium mt-2 tracking-wide">Peroxide 25</span>
            </h1>

            <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-8 max-w-sm mx-auto md:mx-0">
              Profesjonalne paski testowe do pomiaru H₂O₂. Wynik w 15 sekund. Produkcja Niemcy.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
              <motion.a
                href="https://t.me/peroxix"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-base h-14 px-8 rounded-2xl transition-all shadow-xl shadow-blue-900/50"
                data-testid="button-hero-telegram"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <FaTelegram className="w-5 h-5 flex-shrink-0" />
                Zamów na Telegram
              </motion.a>
              <a
                href="#zalety"
                className="inline-flex items-center justify-center gap-2 text-gray-400 hover:text-white font-medium text-sm h-14 px-6 rounded-2xl border border-white/10 hover:border-white/25 transition-all"
              >
                Dowiedz się więcej ↓
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 mt-9 pt-9 border-t border-white/[0.08]">
              {[
                { val: '15s',  label: 'Czas wyniku' },
                { val: '95%', label: 'Dokładność' },
                { val: '100', label: 'Testów' },
                { val: '🇩🇪',  label: 'Produkcja' },
              ].map((s) => (
                <div key={s.val} className="text-center">
                  <div className="text-xl font-bold text-white">{s.val}</div>
                  <div className="text-[11px] text-gray-500 uppercase tracking-wider mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ── RIGHT: Image + floating price chips ── */}
          <motion.div
            className="flex-shrink-0 w-[280px] sm:w-[320px] md:w-[300px] lg:w-[360px]"
            initial={{ opacity: 0, scale: 0.88, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          >
            {/* Float wrapper — everything moves together */}
            <motion.div
              className="relative"
              animate={{ y: [-10, 10, -10] }}
              transition={{ repeat: Infinity, duration: 6.5, ease: 'easeInOut' }}
            >
              {/* Glow behind image */}
              <div className="absolute inset-0 bg-blue-500/25 rounded-full blur-[70px] scale-75 pointer-events-none" />
              <div className="absolute inset-0 bg-indigo-400/10 rounded-full blur-[110px] pointer-events-none" />

              {/* Product image */}
              <img
                src="/product.png"
                alt="QUANTOFIX Peroxide 25"
                className="relative w-full h-auto object-contain drop-shadow-2xl"
              />

              {/* Price chip — top right */}
              <motion.div
                className="absolute -top-3 -right-3 md:-right-8 rounded-2xl px-4 py-2.5 text-center shadow-2xl"
                style={{
                  background: 'rgba(10,15,30,0.75)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  border: '1px solid rgba(255,255,255,0.1)',
                }}
                initial={{ opacity: 0, scale: 0.7, x: 10 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.9 }}
              >
                <div className="flex items-center gap-1.5 mb-1 justify-center">
                  <Flame className="w-3 h-3 text-orange-400" />
                  <span className="text-orange-400 text-[10px] font-bold uppercase tracking-widest">Tylko dziś</span>
                </div>
                <div className="text-gray-500 text-xs line-through leading-none">199 zł</div>
                <div
                  className="font-bold text-2xl leading-tight"
                  style={{
                    background: 'linear-gradient(135deg, #ffffff 30%, #86efac)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  149,99 zł
                </div>
                <div className="text-green-400/80 text-[10px] font-semibold mt-0.5">–49 zł oszczędzasz</div>
              </motion.div>

              {/* Countdown chip — bottom left */}
              <motion.div
                className="absolute -bottom-3 -left-3 md:-left-8 rounded-2xl px-3 py-2.5 shadow-2xl"
                style={{
                  background: 'rgba(10,15,30,0.75)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  border: '1px solid rgba(255,255,255,0.1)',
                }}
                initial={{ opacity: 0, scale: 0.7, x: -10 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 1.1 }}
              >
                <div className="flex items-center gap-1 text-gray-500 text-[9px] uppercase tracking-widest mb-2">
                  <Clock className="w-2.5 h-2.5" />
                  Oferta wygasa za
                </div>
                <div className="flex items-center gap-1">
                  {[
                    { v: pad(time.h), l: 'godz' },
                    { v: pad(time.m), l: 'min' },
                    { v: pad(time.s), l: 'sek' },
                  ].map((t, i) => (
                    <React.Fragment key={i}>
                      {i > 0 && <span className="text-gray-600 font-bold text-sm mb-3">:</span>}
                      <div className="flex flex-col items-center gap-0.5">
                        <span className="bg-white/[0.08] rounded-lg px-2 py-1 font-bold text-sm text-white tabular-nums min-w-[1.8rem] text-center">{t.v}</span>
                        <span className="text-[8px] text-gray-600 uppercase tracking-wide">{t.l}</span>
                      </div>
                    </React.Fragment>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

        </div>
      </div>

      {/* Wave → white, no gap */}
      <div className="relative z-10 -mb-px">
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="w-full block h-14 md:h-20" style={{ display: 'block' }}>
          <path d="M0,90 L0,45 C360,90 720,5 1080,48 C1260,68 1380,30 1440,45 L1440,90 Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
