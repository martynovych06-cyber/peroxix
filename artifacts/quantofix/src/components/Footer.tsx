import React from "react";
import { FaTelegram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#030712] text-white">
      <div className="max-w-5xl mx-auto px-5 pb-12 pt-10">
        <div className="flex flex-col items-center text-center gap-6">

          <div>
            <div className="font-display font-bold text-2xl text-white mb-1">
              QUANTOFIX<sup className="text-xs text-blue-400">®</sup> Peroxide 25
            </div>
            <p className="text-gray-500 text-sm">Oryginalny produkt MACHEREY-NAGEL · Niemcy</p>
          </div>

          <a
            href="https://t.me/peroxix"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 bg-blue-600 hover:bg-blue-500 active:scale-95 text-white font-bold text-base h-14 px-10 rounded-2xl transition-all shadow-xl shadow-blue-900/40 w-full sm:w-auto max-w-xs"
            data-testid="link-footer-telegram"
          >
            <FaTelegram className="w-5 h-5" />
            Zamów na Telegram · @peroxix
          </a>

          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-1">
            {[
              { href: "#zalety", label: "Zalety" },
              { href: "#jak-dziala", label: "Jak działa" },
              { href: "#o-produkcie", label: "O produkcie" },
              { href: "#zastosowania", label: "Zastosowania" },
            ].map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-xs text-gray-600 hover:text-white transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="w-full pt-6 border-t border-gray-800">
            <p className="text-xs text-gray-700">© 2026 QUANTOFIX · Dystrybucja przez Telegram</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
