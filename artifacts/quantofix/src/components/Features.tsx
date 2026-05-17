import React from "react";
import { motion } from "framer-motion";

const features = [
  {
    emoji: "🎯",
    title: "Precyzja",
    description: "Zakres 0,5–25 mg/L H₂O₂ z dokładnością powyżej 95%",
  },
  {
    emoji: "⚡",
    title: "15 sekund",
    description: "Wynik gotowy w mniej niż 15 sekund bez żadnych przyrządów",
  },
  {
    emoji: "🧪",
    title: "Bez reagentów",
    description: "Gotowe do użycia od razu — żadnych dodatkowych chemikaliów",
  },
  {
    emoji: "🇩🇪",
    title: "Made in Germany",
    description: "Produkowane przez MACHEREY-NAGEL — lidera w branży",
  },
];

export default function Features() {
  return (
    <section id="zalety" className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-5">

        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs font-bold tracking-widest text-blue-600 uppercase mb-3">Dlaczego warto</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900">
            Zalety QUANTOFIX
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {features.map((f, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="group p-5 md:p-6 rounded-2xl border border-gray-100 hover:border-blue-100 hover:shadow-lg hover:shadow-blue-50 transition-all duration-300 cursor-default"
              data-testid={`card-feature-${idx}`}
            >
              <div className="text-3xl mb-4">{f.emoji}</div>
              <h3 className="font-display font-bold text-gray-900 text-base mb-2">
                {f.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {f.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
