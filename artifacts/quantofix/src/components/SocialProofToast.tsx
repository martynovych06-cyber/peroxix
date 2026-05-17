import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ORDERS = [
  { city: "Warszawa", name: "Marek K.", ago: "2 min temu", avatar: "https://i.pravatar.cc/80?img=11" },
  { city: "Kraków", name: "Anna W.", ago: "5 min temu", avatar: "https://i.pravatar.cc/80?img=47" },
  { city: "Wrocław", name: "Piotr S.", ago: "8 min temu", avatar: "https://i.pravatar.cc/80?img=15" },
  { city: "Gdańsk", name: "Katarzyna M.", ago: "12 min temu", avatar: "https://i.pravatar.cc/80?img=32" },
  { city: "Poznań", name: "Tomasz R.", ago: "3 min temu", avatar: "https://i.pravatar.cc/80?img=8" },
  { city: "Łódź", name: "Ewa N.", ago: "7 min temu", avatar: "https://i.pravatar.cc/80?img=56" },
  { city: "Szczecin", name: "Michał B.", ago: "14 min temu", avatar: "https://i.pravatar.cc/80?img=3" },
  { city: "Lublin", name: "Agnieszka D.", ago: "6 min temu", avatar: "https://i.pravatar.cc/80?img=44" },
  { city: "Katowice", name: "Robert J.", ago: "9 min temu", avatar: "https://i.pravatar.cc/80?img=18" },
  { city: "Bydgoszcz", name: "Monika C.", ago: "11 min temu", avatar: "https://i.pravatar.cc/80?img=63" },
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
    <div className="fixed bottom-24 left-4 z-40 md:bottom-8 pointer-events-none">
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, x: -60, scale: 0.92 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -40, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="pointer-events-auto flex items-center gap-3 pr-4 pl-3 py-3 rounded-2xl max-w-[270px]"
            style={{
              background: "rgba(10,15,30,0.88)",
              backdropFilter: "blur(18px)",
              WebkitBackdropFilter: "blur(18px)",
              border: "1px solid rgba(255,255,255,0.09)",
              boxShadow: "0 8px 32px rgba(0,0,0,0.45)",
            }}
          >
            <div className="relative flex-shrink-0">
              <img
                src={order.avatar}
                alt={order.name}
                className="w-10 h-10 rounded-full object-cover border-2 border-white/10"
              />
              <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-[#0a0f1e]" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-white text-xs font-semibold leading-snug truncate">
                {order.name} z {order.city}
              </p>
              <p className="text-gray-400 text-[11px] leading-snug">
                właśnie zamówił · {order.ago}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
