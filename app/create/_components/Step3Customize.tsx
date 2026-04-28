"use client";

import type { CalendarFormData, ColorToken, FontStyle, StickerData } from "@/lib/types";
import ColorPalette from "./ColorPalette";
import FontPicker from "./FontPicker";
import StickerCanvas from "./StickerCanvas";

type Props = {
  data: CalendarFormData;
  onChange: (patch: Partial<CalendarFormData>) => void;
  onNext: () => void;
  onBack: () => void;
};

const inputCls =
  "w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#e34041]/40 focus:border-[#e34041]";

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm font-semibold text-gray-700">{label}</p>
      {children}
    </div>
  );
}

export default function Step3Customize({ data, onChange, onNext, onBack }: Props) {
  return (
    <div className="flex flex-col gap-5">
      <Section label="Header message">
        <input
          className={inputCls}
          type="text"
          placeholder={`Happy Birthday, ${data.receiverName || "…"}! 🎉`}
          value={data.title}
          onChange={(e) => onChange({ title: e.target.value })}
        />
      </Section>

      <Section label="Background color">
        <ColorPalette
          value={data.bgColor}
          onChange={(bgColor: ColorToken) => onChange({ bgColor })}
        />
      </Section>

      <Section label="Font family">
        <FontPicker
          value={data.fontStyle}
          onChange={(fontStyle: FontStyle) => onChange({ fontStyle })}
        />
      </Section>

      <Section label="Font color">
        <ColorPalette
          value={data.fontColor}
          onChange={(fontColor: ColorToken) => onChange({ fontColor })}
        />
      </Section>

      <Section label="Stickers">
        <StickerCanvas
          stickers={data.stickers}
          onChange={(stickers: StickerData[]) => onChange({ stickers })}
        />
      </Section>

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
          className="inline-flex items-center gap-2 bg-[#e34041] text-white font-semibold px-6 py-3 rounded-xl hover:bg-[#c73233] transition-colors"
        >
          Preview & Send →
        </button>
      </div>
    </div>
  );
}
