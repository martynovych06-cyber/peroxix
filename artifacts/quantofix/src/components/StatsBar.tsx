import React, { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { Zap, Target, Package, FlaskConical } from "lucide-react";

interface StatItem {
  icon: React.ElementType;
  color: string;
  bg: string;
  target: number;
  suffix: string;
  label: string;
  description: string;
}

const stats: StatItem[] = [
  { icon: Target,       color: "#3b82f6", bg: "#eff6ff", target: 95,  suffix: "%", label: "Dokładność",  description: "Precyzja pomiaru" },
  { icon: Zap,          color: "#f59e0b", bg: "#fffbeb", target: 15,  suffix: "s", label: "Czas wyniku", description: "Szybkość testu" },
  { icon: Package,      color: "#10b981", bg: "#ecfdf5", target: 100, suffix: "",  label: "Testów",      description: "W opakowaniu" },
  { icon: FlaskConical, color: "#8b5cf6", bg: "#f5f3ff", target: 25,  suffix: "",  label: "mg/L max",    description: "Zakres H₂O₂" },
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

  return <span ref={ref}>{display}{suffix}</span>;
}

export default function StatsBar() {
  return (
    <section className="py-10 md:py-14 bg-white">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div
                key={idx}
                className="flex flex-col items-center text-center p-5 rounded-2xl"
                style={{ background: `linear-gradient(145deg, white, ${s.bg})`, border: `1px solid ${s.bg}` }}
                data-testid={`stat-${idx}`}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ background: s.bg }}>
                  <Icon className="w-5 h-5" style={{ color: s.color }} strokeWidth={2} />
                </div>
                <div
                  className="font-display font-bold text-3xl sm:text-4xl mb-0.5 leading-none"
                  style={{
                    background: `linear-gradient(135deg, ${s.color}, ${s.color}bb)`,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  <AnimatedNumber target={s.target} suffix={s.suffix} />
                </div>
                <div className="font-bold text-gray-900 text-sm">{s.label}</div>
                <div className="text-gray-400 text-xs mt-0.5">{s.description}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
