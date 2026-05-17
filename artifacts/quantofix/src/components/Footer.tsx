import React from "react";
import { FaTelegram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#030712] pt-2 pb-10">
      <div className="max-w-5xl mx-auto px-5 flex flex-col items-center gap-5 text-center">
        <a
          href="https://t.me/peroxix"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2.5 bg-blue-600 hover:bg-blue-500 active:scale-95 text-white font-bold text-base h-14 px-10 rounded-2xl transition-all shadow-xl shadow-blue-900/40"
          data-testid="link-footer-telegram"
        >
          <FaTelegram className="w-5 h-5" />
          Zamów na Telegram · @peroxix
        </a>
        <p className="text-xs text-gray-700">© 2026 QUANTOFIX · Dystrybucja przez Telegram</p>
      </div>
    </footer>
  );
}
