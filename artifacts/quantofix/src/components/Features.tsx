import React from "react";
import { motion } from "framer-motion";
import { Target, Zap, FlaskConical, Flag } from "lucide-react";

const features = [
  {
    icon: Target,
    color: "#3b82f6",
    glow: "rgba(59,130,246,0.15)",
    title: "Precyzja 95%",
    description: "Zakres 0,5–25 mg/L H₂O₂ z dokładnością powyżej 95%",
  },
  {
    icon: Zap,
    color: "#f59e0b",
    glow: "rgba(245,158,11,0.15)",
    title: "15 sekund",
    description: "Wynik gotowy w mniej niż 15 sekund bez żadnych przyrządów",
  },
  {
    icon: FlaskConical,
    color: "#10b981",
    glow: "rgba(16,185,129,0.15)",
    title: "Bez reagentów",
    description: "Gotowe do użycia od razu — żadnych dodatkowych chemikaliów",
  },
  {
    icon: Flag,
    color: "#ef4444",
    glow: "rgba(239,68,68,0.15)",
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

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {features.map((f, idx) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.09 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group relative p-6 rounded-2xl bg-white cursor-default overflow-hidden"
                style={{
                  boxShadow: `0 0 0 1px rgba(0,0,0,0.06), 0 4px 24px ${f.glow}`,
                }}
                data-testid={`card-feature-${idx}`}
              >
                {/* Subtle glow background */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                  style={{ background: `radial-gradient(ellipse at 30% 20%, ${f.glow} 0%, transparent 70%)` }}
                />

                {/* Icon */}
                <div
                  className="relative w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                  style={{ background: f.glow }}
                >
                  <Icon className="w-5 h-5" style={{ color: f.color }} strokeWidth={2} />
                </div>

                <h3 className="relative font-bold text-gray-900 text-base mb-2">
                  {f.title}
                </h3>
                <p className="relative text-gray-500 text-sm leading-relaxed">
                  {f.description}
                </p>

                {/* Bottom accent line */}
                <div
                  className="absolute bottom-0 left-6 right-6 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `linear-gradient(90deg, transparent, ${f.color}, transparent)` }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
