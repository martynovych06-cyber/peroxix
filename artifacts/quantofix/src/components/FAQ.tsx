import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const faqs = [
  { q: "Jak zamówić produkt?", a: "Zamówienia przyjmujemy wyłącznie przez Telegram — napisz do nas na @peroxix. Odpowiadamy w ciągu kilku godzin w dni robocze." },
  { q: "Jaki jest czas dostawy?", a: "Zazwyczaj 2–3 dni robocze na terenie Polski. Wysyłamy kurierem lub Pocztą Polską — do wyboru przy zamówieniu." },
  { q: "Czy paski są oryginalne?", a: "Tak, sprzedajemy wyłącznie oryginalny produkt QUANTOFIX® Peroxide 25 firmy MACHEREY-NAGEL (Niemcy), numer referencyjny REF 91319." },
  { q: "Jak długo trwają paski?", a: "Paski mają 2,5 roku okresu trwałości licząc od daty produkcji. Data ważności podana na opakowaniu. Należy przechowywać w temp. 4–30°C." },
  { q: "Ile testów jest w opakowaniu?", a: "Jedno opakowanie zawiera 100 pasków testowych, co przy codziennym użyciu wystarczy na ponad 3 miesiące." },
  { q: "Do jakich stężeń można mierzyć?", a: "Paski mierzą stężenie H₂O₂ w zakresie 0,5–25 mg/L. Czas reakcji to dokładnie 15 sekund. Wynik odczytuje się porównując kolor paska ze skalą barwną na opakowaniu." },
];

function FAQItem({ q, a, isOpen, onToggle }: { q: string; a: string; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className="border-b border-gray-100 last:border-0">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 py-5 text-left group"
      >
        <span className="font-semibold text-gray-900 text-sm sm:text-base group-hover:text-blue-600 transition-colors">
          {q}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          className="flex-shrink-0 w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center group-hover:border-blue-300 group-hover:bg-blue-50 transition-colors"
        >
          <Plus className="w-3.5 h-3.5 text-gray-500 group-hover:text-blue-500" strokeWidth={2.5} />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="text-gray-500 text-sm leading-relaxed pb-5 pr-10">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  const toggle = (idx: number) => setOpen(open === idx ? null : idx);

  return (
    <section id="faq" className="py-20 md:py-28 bg-white">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs font-bold tracking-widest text-blue-600 uppercase mb-3">Pytania</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900">Często zadawane pytania</h2>
        </motion.div>

        <motion.div
          className="rounded-2xl border border-gray-100 px-6 sm:px-8 shadow-sm"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {faqs.map((item, idx) => (
            <FAQItem
              key={idx}
              q={item.q}
              a={item.a}
              isOpen={open === idx}
              onToggle={() => toggle(idx)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
