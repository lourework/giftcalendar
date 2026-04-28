"use client";

import type { CalendarFormData } from "@/lib/types";

type Props = {
  data: CalendarFormData;
  onChange: (patch: Partial<CalendarFormData>) => void;
  onNext: () => void;
};

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-semibold text-gray-700">{label}</label>
      {children}
    </div>
  );
}

const inputCls =
  "w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#e34041]/40 focus:border-[#e34041] transition-colors";

export default function Step1Setup({ data, onChange, onNext }: Props) {
  const valid =
    data.giverName.trim() &&
    data.giverEmail.trim() &&
    data.receiverName.trim() &&
    data.receiverEmail.trim() &&
    data.finalDate &&
    data.totalGifts >= 1 &&
    data.totalGifts <= 31;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (valid) onNext();
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid grid-cols-2 gap-4">
        <Field label="Your name">
          <input
            className={inputCls}
            type="text"
            placeholder="Alex"
            value={data.giverName}
            onChange={(e) => onChange({ giverName: e.target.value })}
            required
          />
        </Field>
        <Field label="Your email">
          <input
            className={inputCls}
            type="email"
            placeholder="alex@example.com"
            value={data.giverEmail}
            onChange={(e) => onChange({ giverEmail: e.target.value })}
            required
          />
        </Field>
        <Field label="Receiver's name">
          <input
            className={inputCls}
            type="text"
            placeholder="Sofia"
            value={data.receiverName}
            onChange={(e) => onChange({ receiverName: e.target.value })}
            required
          />
        </Field>
        <Field label="Receiver's email">
          <input
            className={inputCls}
            type="email"
            placeholder="sofia@example.com"
            value={data.receiverEmail}
            onChange={(e) => onChange({ receiverEmail: e.target.value })}
            required
          />
        </Field>
      </div>

      <Field label="Final gift date (e.g. their birthday)">
        <input
          className={inputCls}
          type="date"
          value={data.finalDate}
          onChange={(e) => onChange({ finalDate: e.target.value })}
          required
        />
        <p className="text-xs text-gray-400 mt-1">
          Unlock dates count backwards from this day.
        </p>
      </Field>

      <Field label="Number of gifts (1–31)">
        <div className="flex items-center gap-3">
          <input
            type="range"
            min={1}
            max={31}
            value={data.totalGifts}
            onChange={(e) =>
              onChange({
                totalGifts: Number(e.target.value),
                gifts: Array.from({ length: Number(e.target.value) }, (_, i) =>
                  data.gifts[i] ?? { icon: "🎁", message: "", link: "", couponUrl: "" }
                ),
              })
            }
            className="flex-1"
          />
          <span className="w-8 text-center font-bold text-gray-700">
            {data.totalGifts}
          </span>
        </div>
      </Field>

      <button
        type="submit"
        disabled={!valid}
        className="mt-2 self-end inline-flex items-center gap-2 bg-[#e34041] text-white font-semibold px-6 py-3 rounded-xl disabled:opacity-40 hover:bg-[#c73233] transition-colors"
      >
        Next →
      </button>
    </form>
  );
}
