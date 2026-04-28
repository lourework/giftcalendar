"use client";

import { FONT_OPTIONS, type FontStyle } from "@/lib/types";

type Props = {
  value: FontStyle;
  onChange: (key: FontStyle) => void;
};

export default function FontPicker({ value, onChange }: Props) {
  return (
    <div className="flex flex-col gap-2">
      {FONT_OPTIONS.map(({ key, label, family }) => (
        <button
          key={key}
          type="button"
          onClick={() => onChange(key)}
          className={`flex items-center justify-between px-4 py-2 rounded-xl border-2 text-left transition-colors ${
            value === key
              ? "border-[#e34041] bg-[#fef2f2]"
              : "border-gray-200 hover:border-gray-300"
          }`}
        >
          <span className="text-sm text-gray-600">{label}</span>
          <span
            className="text-lg text-gray-800"
            style={{ fontFamily: `"${family}", cursive, system-ui` }}
          >
            Hello!
          </span>
        </button>
      ))}
    </div>
  );
}
