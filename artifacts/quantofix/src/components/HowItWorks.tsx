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
      <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="w-full block h-16 md:h-24" style={{ background: "white" }}>
        <path d="M0,100 L0,55 C240,100 480,20 720,55 C960,90 1200,30 1440,55 L1440,100 Z" fill="#030712" />
      </svg>

      <section id="jak-dziala" className="bg-[#030712] text-white py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-5">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-xs font-bold tracking-widest text-blue-400 uppercase mb-3">Instrukcja</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white">Jak to działa?</h2>
          </motion.div>

          <div className="relative">
            {/* Connecting line (desktop) */}
            <div className="hidden md:block absolute top-10 left-[12.5%] right-[12.5%] h-px">
              <motion.div
                className="h-full"
                style={{ background: "linear-gradient(90deg, #1d4ed8, #3b82f6, #60a5fa, #3b82f6)" }}
                initial={{ scaleX: 0, originX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.3, ease: "easeInOut" }}
              />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4">
              {steps.map((s, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.15 }}
                  className="flex flex-col items-center text-center"
                  data-testid={`card-step-${idx}`}
                >
                  {/* Circle with number */}
                  <motion.div
                    className="relative w-20 h-20 rounded-full flex items-center justify-center mb-5 flex-shrink-0"
                    style={{ background: "linear-gradient(135deg, #1e3a5f, #0f172a)", border: "1px solid rgba(59,130,246,0.3)" }}
                    whileInView={{ boxShadow: ["0 0 0px rgba(59,130,246,0)", "0 0 30px rgba(59,130,246,0.35)", "0 0 20px rgba(59,130,246,0.2)"] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: idx * 0.15 + 0.4 }}
                  >
                    <span className="text-3xl">{s.emoji}</span>
                    <div className="absolute -top-1 -right-1 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-[11px] font-bold text-white border-2 border-[#030712]">
                      {s.num}
                    </div>
                  </motion.div>

                  <h3 className="font-bold text-white text-base mb-1.5">{s.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed max-w-[140px]">{s.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="w-full block h-16 md:h-24" style={{ background: "#030712" }}>
        <path d="M0,100 L0,45 C240,10 480,80 720,45 C960,10 1200,70 1440,45 L1440,100 Z" fill="white" />
      </svg>
    </div>
  );
}
