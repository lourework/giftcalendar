"use client";

import { COLOR_PALETTE, type ColorToken } from "@/lib/types";

type Props = {
  value: ColorToken;
  onChange: (token: ColorToken) => void;
};

export default function ColorPalette({ value, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-3">
      {COLOR_PALETTE.map(({ token, hex, label }) => (
        <button
          key={token}
          type="button"
          title={label}
          onClick={() => onChange(token)}
          className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${
            value === token ? "border-gray-800 scale-110" : "border-transparent"
          }`}
          style={{ backgroundColor: hex }}
        />
      ))}
    </div>
  );
}
