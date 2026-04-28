"use client";

import { ICON_OPTIONS } from "@/lib/types";

type Props = {
  value: string;
  onChange: (icon: string) => void;
};

export default function IconGrid({ value, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {ICON_OPTIONS.map(({ key, label }) => (
        <button
          key={key}
          type="button"
          title={label}
          onClick={() => onChange(key)}
          className={`w-11 h-11 text-2xl rounded-xl border-2 flex items-center justify-center transition-all hover:scale-110 ${
            value === key
              ? "border-[#e34041] bg-[#fef2f2] scale-110"
              : "border-gray-200 hover:border-gray-300"
          }`}
        >
          {key}
        </button>
      ))}
    </div>
  );
}
