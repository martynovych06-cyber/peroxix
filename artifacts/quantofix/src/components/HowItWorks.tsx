import React from "react";
import { motion } from "framer-motion";

const steps = [
  { num: 1, emoji: "💧", title: "Zanurz", desc: "Pasek w próbce na 1 sekundę" },
  { num: 2, emoji: "🤏", title: "Usuń nadmiar", desc: "Delikatnie otrząśnij nadmiar cieczy" },
  { num: 3, emoji: "⏱️", title: "Poczekaj", desc: "Dokładnie 15 sekund" },
  { num: 4, emoji: "👁️", title: "Odczytaj", desc: "Porównaj kolor z wzornikiem" },
];

export default function HowItWorks() {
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
          d="M0,100 L0,55 C240,100 480,20 720,55 C960,90 1200,30 1440,55 L1440,100 Z"
          fill="#030712"
        />
      </svg>

      <section id="jak-dziala" className="bg-[#030712] text-white py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-5">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-xs font-bold tracking-widest text-blue-400 uppercase mb-3">Instrukcja</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
              Jak to działa?
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-6">
            {steps.map((s, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="relative flex flex-col items-center text-center p-5 rounded-2xl bg-white/5 border border-white/10"
                data-testid={`card-step-${idx}`}
              >
                <div className="absolute -top-3 left-4 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-xs font-bold text-white">
                  {s.num}
                </div>
                <div className="text-4xl mb-4 mt-2">{s.emoji}</div>
                <h3 className="font-bold text-white text-sm md:text-base mb-1.5">{s.title}</h3>
                <p className="text-gray-400 text-xs md:text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Wave out: dark → white */}
      <svg
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        className="w-full block h-16 md:h-24"
        style={{ background: "#030712" }}
      >
        <path
          d="M0,100 L0,45 C240,10 480,80 720,45 C960,10 1200,70 1440,45 L1440,100 Z"
          fill="white"
        />
      </svg>
    </div>
  );
}
