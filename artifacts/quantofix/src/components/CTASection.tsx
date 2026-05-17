import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaTelegram } from "react-icons/fa";
import { Send, Package, User } from "lucide-react";

export default function CTASection() {
  const [name, setName] = useState("");
  const [qty, setQty] = useState("1");
  const [sent, setSent] = useState(false);

  const handleOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const text = encodeURIComponent(
      `Dzień dobry! Chciałbym zamówić QUANTOFIX Peroxide 25.\n\nImię: ${name.trim()}\nIlość opakowań: ${qty} szt.\n\nProszę o potwierdzenie i cenę.`
    );

    window.open(`https://t.me/peroxix?text=${text}`, "_blank", "noopener,noreferrer");
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="zamow" className="py-20 bg-white border-t border-gray-100">
      <div className="max-w-5xl mx-auto px-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden rounded-3xl bg-[#0a0f1e] px-6 py-10 md:px-14 md:py-14"
        >
          {/* Glow */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(37,99,235,0.18)_0%,_transparent_65%)] pointer-events-none" />
          <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid md:grid-cols-2 gap-10 md:gap-16 items-center">

            {/* Left text */}
            <div>
              <p className="text-xs font-bold tracking-widest text-blue-400 uppercase mb-3">Szybkie zamówienie</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
                Zamów<br />przez Telegram
              </h2>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Wypełnij formularz — kliknięcie przycisku otworzy Telegram z gotową wiadomością. Odpiszemy w ciągu kilku godzin.
              </p>
              <div className="flex flex-col gap-2 text-sm text-gray-500">
                <div className="flex items-center gap-2"><span className="text-green-400 text-base">✓</span> Oryginalne produkty MACHEREY-NAGEL</div>
                <div className="flex items-center gap-2"><span className="text-green-400 text-base">✓</span> Szybka dostawa</div>
                <div className="flex items-center gap-2"><span className="text-green-400 text-base">✓</span> Odpowiedź do 24h</div>
              </div>
            </div>

            {/* Right form */}
            <form
              onSubmit={handleOrder}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col gap-4"
              data-testid="form-order"
            >
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Imię i nazwisko
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jan Kowalski"
                    required
                    className="w-full bg-white/8 border border-white/15 rounded-xl px-4 py-3 pl-10 text-white placeholder-gray-600 text-sm focus:outline-none focus:border-blue-500 focus:bg-white/12 transition-colors"
                    data-testid="input-name"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Ilość opakowań (100 szt./op.)
                </label>
                <div className="relative">
                  <Package className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                  <select
                    value={qty}
                    onChange={(e) => setQty(e.target.value)}
                    className="w-full bg-white/8 border border-white/15 rounded-xl px-4 py-3 pl-10 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors appearance-none cursor-pointer"
                    data-testid="select-qty"
                    style={{ background: "rgba(255,255,255,0.05)" }}
                  >
                    <option value="1" style={{ background: "#0d1426" }}>1 opakowanie</option>
                    <option value="2" style={{ background: "#0d1426" }}>2 opakowania</option>
                    <option value="3" style={{ background: "#0d1426" }}>3 opakowania</option>
                    <option value="5" style={{ background: "#0d1426" }}>5 opakowań</option>
                    <option value="10" style={{ background: "#0d1426" }}>10 opakowań</option>
                    <option value="20+" style={{ background: "#0d1426" }}>20+ (hurtowo)</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className={`mt-1 w-full flex items-center justify-center gap-2.5 font-bold text-white h-13 rounded-xl transition-all text-sm ${
                  sent
                    ? "bg-green-600 cursor-default"
                    : "bg-blue-600 hover:bg-blue-500 active:scale-95 shadow-lg shadow-blue-900/30"
                }`}
                data-testid="button-send-order"
              >
                {sent ? (
                  <>✓ Otwarto Telegram!</>
                ) : (
                  <>
                    <FaTelegram className="w-4 h-4" />
                    Wyślij zamówienie przez Telegram
                  </>
                )}
              </button>

              <p className="text-center text-[11px] text-gray-600">
                Kliknięcie otworzy Telegram z gotową wiadomością
              </p>
            </form>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
