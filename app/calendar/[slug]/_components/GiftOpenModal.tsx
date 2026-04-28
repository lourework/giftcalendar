"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Gift = {
  id: string;
  icon: string;
  message: string;
  link: string | null;
  couponUrl: string | null;
};

type Props = {
  gift: Gift;
  onClose: () => void;
  onReactionSent: () => void;
};

export default function GiftOpenModal({ gift, onClose, onReactionSent }: Props) {
  const [phase, setPhase] = useState<"opening" | "revealed" | "thankyou" | "sent">("opening");
  const [reactionText, setReactionText] = useState("");
  const [sending, setSending] = useState(false);

  async function sendReaction() {
    if (!reactionText.trim()) return;
    setSending(true);
    try {
      await fetch("/api/reactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ giftId: gift.id, receiverMessage: reactionText }),
      });
      setPhase("sent");
      onReactionSent();
    } finally {
      setSending(false);
    }
  }

  return (
    <AnimatePresence>
      {/* Backdrop */}
      <motion.div
        key="backdrop"
        className="fixed inset-0 bg-black/60 z-40 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        {/* Modal card */}
        <motion.div
          key="modal"
          className="relative z-50 bg-white rounded-3xl shadow-2xl max-w-sm w-full p-8 flex flex-col items-center gap-5 overflow-hidden"
          initial={{ scale: 0.3, opacity: 0 }}
          animate={{ scale: 1, opacity: 1, transition: { type: "spring", damping: 18, stiffness: 200 } }}
          exit={{ scale: 0.8, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Lid animation */}
          {phase === "opening" && (
            <motion.div
              className="absolute inset-x-0 top-0 h-24 bg-[#e34041] rounded-t-3xl"
              initial={{ y: 0, rotateX: 0 }}
              animate={{ y: -80, rotateX: -110 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              onAnimationComplete={() => setPhase("revealed")}
              style={{ transformOrigin: "top center", perspective: 800 }}
            />
          )}

          {/* Icon pop-in */}
          <motion.span
            className="text-7xl mt-4"
            initial={{ scale: 0 }}
            animate={phase !== "opening" ? { scale: [0, 1.2, 1] } : { scale: 0 }}
            transition={{ duration: 0.4, times: [0, 0.6, 1] }}
          >
            {gift.icon}
          </motion.span>

          {/* Message */}
          {phase !== "opening" && (
            <motion.p
              className="text-gray-700 text-center text-base leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              {gift.message}
            </motion.p>
          )}

          {/* Link */}
          {phase !== "opening" && gift.link && (
            <motion.a
              href={gift.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[#e34041] font-semibold underline"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              🔗 Open link
            </motion.a>
          )}

          {/* Coupon image */}
          {phase !== "opening" && gift.couponUrl && (
            <motion.img
              src={gift.couponUrl}
              alt="Coupon"
              className="rounded-xl max-h-40 object-contain"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            />
          )}

          {/* Thank-you section */}
          {phase === "revealed" && (
            <motion.button
              type="button"
              onClick={() => setPhase("thankyou")}
              className="w-full bg-[#e34041] text-white font-semibold rounded-xl py-3 hover:bg-[#c73233] transition-colors"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              💌 Send a thank you
            </motion.button>
          )}

          {phase === "thankyou" && (
            <div className="w-full flex flex-col gap-3">
              <textarea
                className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#e34041]/40 focus:border-[#e34041] min-h-[80px]"
                placeholder="Write a thank-you note…"
                value={reactionText}
                onChange={(e) => setReactionText(e.target.value)}
              />
              <button
                type="button"
                onClick={sendReaction}
                disabled={sending || !reactionText.trim()}
                className="w-full bg-[#e34041] text-white font-semibold rounded-xl py-3 disabled:opacity-40 hover:bg-[#c73233] transition-colors"
              >
                {sending ? "Sending…" : "Send ✉️"}
              </button>
            </div>
          )}

          {phase === "sent" && (
            <p className="text-green-600 font-semibold">✓ Thank you sent!</p>
          )}

          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-xl leading-none"
          >
            ×
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
