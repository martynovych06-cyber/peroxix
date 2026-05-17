import React from 'react';
import { motion } from 'framer-motion';

const industries = [
  { emoji: '🥩', name: 'Przemysł spożywczy' },
  { emoji: '🥛', name: 'Produkcja mleczna' },
  { emoji: '🔬', name: 'Laboratoria' },
  { emoji: '✅', name: 'Kontrola jakości' },
  { emoji: '🧴', name: 'Dezynfekcja' },
  { emoji: '🐠', name: 'Akwarystyka' },
  { emoji: '🏥', name: 'Szpitale' },
  { emoji: '💆', name: 'Kosmetologia' },
];

export default function Applications() {
  return (
    <section id="zastosowania" className="py-20 md:py-28 bg-white">
      <div className="max-w-5xl mx-auto px-5">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          <motion.div
            className="order-2 md:order-1 relative rounded-3xl overflow-hidden aspect-[4/5] shadow-2xl"
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <img
              src="/lab.png"
              alt="QUANTOFIX zastosowania"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5">
              <span className="inline-block bg-white/15 backdrop-blur-sm border border-white/20 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                Realne zastosowanie · Przemysł & laboratorium
              </span>
            </div>
          </motion.div>

          <motion.div
            className="order-1 md:order-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-xs font-bold tracking-widest text-blue-600 uppercase mb-3">
              Gdzie używać
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900 mb-5">
              Zastosowania
            </h2>
            <p className="text-gray-500 text-base leading-relaxed mb-8">
              Wszędzie tam, gdzie wymagana jest kontrola stężenia H₂O₂ — szybka, prosta i
              niezawodna.
            </p>

            <div className="flex flex-wrap gap-2.5">
              {industries.map((ind, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.04 }}
                  className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-blue-50 border border-blue-100 text-sm font-medium text-blue-700"
                  data-testid={`card-industry-${idx}`}
                >
                  <span>{ind.emoji}</span>
                  <span>{ind.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
