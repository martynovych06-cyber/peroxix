import React from "react";
import { FaTelegram } from "react-icons/fa";

export default function Footer() {
  return (
    <div className="bg-white">
      {/* White → Dark */}
      <div className="-mb-px">
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="w-full block h-14 md:h-20" style={{ display: 'block', background: 'white' }}>
          <path d="M0,90 L0,60 C360,90 720,10 1080,55 C1260,75 1380,35 1440,55 L1440,90 Z" fill="#030712" />
        </svg>
      </div>

      <footer className="bg-[#030712] pt-8 pb-12">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 flex flex-col items-center gap-6 text-center">

          <a
            href="https://t.me/peroxix"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-base px-10 py-4 rounded-2xl transition-all shadow-2xl shadow-blue-900/40 hover:shadow-blue-700/40 hover:-translate-y-0.5 active:scale-95"
            data-testid="link-footer-telegram"
          >
            <FaTelegram className="w-5 h-5 flex-shrink-0 group-hover:scale-110 transition-transform" />
            Zamów na Telegram · @peroxix
          </a>

          <div className="w-16 h-px bg-white/10" />

          <p className="text-xs text-gray-700 tracking-wide">© 2026 QUANTOFIX · Dystrybucja przez Telegram</p>
        </div>
      </footer>
    </div>
  );
}
