"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { isUnlocked, formatDate } from "@/lib/utils";
import GiftOpenModal from "./GiftOpenModal";

type Gift = {
  id: string;
  icon: string;
  message: string;
  link: string | null;
  couponUrl: string | null;
  unlockDate: string; // ISO string from server
  isOpened: boolean;
};

type Props = { gift: Gift; onOpened: () => void };

export default function GiftCard({ gift, onOpened }: Props) {
  const [showModal, setShowModal] = useState(false);
  const [opened, setOpened] = useState(gift.isOpened);
  const unlocked = isUnlocked(new Date(gift.unlockDate));

  async function handleOpen() {
    if (!unlocked || opened) return;
    await fetch(`/api/gifts/${gift.id}/open`, { method: "POST" });
    setOpened(true);
    setShowModal(true);
    onOpened();
  }

  return (
    <>
      <motion.div
        whileHover={unlocked && !opened ? { scale: 1.04 } : {}}
        whileTap={unlocked && !opened ? { scale: 0.97 } : {}}
        onClick={handleOpen}
        className={`
          relative flex flex-col items-center justify-center gap-2
          rounded-2xl border-2 p-4 min-h-[120px] cursor-default
          transition-all select-none
          ${
            opened
              ? "border-gray-200 bg-gray-50 opacity-70"
              : unlocked
              ? "border-[#e34041] bg-white cursor-pointer pulse-ring"
              : "border-gray-200 bg-gray-50 opacity-50 cursor-not-allowed"
          }
        `}
      >
        <span className={`text-4xl ${!unlocked && !opened ? "grayscale opacity-60" : ""}`}>
          {unlocked || opened ? gift.icon : "🔒"}
        </span>
        <span className="text-xs font-medium text-gray-500">
          {formatDate(new Date(gift.unlockDate))}
        </span>
        {opened && (
          <span className="absolute top-2 right-2 text-green-500 text-sm font-bold">✓</span>
        )}
        {unlocked && !opened && (
          <span className="text-[10px] font-semibold text-[#e34041] uppercase tracking-wide animate-pulse">
            Open
          </span>
        )}
      </motion.div>

      {showModal && (
        <GiftOpenModal
          gift={gift}
          onClose={() => setShowModal(false)}
          onReactionSent={() => setShowModal(false)}
        />
      )}
    </>
  );
}
