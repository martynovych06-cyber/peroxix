import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTelegram } from "react-icons/fa";

const ORDERS = [
  { city: "Warszawa", name: "Marek K.", ago: "2 min temu" },
  { city: "Kraków", name: "Anna W.", ago: "5 min temu" },
  { city: "Wrocław", name: "Piotr S.", ago: "8 min temu" },
  { city: "Gdańsk", name: "Katarzyna M.", ago: "12 min temu" },
  { city: "Poznań", name: "Tomasz R.", ago: "3 min temu" },
  { city: "Łódź", name: "Ewa N.", ago: "7 min temu" },
  { city: "Szczecin", name: "Michał B.", ago: "14 min temu" },
  { city: "Lublin", name: "Agnieszka D.", ago: "6 min temu" },
  { city: "Katowice", name: "Robert J.", ago: "9 min temu" },
  { city: "Bydgoszcz", name: "Monika C.", ago: "11 min temu" },
];

function getRandom() {
  return ORDERS[Math.floor(Math.random() * ORDERS.length)];
}

function getDelay() {
  return 18000 + Math.random() * 22000;
}

export default function SocialProofToast() {
  const [visible, setVisible] = useState(false);
  const [order, setOrder] = useState(getRandom());

  useEffect(() => {
    let showTimer: ReturnType<typeof setTimeout>;
    let hideTimer: ReturnType<typeof setTimeout>;

    const schedule = () => {
      showTimer = setTimeout(() => {
        setOrder(getRandom());
        setVisible(true);
        hideTimer = setTimeout(() => {
          setVisible(false);
          schedule();
        }, 4500);
      }, getDelay());
    };

    schedule();
    return () => { clearTimeout(showTimer); clearTimeout(hideTimer); };
  }, []);

  return (
    <div className="fixed bottom-20 left-4 z-40 md:bottom-6 pointer-events-none">
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, x: -60, scale: 0.92 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -40, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="pointer-events-auto flex items-center gap-3 pr-4 pl-3 py-3 rounded-2xl max-w-[260px]"
            style={{
              background: "rgba(10,15,30,0.88)",
              backdropFilter: "blur(18px)",
              WebkitBackdropFilter: "blur(18px)",
              border: "1px solid rgba(255,255,255,0.09)",
              boxShadow: "0 8px 32px rgba(0,0,0,0.45)",
            }}
          >
            <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-900/40">
              <FaTelegram className="w-4 h-4 text-white" />
            </div>
            <div className="min-w-0">
              <p className="text-white text-xs font-semibold leading-snug truncate">
                {order.name} z {order.city}
              </p>
              <p className="text-gray-400 text-[11px] leading-snug">
                właśnie zamówił · {order.ago}
              </p>
            </div>
            <div className="flex-shrink-0 ml-1">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
