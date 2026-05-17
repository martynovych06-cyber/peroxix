import React from "react";

export default function Footer() {
  return (
    <div className="bg-white">
      <div className="-mb-px">
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="w-full block h-14 md:h-20" style={{ display: 'block', background: 'white' }}>
          <path d="M0,90 L0,60 C360,90 720,10 1080,55 C1260,75 1380,35 1440,55 L1440,90 Z" fill="#030712" />
        </svg>
      </div>
      <footer className="bg-[#030712] pt-6 pb-16 md:pb-10">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 flex flex-col items-center text-center">
          <p className="text-xs text-gray-700 tracking-wide">© 2026 QUANTOFIX · Dystrybucja przez Telegram</p>
        </div>
      </footer>
    </div>
  );
}
