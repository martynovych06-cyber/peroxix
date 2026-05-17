import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const TICKER_TEXT = "🔥 TYLKO DZIŚ — QUANTOFIX® Peroxide 25 za 149,99 zł \u00A0·\u00A0 Zamów teraz na Telegram @peroxix \u00A0·\u00A0 ⚡ Wynik w 15 sekund \u00A0·\u00A0 🇩🇪 Made in Germany \u00A0·\u00A0 100 testów w opakowaniu \u00A0·\u00A0 ";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = [
    { href: "#zalety", label: "Zalety" },
    { href: "#jak-dziala", label: "Jak działa" },
    { href: "#o-produkcie", label: "O produkcie" },
    { href: "#zastosowania", label: "Zastosowania" },
  ];

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      {/* ── Announcement ticker ── */}
      <div className="bg-blue-600 text-white overflow-hidden h-9 flex items-center">
        <div className="marquee-track gap-0">
          {/* Duplicate text for seamless loop */}
          {[...Array(2)].map((_, i) => (
            <span key={i} className="text-xs font-semibold tracking-wide px-0">
              {TICKER_TEXT}
              {TICKER_TEXT}
              {TICKER_TEXT}
            </span>
          ))}
        </div>
      </div>

      {/* ── Main nav ── */}
      <div
        className={`transition-all duration-300 ${
          scrolled || open
            ? "bg-[#0a0f1e]/95 backdrop-blur-md border-b border-white/5 shadow-lg"
            : "bg-[#0a0f1e]/80 backdrop-blur-sm"
        }`}
      >
        <div className="max-w-5xl mx-auto px-5 h-16 flex items-center justify-between">
          <a href="/" className="font-display font-bold text-[17px] text-white tracking-tight">
            QUANTOFIX<sup className="text-[10px] text-blue-400 align-super">®</sup>
          </a>

          <nav className="hidden md:flex items-center gap-7">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <button
            className="md:hidden p-2 text-gray-300 rounded-md"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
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
              >
                {l.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
