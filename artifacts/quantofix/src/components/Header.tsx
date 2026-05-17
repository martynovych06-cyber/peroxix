import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { FaTelegram } from "react-icons/fa";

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
    { href: "#faq", label: "FAQ" },
  ];

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      {/* Announcement ticker */}
      <div className="bg-blue-600 text-white overflow-hidden h-9 flex items-center">
        <div className="marquee-track gap-0">
          {[...Array(2)].map((_, i) => (
            <span key={i} className="text-xs font-semibold tracking-wide">
              {TICKER_TEXT}{TICKER_TEXT}{TICKER_TEXT}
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

          <a
            href="https://t.me/peroxix"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold px-4 py-2.5 rounded-xl transition-all shadow-lg shadow-blue-900/30 flex-shrink-0"
          >
            <FaTelegram className="w-4 h-4" />
            Zamów
          </a>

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
            <a
              href="https://t.me/peroxix"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-center justify-center gap-2.5 bg-blue-600 text-white font-bold text-base h-14 rounded-2xl"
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
