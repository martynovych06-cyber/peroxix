import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Truck, Award, MessageCircle } from "lucide-react";

const items = [
  {
    icon: ShieldCheck,
    color: "#10b981",
    title: "100% Oryginalny",
    sub: "MACHEREY-NAGEL · Niemcy",
  },
  {
    icon: Truck,
    color: "#3b82f6",
    title: "Szybka dostawa",
    sub: "2–3 dni robocze · Polska",
  },
  {
    icon: Award,
    color: "#f59e0b",
    title: "Certyfikat jakości",
    sub: "Zgodny z normami EU",
  },
  {
    icon: MessageCircle,
    color: "#8b5cf6",
    title: "Wsparcie 24/7",
    sub: "Telegram · @peroxix",
  },
];

export default function TrustBar() {
  return (
    <section className="py-10 bg-gray-50 border-y border-gray-100">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                className="flex items-center gap-3"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${item.color}18` }}
                >
                  <Icon className="w-5 h-5" style={{ color: item.color }} strokeWidth={2} />
                </div>
                <div>
                  <div className="text-sm font-bold text-gray-900 leading-tight">{item.title}</div>
                  <div className="text-xs text-gray-400 mt-0.5 leading-tight">{item.sub}</div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
