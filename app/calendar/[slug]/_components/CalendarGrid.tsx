"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import GiftCard from "./GiftCard";

type Gift = {
  id: string;
  icon: string;
  message: string;
  link: string | null;
  couponUrl: string | null;
  unlockDate: string;
  isOpened: boolean;
};

type Props = {
  gifts: Gift[];
  totalGifts: number;
};

export default function CalendarGrid({ gifts, totalGifts }: Props) {
  const [openedCount, setOpenedCount] = useState(
    gifts.filter((g) => g.isOpened).length
  );
  const [allOpened, setAllOpened] = useState(false);

  function handleGiftOpened() {
    setOpenedCount((n) => {
      const next = n + 1;
      if (next >= totalGifts) setAllOpened(true);
      return next;
    });
  }

  return (
    <>
      <div className="grid grid-cols-4 gap-3 sm:gap-4">
        {gifts.map((gift) => (
          <GiftCard key={gift.id} gift={gift} onOpened={handleGiftOpened} />
        ))}
      </div>

      {/* All gifts opened celebration */}
      <AnimatePresence>
        {allOpened && (
          <motion.div
            className="fixed inset-0 flex flex-col items-center justify-center gap-6 bg-white/90 backdrop-blur-sm z-50 text-center p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="text-6xl"
              animate={{ rotate: [0, -10, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              🎊
            </motion.div>
            <h2 className="text-3xl font-bold text-gray-900">
              You opened all the gifts.
            </h2>
            <p className="text-xl text-gray-500">See you next time. 🎁</p>
            <button
              type="button"
              onClick={() => setAllOpened(false)}
              className="mt-4 px-6 py-3 rounded-2xl bg-[#e34041] text-white font-semibold hover:bg-[#c73233] transition-colors"
            >
              ✨ Close
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
