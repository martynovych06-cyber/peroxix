import React, { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface StatItem {
  target: number;
  suffix: string;
  label: string;
  description: string;
}

const stats: StatItem[] = [
  { target: 95,  suffix: "%", label: "Dokładność",    description: "Precyzja pomiaru" },
  { target: 15,  suffix: "s", label: "Czas wyniku",   description: "Szybkość testu" },
  { target: 100, suffix: "",  label: "Testów",        description: "W jednym opakowaniu" },
  { target: 25,  suffix: "",  label: "mg/L max",      description: "Zakres pomiaru H₂O₂" },
];

function AnimatedNumber({ target, suffix, duration = 1800 }: { target: number; suffix: string; duration?: number }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  useEffect(() => {
    if (!inView) return;
    let startTime: number | null = null;
    const tick = (ts: number) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
    };
    const id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [inView, target, duration]);

  return (
    <span ref={ref}>
      {display}{suffix}
    </span>
  );
}

export default function StatsBar() {
  return (
    <section className="py-12 md:py-16 bg-white border-b border-gray-100">
      <div className="max-w-5xl mx-auto px-5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-8">
          {stats.map((s, idx) => (
            <div
              key={idx}
              className="text-center"
              data-testid={`stat-${idx}`}
            >
              <div
                className="font-display font-bold text-3xl sm:text-4xl md:text-5xl mb-1"
                style={{
                  background: "linear-gradient(135deg, #1d4ed8, #3b82f6)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                <AnimatedNumber target={s.target} suffix={s.suffix} />
              </div>
              <div className="font-bold text-gray-900 text-sm md:text-base">{s.label}</div>
              <div className="text-gray-400 text-xs mt-0.5">{s.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
