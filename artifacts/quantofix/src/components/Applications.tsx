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
        <motion.div
          className="text-center mb-12"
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
          <p className="text-gray-500 text-base leading-relaxed max-w-2xl mx-auto">
            Wszędzie tam, gdzie wymagana jest kontrola stężenia H₂O₂ — szybka, prosta i
            niezawodna.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-2.5">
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
      </div>
    </section>
  );
}
