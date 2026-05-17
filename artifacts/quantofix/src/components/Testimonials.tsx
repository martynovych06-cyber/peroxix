import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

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
  {
    name: "Katarzyna M.",
    role: "Inspektor sanitarny",
    initials: "KM",
    color: "#059669",
    stars: 5,
    text: "Stosujemy te paski do kontroli procesów dezynfekcji w placówkach medycznych. Wyniki zgodne z metodami referencyjnymi. Bardzo polecam.",
  },
  {
    name: "Piotr S.",
    role: "Akwarysta profesjonalny",
    initials: "PS",
    color: "#dc2626",
    stars: 5,
    text: "W akwarystyce morskiej precyzja pomiaru H₂O₂ jest kluczowa. Te paski dają powtarzalne wyniki w zakresie, który mnie interesuje. Super produkt.",
  },
  {
    name: "Ewa N.",
    role: "Technolog żywności",
    initials: "EN",
    color: "#d97706",
    stars: 5,
    text: "Szybkość i dokładność to klucz w naszej branży. 15 sekund na wynik — to robi różnicę przy codziennej kontroli jakości. Zamawiamy regularnie.",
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
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const goTo = (idx: number) => {
    setDirection(idx > current ? 1 : -1);
    setCurrent(idx);
  };

  const prev = () => {
    const idx = (current - 1 + reviews.length) % reviews.length;
    goTo(idx);
  };

  const next = () => {
    const idx = (current + 1) % reviews.length;
    goTo(idx);
  };

  const r = reviews[current];

  return (
    <div className="bg-white">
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

          <div className="relative max-w-2xl mx-auto">
            <div className="overflow-hidden rounded-2xl">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={current}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 80 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -80 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  className="flex flex-col gap-4 p-7 bg-white/5 border border-white/8 rounded-2xl"
                  data-testid={`card-review-${current}`}
                >
                  <Stars count={r.stars} />
                  <p className="text-gray-300 text-base leading-relaxed flex-1">
                    "{r.text}"
                  </p>
                  <div className="flex items-center gap-3 pt-4 border-t border-white/8">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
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
              </AnimatePresence>
            </div>

            <div className="flex items-center justify-between mt-6">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full border border-white/15 hover:border-white/30 flex items-center justify-center text-gray-400 hover:text-white transition-all"
                aria-label="Poprzednia opinia"
              >
                ←
              </button>

              <div className="flex gap-2">
                {reviews.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => goTo(idx)}
                    className={`rounded-full transition-all duration-300 ${
                      idx === current
                        ? "w-6 h-2 bg-blue-500"
                        : "w-2 h-2 bg-white/20 hover:bg-white/40"
                    }`}
                    aria-label={`Opinia ${idx + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="w-10 h-10 rounded-full border border-white/15 hover:border-white/30 flex items-center justify-center text-gray-400 hover:text-white transition-all"
                aria-label="Następna opinia"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
