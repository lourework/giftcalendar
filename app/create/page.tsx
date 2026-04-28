"use client";

import { useState } from "react";
import Link from "next/link";
import type { CalendarFormData } from "@/lib/types";
import CalendarPreview from "./_components/CalendarPreview";
import Step1Setup from "./_components/Step1Setup";
import Step2Gifts from "./_components/Step2Gifts";
import Step3Customize from "./_components/Step3Customize";
import Step4Preview from "./_components/Step4Preview";

const STEPS = ["Setup", "Build gifts", "Customize", "Preview & Send"];

const DEFAULT_DATA: CalendarFormData = {
  giverName: "",
  giverEmail: "",
  receiverName: "",
  receiverEmail: "",
  finalDate: "",
  totalGifts: 5,
  gifts: Array.from({ length: 5 }, () => ({ icon: "🎁", message: "", link: "", couponUrl: "" })),
  title: "",
  bgColor: "soft-linen",
  fontStyle: "gochi-hand",
  fontColor: "strawberry-red",
  stickers: [],
};

export default function CreatePage() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<CalendarFormData>(DEFAULT_DATA);

  function patch(partial: Partial<CalendarFormData>) {
    setData((prev) => ({ ...prev, ...partial }));
  }

  return (
    <main className="min-h-screen flex items-start justify-center px-4 py-16">
      <div className="w-full max-w-[940px] bg-white rounded-3xl shadow-xl overflow-hidden">
        {/* Logo */}
        <div className="flex justify-center pt-10 pb-6 border-b border-gray-100">
          <Link href="/" className="text-2xl font-bold tracking-tight text-gray-800 hover:opacity-80">
            🎁 Gift Calendar
          </Link>
        </div>

        {/* Step indicator */}
        <div className="flex items-center gap-2 px-10 pt-8 pb-2">
          {STEPS.map((label, i) => (
            <div key={label} className="flex items-center gap-2">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                  i < step
                    ? "bg-green-500 text-white"
                    : i === step
                    ? "bg-[#e34041] text-white"
                    : "bg-gray-100 text-gray-400"
                }`}
              >
                {i < step ? "✓" : i + 1}
              </div>
              <span
                className={`text-sm font-medium hidden sm:inline ${
                  i === step ? "text-gray-800" : "text-gray-400"
                }`}
              >
                {label}
              </span>
              {i < STEPS.length - 1 && (
                <div
                  className={`flex-1 h-px w-8 ${i < step ? "bg-green-400" : "bg-gray-200"}`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Content + live preview */}
        <div className="flex gap-8 px-10 pt-6 pb-10">
          {/* Main form area */}
          <div className="flex-1 min-w-0">
            {step === 0 && (
              <Step1Setup data={data} onChange={patch} onNext={() => setStep(1)} />
            )}
            {step === 1 && (
              <Step2Gifts
                data={data}
                onChange={patch}
                onNext={() => setStep(2)}
                onBack={() => setStep(0)}
              />
            )}
            {step === 2 && (
              <Step3Customize
                data={data}
                onChange={patch}
                onNext={() => setStep(3)}
                onBack={() => setStep(1)}
              />
            )}
            {step === 3 && (
              <Step4Preview data={data} onBack={() => setStep(2)} />
            )}
          </div>

          {/* Live preview (hidden on step 3 — has its own full preview) */}
          {step !== 3 && (
            <div className="w-64 flex-shrink-0 hidden lg:block">
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">
                Preview
              </p>
              <CalendarPreview
                data={data}
                onStickerMove={(stickers) => patch({ stickers })}
              />
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
