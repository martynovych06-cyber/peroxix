import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaTelegram } from "react-icons/fa";
import { Flame, Clock } from "lucide-react";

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
  return String(n).padStart(2, "0");
}

function TimeBox({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <span className="bg-white/10 rounded-xl px-3 py-2 font-display font-bold text-xl md:text-2xl text-white tabular-nums min-w-[2.8rem] text-center">
        {value}
      </span>
      <span className="text-[10px] text-gray-500 uppercase tracking-wider">{label}</span>
    </div>
  );
}

export default function DiscountBanner() {
  const [time, setTime] = useState(getTimeUntilMidnight);

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeUntilMidnight()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="py-8 md:py-12 bg-white">
      <div className="max-w-5xl mx-auto px-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl"
          style={{
            background: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #0f172a 100%)",
          }}
        >
          {/* Glow accents */}
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 px-6 py-7 md:px-10 md:py-8">

            {/* ── Mobile layout (stacked) ── */}
            <div className="flex flex-col gap-6 md:hidden">
              {/* Badge + title */}
              <div className="text-center">
                <motion.div
                  className="inline-flex items-center gap-1.5 bg-orange-500 text-white text-xs font-bold px-3 py-1.5 rounded-full mb-3"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                >
                  <Flame className="w-3.5 h-3.5" />
                  TYLKO DZIŚ
                </motion.div>
                <div className="font-display font-bold text-white text-xl leading-tight">
                  QUANTOFIX® Peroxide 25
                </div>
                <div className="text-gray-400 text-sm mt-1">100 pasków · Made in Germany</div>
              </div>

              {/* Price + Countdown side by side on mobile */}
              <div className="grid grid-cols-2 gap-4 items-center">
                {/* Price */}
                <div className="text-center border-r border-white/10 pr-4">
                  <div className="text-gray-500 text-xs line-through mb-0.5">199 zł</div>
                  <div
                    className="font-display font-bold text-3xl leading-none"
                    style={{
                      background: "linear-gradient(135deg, #ffffff, #86efac)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    149,99
                  </div>
                  <div className="text-white/60 text-xs mt-0.5">zł / opak.</div>
                  <div className="text-green-400 text-xs font-bold mt-1">–49 zł</div>
                </div>

                {/* Countdown */}
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-gray-400 text-[11px] mb-2">
                    <Clock className="w-3 h-3" />
                    Oferta wygasa za
                  </div>
                  <div className="flex items-center justify-center gap-1">
                    <TimeBox value={pad(time.h)} label="godz" />
                    <span className="text-gray-500 font-bold text-lg pb-4">:</span>
                    <TimeBox value={pad(time.m)} label="min" />
                    <span className="text-gray-500 font-bold text-lg pb-4">:</span>
                    <TimeBox value={pad(time.s)} label="sek" />
                  </div>
                </div>
              </div>

              {/* CTA full-width */}
              <motion.a
                href="https://t.me/peroxix"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-base h-14 rounded-2xl transition-all shadow-xl shadow-blue-900/40 w-full"
                whileTap={{ scale: 0.97 }}
                data-testid="button-discount-telegram"
              >
                <FaTelegram className="w-5 h-5" />
                Zamów w tej cenie
              </motion.a>
            </div>

            {/* ── Desktop layout (horizontal) ── */}
            <div className="hidden md:flex items-center justify-between gap-8">
              {/* Left: badge + title */}
              <div className="flex-1 min-w-0">
                <motion.div
                  className="inline-flex items-center gap-1.5 bg-orange-500 text-white text-xs font-bold px-3 py-1.5 rounded-full mb-3"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                >
                  <Flame className="w-3.5 h-3.5" />
                  TYLKO DZIŚ
                </motion.div>
                <div className="font-display font-bold text-white text-2xl leading-tight">
                  QUANTOFIX® Peroxide 25
                </div>
                <div className="text-gray-400 text-sm mt-1">100 pasków testowych · Made in Germany</div>
              </div>

              {/* Center: price */}
              <div className="flex-shrink-0 text-center">
                <div className="text-gray-500 text-sm line-through">199 zł</div>
                <div
                  className="font-display font-bold text-5xl leading-none"
                  style={{
                    background: "linear-gradient(135deg, #ffffff, #86efac)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  149,99 zł
                </div>
                <div className="text-green-400 text-xs font-bold mt-1">Oszczędzasz 49 zł</div>
              </div>

              <div className="w-px h-16 bg-white/10 flex-shrink-0" />

              {/* Countdown */}
              <div className="flex-shrink-0 text-center">
                <div className="flex items-center justify-center gap-1 text-gray-400 text-xs mb-3">
                  <Clock className="w-3.5 h-3.5" />
                  Oferta wygasa za
                </div>
                <div className="flex items-center gap-1.5">
                  <TimeBox value={pad(time.h)} label="godz" />
                  <span className="text-gray-500 font-bold text-xl pb-4">:</span>
                  <TimeBox value={pad(time.m)} label="min" />
                  <span className="text-gray-500 font-bold text-xl pb-4">:</span>
                  <TimeBox value={pad(time.s)} label="sek" />
                </div>
              </div>

              <div className="w-px h-16 bg-white/10 flex-shrink-0" />

              {/* CTA */}
              <motion.a
                href="https://t.me/peroxix"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-shrink-0 inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm h-12 px-6 rounded-2xl transition-all shadow-xl shadow-blue-900/40"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                data-testid="button-discount-telegram"
              >
                <FaTelegram className="w-4 h-4" />
                Zamów w tej cenie
              </motion.a>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
