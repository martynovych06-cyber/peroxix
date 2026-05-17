import React from 'react';
import { motion } from 'framer-motion';

const industries = [
  { emoji: '🥩', name: 'Przemysł spożywczy', color: '#ef4444', bg: '#fef2f2' },
  { emoji: '🥛', name: 'Produkcja mleczna', color: '#3b82f6', bg: '#eff6ff' },
  { emoji: '🔬', name: 'Laboratoria', color: '#8b5cf6', bg: '#f5f3ff' },
  { emoji: '✅', name: 'Kontrola jakości', color: '#10b981', bg: '#ecfdf5' },
  { emoji: '🧴', name: 'Dezynfekcja', color: '#f59e0b', bg: '#fffbeb' },
  { emoji: '🐠', name: 'Akwarystyka', color: '#06b6d4', bg: '#ecfeff' },
  { emoji: '🏥', name: 'Szpitale', color: '#ec4899', bg: '#fdf2f8' },
  { emoji: '💆', name: 'Kosmetologia', color: '#a855f7', bg: '#faf5ff' },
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
          <p className="text-xs font-bold tracking-widest text-blue-600 uppercase mb-3">Gdzie używać</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900 mb-4">Zastosowania</h2>
          <p className="text-gray-500 text-base leading-relaxed max-w-xl mx-auto">
            Wszędzie tam, gdzie wymagana jest kontrola stężenia H₂O₂ — szybka, prosta i niezawodna.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4">
          {industries.map((ind, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.88, y: 16 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{ y: -3, transition: { duration: 0.18 } }}
              className="group flex flex-col items-center gap-3 p-5 rounded-2xl border border-gray-100 cursor-default transition-shadow hover:shadow-md"
              style={{ background: `linear-gradient(145deg, white, ${ind.bg}20)` }}
              data-testid={`card-industry-${idx}`}
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl transition-transform group-hover:scale-110 duration-200"
                style={{ background: ind.bg }}
              >
                {ind.emoji}
              </div>
              <span
                className="text-xs font-semibold text-center leading-tight"
                style={{ color: ind.color }}
              >
                {ind.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
