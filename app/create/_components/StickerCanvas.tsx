"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { STICKER_OPTIONS, type StickerData } from "@/lib/types";

type Props = {
  stickers: StickerData[];
  onChange: (stickers: StickerData[]) => void;
};

export default function StickerCanvas({ stickers, onChange }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  function addSticker(emoji: string) {
    const newSticker: StickerData = {
      id: crypto.randomUUID(),
      emoji,
      x: 50 + Math.random() * 20 - 10,
      y: 20 + Math.random() * 20 - 10,
    };
    onChange([...stickers, newSticker]);
  }

  function removeSticker(id: string) {
    onChange(stickers.filter((s) => s.id !== id));
  }

  function updatePosition(id: string, x: number, y: number) {
    onChange(stickers.map((s) => (s.id === id ? { ...s, x, y } : s)));
  }

  function handleDragEnd(
    id: string,
    info: { offset: { x: number; y: number }; point: { x: number; y: number } }
  ) {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    // Find current sticker to get its current position
    const sticker = stickers.find((s) => s.id === id);
    if (!sticker) return;

    // Current pixel position from % + drag delta
    const currentPx = (sticker.x / 100) * rect.width;
    const currentPy = (sticker.y / 100) * rect.height;
    const newPx = Math.max(0, Math.min(rect.width, currentPx + info.offset.x));
    const newPy = Math.max(0, Math.min(rect.height, currentPy + info.offset.y));

    updatePosition(id, (newPx / rect.width) * 100, (newPy / rect.height) * 100);
  }

  return (
    <div className="space-y-3">
      {/* Tray */}
      <div className="flex flex-wrap gap-2 p-3 bg-gray-50 rounded-xl border border-gray-200">
        {STICKER_OPTIONS.map(({ emoji, label }) => (
          <button
            key={emoji}
            type="button"
            title={`Add ${label}`}
            onClick={() => addSticker(emoji)}
            className="w-10 h-10 text-2xl rounded-lg border border-gray-200 bg-white hover:bg-gray-50 hover:scale-110 transition-all flex items-center justify-center"
          >
            {emoji}
          </button>
        ))}
      </div>

      {/* Canvas — rendered on the preview, this component just manages the tray */}
      {stickers.length > 0 && (
        <div
          ref={containerRef}
          className="relative w-full h-12 bg-gray-50 rounded-lg border border-dashed border-gray-300 overflow-hidden text-xs text-gray-400 flex items-center justify-center"
        >
          {stickers.map((s) => (
            <div key={s.id} className="inline-flex items-center gap-1 mx-1">
              <span className="text-lg">{s.emoji}</span>
              <button
                type="button"
                onClick={() => removeSticker(s.id)}
                className="text-gray-400 hover:text-red-400 text-xs leading-none"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
      {stickers.length === 0 && (
        <p className="text-xs text-gray-400">
          Click a sticker above to add it — drag it anywhere on the preview.
        </p>
      )}
    </div>
  );
}
