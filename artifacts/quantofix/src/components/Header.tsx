import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { FaTelegram } from "react-icons/fa";

function getTimeUntilMidnight() {
  const now = new Date();
  const midnight = new Date();
  midnight.setHours(24, 0, 0, 0);
  const diff = midnight.getTime() - now.getTime();
  const h = Math.floor(diff / 3_600_000);
  const m = Math.floor((diff % 3_600_000) / 60_000);
  const s = Math.floor((diff % 60_000) / 1_000);
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [countdown, setCountdown] = useState(getTimeUntilMidnight);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const id = setInterval(() => setCountdown(getTimeUntilMidnight()), 1000);
    return () => clearInterval(id);
  }, []);

  const links = [
    { href: "#zalety", label: "Zalety" },
    { href: "#jak-dziala", label: "Jak działa" },
    { href: "#o-produkcie", label: "O produkcie" },
    { href: "#zastosowania", label: "Zastosowania" },
    { href: "#faq", label: "FAQ" },
  ];

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      {/* Announcement bar — gradient + countdown */}
      <div
        className="overflow-hidden h-9 flex items-center"
        style={{
          background: "linear-gradient(90deg, #0f1f5c 0%, #1a3a8f 35%, #1e40af 60%, #1a3a8f 85%, #0f1f5c 100%)",
        }}
      >
        <div className="marquee-track">
          {[...Array(2)].map((_, i) => (
            <span key={i} className="text-xs font-semibold tracking-wide text-blue-100">
              🔥 Promocja kończy się za&nbsp;
              <span className="font-black text-white tabular-nums">{countdown}</span>
              &nbsp;— zamów teraz i zaoszczędź 49 zł&nbsp;&nbsp;·&nbsp;&nbsp;
              ⚡ Wynik w 15 sekund&nbsp;&nbsp;·&nbsp;&nbsp;
              🇩🇪 Made in Germany&nbsp;&nbsp;·&nbsp;&nbsp;
              📦 Dostawa InPost&nbsp;&nbsp;·&nbsp;&nbsp;
              ✅ 100 testów w opakowaniu&nbsp;&nbsp;·&nbsp;&nbsp;
            </span>
          ))}
        </div>
      </div>

      {/* Main nav */}
      <div className={`transition-all duration-300 ${
        scrolled || open
          ? "bg-[#0a0f1e]/95 backdrop-blur-md border-b border-white/5 shadow-lg"
          : "bg-[#0a0f1e]/80 backdrop-blur-sm"
      }`}>
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
          <a href="/" className="font-display font-bold text-[17px] text-white tracking-tight flex-shrink-0">
            QUANTOFIX<sup className="text-[10px] text-blue-400 align-super">®</sup>
          </a>

          <nav className="hidden md:flex items-center gap-6 flex-1 justify-center">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="text-sm font-medium text-gray-400 hover:text-white transition-colors whitespace-nowrap">
                {l.label}
              </a>
            ))}
          </nav>

          <button
            className="md:hidden p-2 text-gray-300 rounded-md"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
            style={{ minHeight: 44, minWidth: 44 }}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {open && (
          <div className="md:hidden bg-[#0d1426] border-t border-white/5 px-5 pb-5 pt-2">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex items-center px-2 py-3.5 text-base font-medium text-gray-300 hover:text-white border-b border-white/5 last:border-0"
                style={{ minHeight: 44 }}
              >
                {l.label}
              </a>
            ))}
            <a
              href="https://t.me/peroxix"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-center justify-center gap-2.5 bg-blue-600 text-white font-bold text-base h-14 rounded-2xl"
              style={{ minHeight: 44 }}
            >
              <FaTelegram className="w-5 h-5" />
              Zamów · 149,99 zł
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
