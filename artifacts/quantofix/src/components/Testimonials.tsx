import React from "react";
import { motion } from "framer-motion";

const reviews = [
  {
    name: "Marek W.",
    role: "Technolog, mleczarnia",
    initials: "MW",
    color: "#2563eb",
    stars: 5,
    text: "Używam QUANTOFIX Peroxide 25 od ponad roku w kontroli dezynfekcji. Wyniki szybkie i powtarzalne. Zamawiam regularnie przez Telegram — dostawa zawsze bez problemów.",
  },
  {
    name: "Agnieszka K.",
    role: "Laboratorium kontroli jakości",
    initials: "AK",
    color: "#7c3aed",
    stars: 5,
    text: "Najlepsze paski testowe do H₂O₂ jakie testowałam. Precyzja jest znakomita, a prostota obsługi sprawia że każdy pracownik może je stosować bez szkolenia.",
  },
  {
    name: "Tomasz R.",
    role: "Właściciel zakładu kosmetycznego",
    initials: "TR",
    color: "#0891b2",
    stars: 5,
    text: "Oryginalny produkt MACHEREY-NAGEL w dobrej cenie. Kontakt przez Telegram szybki, odpowiedź w kilka godzin. Polecam każdemu kto potrzebuje rzetelnych testów.",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4 text-amber-400 fill-current" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <div className="bg-white">
      {/* Wave in: white → dark */}
      <svg
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        className="w-full block h-16 md:h-24"
        style={{ background: "white" }}
      >
        <path
          d="M0,100 L0,60 C200,20 500,100 720,55 C940,10 1200,80 1440,50 L1440,100 Z"
          fill="#030712"
        />
      </svg>

      <section className="bg-[#030712] py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-5">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-xs font-bold tracking-widest text-blue-400 uppercase mb-3">Opinie klientów</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
              Co mówią użytkownicy?
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-5 md:gap-6">
            {reviews.map((r, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.12 }}
                className="flex flex-col gap-4 p-6 rounded-2xl bg-white/5 border border-white/8 hover:border-white/15 transition-colors"
                data-testid={`card-review-${idx}`}
              >
                <Stars count={r.stars} />
                <p className="text-gray-300 text-sm leading-relaxed flex-1">
                  "{r.text}"
                </p>
                <div className="flex items-center gap-3 pt-3 border-t border-white/8">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                    style={{ background: r.color }}
                  >
                    {r.initials}
                  </div>
                  <div>
                    <div className="text-white text-sm font-semibold">{r.name}</div>
                    <div className="text-gray-500 text-xs">{r.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
