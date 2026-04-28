"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { type CalendarFormData, type StickerData } from "@/lib/types";
import { COLOR_HEX, FONT_FAMILY, buildUnlockDates, formatDate } from "@/lib/utils";

type Props = {
  data: CalendarFormData;
  onStickerMove?: (stickers: StickerData[]) => void;
};

export default function CalendarPreview({ data, onStickerMove }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  const bgHex = COLOR_HEX[data.bgColor] ?? "#ece6d8";
  const fontHex = COLOR_HEX[data.fontColor] ?? "#e34041";
  const fontFamily = FONT_FAMILY[data.fontStyle] ?? '"Gochi Hand", cursive';

  const unlockDates =
    data.finalDate && data.totalGifts > 0
      ? buildUnlockDates(new Date(data.finalDate), data.totalGifts)
      : [];

  function handleDragEnd(
    sticker: StickerData,
    info: { offset: { x: number; y: number } }
  ) {
    if (!containerRef.current || !onStickerMove) return;
    const rect = containerRef.current.getBoundingClientRect();
    const currentPx = (sticker.x / 100) * rect.width;
    const currentPy = (sticker.y / 100) * rect.height;
    const newX = Math.max(0, Math.min(100, ((currentPx + info.offset.x) / rect.width) * 100));
    const newY = Math.max(0, Math.min(100, ((currentPy + info.offset.y) / rect.height) * 100));
    onStickerMove(
      data.stickers.map((s) => (s.id === sticker.id ? { ...s, x: newX, y: newY } : s))
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative rounded-2xl shadow-lg overflow-hidden select-none"
      style={{ backgroundColor: bgHex, minHeight: 320, padding: "24px 20px" }}
    >
      {/* Draggable stickers */}
      {data.stickers.map((sticker) => (
        <motion.div
          key={sticker.id}
          drag
          dragMomentum={false}
          onDragEnd={(_, info) => handleDragEnd(sticker, info)}
          className="absolute text-3xl cursor-grab active:cursor-grabbing z-10"
          style={{ left: `${sticker.x}%`, top: `${sticker.y}%` }}
          whileDrag={{ scale: 1.2 }}
        >
          {sticker.emoji}
        </motion.div>
      ))}

      {/* Header */}
      <div className="text-center mb-4">
        <p
          className="text-xl"
          style={{ fontFamily, color: fontHex }}
        >
          {data.title || `To: ${data.receiverName || "…"}`}
        </p>
      </div>

      {/* Gift grid */}
      {unlockDates.length > 0 ? (
        <div className="grid grid-cols-4 gap-2">
          {data.gifts.slice(0, data.totalGifts).map((gift, i) => (
            <div
              key={i}
              className="flex flex-col items-center justify-center gap-1 rounded-xl bg-white/50 py-3 text-center"
            >
              <span className="text-2xl">{gift.icon || "🎁"}</span>
              <span className="text-[10px] text-gray-600">
                {unlockDates[i] ? formatDate(unlockDates[i]) : ""}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex items-center justify-center h-24 text-sm text-gray-400">
          Fill in Step 1 to see your calendar
        </div>
      )}
    </div>
  );
}
