import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTelegram } from "react-icons/fa";

export default function MobileStickyBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed bottom-0 left-0 right-0 z-50 md:hidden"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
        >
          <div
            className="px-4 pt-3 pb-3 flex items-center gap-3"
            style={{
              background: "rgba(10,15,30,0.97)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              borderTop: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <div className="flex-1 min-w-0">
              <div className="text-white text-xs font-semibold truncate">QUANTOFIX® Peroxide 25</div>
              <div className="flex items-baseline gap-2 mt-0.5">
                <span className="text-white font-bold text-lg leading-none">149,99 zł</span>
                <span className="text-gray-500 text-xs line-through">199 zł</span>
                <span className="text-green-400 text-xs font-semibold">–25%</span>
              </div>
            </div>
            <a
              href="https://t.me/peroxix"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 inline-flex items-center gap-2 bg-blue-600 active:bg-blue-500 active:scale-95 text-white font-bold text-sm h-12 px-5 rounded-xl transition-all shadow-lg shadow-blue-900/50"
              style={{ minHeight: 44, minWidth: 44 }}
            >
              <FaTelegram className="w-4 h-4" />
              Kup teraz
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
