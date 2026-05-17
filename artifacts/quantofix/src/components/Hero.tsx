import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaTelegram } from 'react-icons/fa';
import { Star, Package, Zap } from 'lucide-react';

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

const STOCK_MAX = 10;
const STOCK_START = 7;
const STOCK_INTERVAL_MS = 4 * 60 * 1000;

function randViewers() { return 8 + Math.floor(Math.random() * 16); }

export default function Hero() {
  const [stock, setStock] = useState(STOCK_START);
  const [viewers, setViewers] = useState(randViewers());

  useEffect(() => {
    const stockId = setInterval(() => {
      setStock(s => (s > 2 ? s - 1 : s));
    }, STOCK_INTERVAL_MS);
    const viewId = setInterval(() => {
      setViewers(v => {
        const delta = Math.random() < 0.5 ? 1 : -1;
        const next = v + delta;
        return next < 8 ? 9 : next > 23 ? 22 : next;
      });
    }, 4500);
    return () => { clearInterval(stockId); clearInterval(viewId); };
  }, []);

  const soldPct = Math.round(((STOCK_MAX - stock) / STOCK_MAX) * 100);

  return (
    <section className="relative min-h-screen bg-[#0a0f1e] flex flex-col overflow-hidden">
      {/* Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-blue-600/[0.18] rounded-full blur-[140px]" />
        <div className="absolute bottom-10 right-0 w-[450px] h-[450px] bg-indigo-600/[0.12] rounded-full blur-[100px]" />
        <div className="absolute top-1/3 left-0 w-[300px] h-[300px] bg-cyan-500/[0.08] rounded-full blur-[80px]" />
      </div>
      <div className="absolute inset-0 opacity-[0.035] pointer-events-none grid-pattern" />

      {PARTICLES.map((p, i) => (
        <motion.div key={i} className="absolute rounded-full bg-blue-400/50 pointer-events-none"
          style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
          animate={{ y: [-18, 18, -18], opacity: [0.2, 0.9, 0.2] }}
          transition={{ repeat: Infinity, duration: p.dur, delay: p.delay, ease: 'easeInOut' }}
        />
      ))}

      <div className="relative z-10 flex-1 flex flex-col justify-center max-w-6xl mx-auto w-full px-5 sm:px-8 pt-32 pb-16">
        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-12 lg:gap-20">

          {/* LEFT */}
          <motion.div className="flex-1 min-w-0 text-center md:text-left"
            initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}
          >
            {/* Badges */}
            <motion.div
              className="flex flex-col items-center md:items-start gap-2 mb-6"
              initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
            >
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/20">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 text-amber-400 fill-amber-400" />
                ))}
                <span className="text-amber-300 text-xs font-semibold ml-1">500+ zadowolonych klientów</span>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-300 text-xs font-semibold tracking-widest uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse flex-shrink-0" />
                MACHEREY-NAGEL · REF 91319
              </div>
            </motion.div>

            <h1 className="font-display font-bold leading-[1.05] mb-4">
              <span className="block text-5xl sm:text-6xl lg:text-7xl gradient-text">QUANTOFIX®</span>
              <span className="block text-2xl sm:text-3xl text-blue-400/80 font-medium mt-2 tracking-wide">Peroxide 25</span>
            </h1>

            <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-6 max-w-sm mx-auto md:mx-0">
              Profesjonalne paski testowe do pomiaru H₂O₂. Wynik w 15 sekund. Produkcja Niemcy.
            </p>

            {/* Price block */}
            <motion.div
              className="mb-5 flex flex-col items-center md:items-start"
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            >
              <div className="flex items-baseline gap-3 flex-wrap justify-center md:justify-start">
                <span
                  className="font-black text-5xl md:text-6xl leading-none"
                  style={{ background: 'linear-gradient(135deg, #fff 20%, #86efac)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}
                >
                  149,99 zł
                </span>
                <div className="flex flex-col items-start gap-0.5">
                  <span className="text-gray-600 text-base line-through leading-none">199 zł</span>
                  <span className="text-green-400 text-sm font-bold leading-none">–49 zł oszczędzasz</span>
                </div>
                <div className="inline-flex items-center gap-1 bg-red-500/20 border border-red-500/30 rounded-lg px-2 py-1">
                  <Zap className="w-3 h-3 text-red-400 fill-red-400" />
                  <span className="text-red-400 text-xs font-black uppercase tracking-wide">–25%</span>
                </div>
              </div>
              {/* Delivery */}
              <div className="flex items-center gap-2 mt-3 flex-wrap justify-center md:justify-start">
                <div className="flex items-center gap-1.5 text-gray-400 text-xs">
                  <Package className="w-3.5 h-3.5 text-orange-400" />
                  <span>Dostawa <span className="text-white font-semibold">InPost</span> · od 12,99 zł</span>
                </div>
                <span className="text-gray-700">·</span>
                <span className="text-gray-400 text-xs">Wysyłka <span className="text-white font-semibold">w 24h</span></span>
              </div>
            </motion.div>

            {/* Stock + progress bar */}
            <motion.div
              className="mb-6 max-w-sm mx-auto md:mx-0"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-70" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500" />
                  </span>
                  <span className="text-red-400/90 text-xs font-semibold uppercase tracking-wide">Wyprzedano {soldPct}% zapasów</span>
                </div>
                <motion.span
                  key={stock}
                  initial={{ scale: 1.3, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.35 }}
                  className="font-black text-lg text-red-400 leading-none drop-shadow-[0_0_10px_rgba(239,68,68,0.7)] tabular-nums"
                >
                  {stock} sztuk
                </motion.span>
              </div>
              <div className="h-2 w-full bg-white/[0.07] rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: 'linear-gradient(90deg, #ef4444, #f97316)' }}
                  initial={{ width: 0 }}
                  animate={{ width: `${soldPct}%` }}
                  transition={{ duration: 1.2, ease: 'easeOut', delay: 0.5 }}
                />
              </div>
            </motion.div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start mb-8">
              <motion.a
                href="https://t.me/peroxix" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-base h-14 px-8 rounded-2xl transition-all shadow-xl shadow-blue-900/50"
                data-testid="button-hero-telegram"
                whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              >
                <FaTelegram className="w-5 h-5 flex-shrink-0" />
                Zamów na Telegram
              </motion.a>
              <a href="#zalety"
                className="inline-flex items-center justify-center gap-2 text-gray-400 hover:text-white font-medium text-sm h-14 px-6 rounded-2xl border border-white/10 hover:border-white/25 transition-all"
              >
                Dowiedz się więcej ↓
              </a>
            </div>

            {/* Trust stats */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-5 pt-7 border-t border-white/[0.08]">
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

          {/* RIGHT: Image */}
          <motion.div
            className="flex-shrink-0 w-[280px] sm:w-[320px] md:w-[300px] lg:w-[360px]"
            initial={{ opacity: 0, scale: 0.88, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          >
            <motion.div
              className="relative"
              animate={{ y: [-10, 10, -10] }}
              transition={{ repeat: Infinity, duration: 6.5, ease: 'easeInOut' }}
            >
              <div className="absolute inset-0 bg-blue-500/25 rounded-full blur-[70px] scale-75 pointer-events-none" />
              <div className="absolute inset-0 bg-indigo-400/10 rounded-full blur-[110px] pointer-events-none" />

              <img src="/product.png" alt="QUANTOFIX Peroxide 25" className="relative w-full h-auto object-contain drop-shadow-2xl" />

              {/* Viewers — top left */}
              <motion.div
                className="absolute -top-3 -left-2 md:-left-6 flex items-center gap-1.5"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
              >
                <span className="relative flex h-2 w-2 flex-shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                </span>
                <span className="text-gray-400 text-[11px] font-medium">
                  <motion.span
                    key={viewers}
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-white font-bold"
                  >
                    {viewers}
                  </motion.span>
                  {" "}osób ogląda teraz
                </span>
              </motion.div>

              {/* Stock number — bottom center, big & clean */}
              <motion.div
                className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex flex-col items-center"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.0 }}
              >
                <motion.div
                  key={stock}
                  initial={{ scale: 1.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.4 }}
                  className="font-black leading-none tabular-nums"
                  style={{ fontSize: '4.5rem', color: '#f87171', filter: 'drop-shadow(0 0 22px rgba(239,68,68,0.75))' }}
                >
                  {stock}
                </motion.div>
                <span className="text-[11px] font-semibold text-red-400/70 uppercase tracking-widest -mt-1">sztuk zostało</span>
              </motion.div>
            </motion.div>
          </motion.div>

        </div>
      </div>

      {/* Wave → white */}
      <div className="relative z-10 -mb-px">
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="w-full block h-14 md:h-20" style={{ display: 'block' }}>
          <path d="M0,90 L0,45 C360,90 720,5 1080,48 C1260,68 1380,30 1440,45 L1440,90 Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
