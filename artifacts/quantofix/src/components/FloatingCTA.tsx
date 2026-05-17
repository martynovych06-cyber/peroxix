import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTelegram } from "react-icons/fa";

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed bottom-5 right-4 sm:right-6 z-50"
          initial={{ opacity: 0, scale: 0.7, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: 24 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          {/* Pulsing ring */}
          <span className="absolute inset-0 rounded-2xl bg-blue-500/30 animate-ping pointer-events-none" style={{ animationDuration: '2s' }} />
          <motion.a
            href="https://t.me/peroxix"
            target="_blank"
            rel="noopener noreferrer"
            className="relative flex items-center gap-3 bg-blue-600 hover:bg-blue-500 text-white font-bold px-5 py-3.5 rounded-2xl shadow-2xl shadow-blue-900/60 transition-colors"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            data-testid="button-floating-telegram"
          >
            <FaTelegram className="w-5 h-5 flex-shrink-0" />
            <div className="flex flex-col leading-tight">
              <span className="text-sm font-bold">Zamów teraz</span>
              <span className="text-blue-200 text-[11px] font-medium">149,99 zł · 100 pasków</span>
            </div>
          </motion.a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
