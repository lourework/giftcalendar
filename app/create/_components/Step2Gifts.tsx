"use client";

import { useState } from "react";
import { DragDropContext, Droppable, Draggable, type DropResult } from "@hello-pangea/dnd";
import type { CalendarFormData, GiftFormData } from "@/lib/types";
import IconGrid from "./IconGrid";
import { buildUnlockDates, formatDate } from "@/lib/utils";

type Props = {
  data: CalendarFormData;
  onChange: (patch: Partial<CalendarFormData>) => void;
  onNext: () => void;
  onBack: () => void;
};

export default function Step2Gifts({ data, onChange, onNext, onBack }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);

  const unlockDates = data.finalDate
    ? buildUnlockDates(new Date(data.finalDate), data.totalGifts)
    : [];

  function updateGift(index: number, patch: Partial<GiftFormData>) {
    const updated = data.gifts.map((g, i) => (i === index ? { ...g, ...patch } : g));
    onChange({ gifts: updated });
  }

  function handleDragEnd(result: DropResult) {
    if (!result.destination) return;
    const gifts = [...data.gifts];
    const [moved] = gifts.splice(result.source.index, 1);
    gifts.splice(result.destination.index, 0, moved);
    onChange({ gifts });
    if (activeIndex === result.source.index) setActiveIndex(result.destination.index);
  }

  const allFilled = data.gifts.every((g) => g.message.trim());

  const active = data.gifts[activeIndex] ?? { icon: "🎁", message: "", link: "", couponUrl: "" };

  return (
    <div className="flex gap-6">
      {/* Left: gift list */}
      <div className="w-52 flex-shrink-0">
        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="gifts">
            {(provided) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className="flex flex-col gap-1"
              >
                {data.gifts.map((gift, i) => (
                  <Draggable key={i} draggableId={String(i)} index={i}>
                    {(drag, snapshot) => (
                      <button
                        ref={drag.innerRef}
                        {...drag.draggableProps}
                        {...drag.dragHandleProps}
                        type="button"
                        onClick={() => setActiveIndex(i)}
                        className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-left transition-colors ${
                          activeIndex === i
                            ? "bg-[#fef2f2] border-2 border-[#e34041] font-semibold"
                            : "border-2 border-transparent hover:bg-gray-50"
                        } ${snapshot.isDragging ? "shadow-lg" : ""}`}
                      >
                        <span className="text-lg">{gift.icon}</span>
                        <span className="flex-1 truncate text-gray-700">
                          Gift {i + 1}
                        </span>
                        {gift.message.trim() && (
                          <span className="text-green-500 text-xs">✓</span>
                        )}
                      </button>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
      </div>

      {/* Right: active gift editor */}
      <div className="flex-1 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-gray-800">
            Gift {activeIndex + 1}
            {unlockDates[activeIndex] && (
              <span className="ml-2 text-sm font-normal text-gray-400">
                unlocks {formatDate(unlockDates[activeIndex])}
              </span>
            )}
          </h3>
        </div>

        <div>
          <p className="text-sm font-semibold text-gray-700 mb-2">Icon</p>
          <IconGrid
            value={active.icon}
            onChange={(icon) => updateGift(activeIndex, { icon })}
          />
        </div>

        <div>
          <p className="text-sm font-semibold text-gray-700 mb-1">Message</p>
          <textarea
            className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#e34041]/40 focus:border-[#e34041] min-h-[100px] resize-none"
            placeholder="Write something heartfelt…"
            value={active.message}
            onChange={(e) => updateGift(activeIndex, { message: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <p className="text-sm font-semibold text-gray-700 mb-1">Link (optional)</p>
            <input
              type="url"
              className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#e34041]/40 focus:border-[#e34041]"
              placeholder="https://…"
              value={active.link}
              onChange={(e) => updateGift(activeIndex, { link: e.target.value })}
            />
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-700 mb-1">Coupon image URL (optional)</p>
            <input
              type="url"
              className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#e34041]/40 focus:border-[#e34041]"
              placeholder="Cloudinary URL…"
              value={active.couponUrl}
              onChange={(e) => updateGift(activeIndex, { couponUrl: e.target.value })}
            />
          </div>
        </div>

        <div className="flex justify-between mt-2">
          <button
            type="button"
            onClick={onBack}
            className="text-sm text-gray-500 hover:text-gray-700 px-4 py-2"
          >
            ← Back
          </button>
          <button
            type="button"
            onClick={onNext}
            disabled={!allFilled}
            className="inline-flex items-center gap-2 bg-[#e34041] text-white font-semibold px-6 py-3 rounded-xl disabled:opacity-40 hover:bg-[#c73233] transition-colors"
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}
