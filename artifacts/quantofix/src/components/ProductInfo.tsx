import React from 'react';
import { motion } from 'framer-motion';

const specs = [
  { label: 'Zakres pomiaru', value: '0,5–25 mg/L H₂O₂' },
  { label: 'Czas reakcji', value: '15 sekund' },
  { label: 'Ilość testów', value: '100 szt.' },
  { label: 'Temp. przechowywania', value: '4–30°C' },
  { label: 'Okres trwałości', value: '2,5 roku' },
  { label: 'Numer referencyjny', value: 'REF 91319' },
  { label: 'Producent', value: 'MACHEREY-NAGEL, Niemcy' },
];

export default function ProductInfo() {
  return (
    <section id="o-produkcie" className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-5">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs font-bold tracking-widest text-blue-600 uppercase mb-3">
            Specyfikacja
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900">O produkcie</h2>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <p className="text-gray-600 text-base leading-relaxed mb-8 text-center">
              QUANTOFIX Peroxide 25 to profesjonalne paski testowe do szybkiego oznaczania stężenia
              nadtlenku wodoru. Sprawdzone w laboratoriach, przemyśle spożywczym i mleczarskim.
            </p>

            <div
              className="rounded-2xl border border-gray-100 overflow-hidden"
              data-testid="table-specs"
            >
              {specs.map((spec, idx) => (
                <div
                  key={idx}
                  className={`flex items-center justify-between px-4 py-3.5 text-sm border-b border-gray-50 last:border-0 ${idx % 2 === 0 ? 'bg-gray-50/50' : 'bg-white'}`}
                >
                  <span className="text-gray-500 font-medium">{spec.label}</span>
                  <span className="font-bold text-gray-900 text-right ml-4">{spec.value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
