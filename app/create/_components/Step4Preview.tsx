"use client";

import { useState } from "react";
import CalendarPreview from "./CalendarPreview";
import type { CalendarFormData } from "@/lib/types";

type Props = {
  data: CalendarFormData;
  onBack: () => void;
};

type Result = { slug: string; url: string };

export default function Step4Preview({ data, onBack }: Props) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [emailSent, setEmailSent] = useState(false);

  async function handleSend() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/calendars", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json();
        throw new Error(body.error ?? "Something went wrong");
      }
      const json = await res.json();
      const slug: string = json.slug;
      setResult({ slug, url: `${window.location.origin}/calendar/${slug}` });
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  async function handleEmailSend() {
    if (!result) return;
    setEmailSent(true);
    // POST /api/calendars/:slug/send — sends invite email (Phase 2 Resend integration)
  }

  if (result) {
    return (
      <div className="flex flex-col items-center gap-6 py-8 text-center">
        <span className="text-6xl">🎉</span>
        <h2 className="text-2xl font-bold text-gray-900">Your calendar is ready!</h2>
        <p className="text-gray-500">Share this link with {data.receiverName}:</p>

        <div className="flex items-center gap-2 w-full max-w-md">
          <input
            readOnly
            value={result.url}
            className="flex-1 rounded-xl border border-gray-200 px-4 py-2.5 text-sm bg-gray-50"
          />
          <button
            type="button"
            onClick={() => navigator.clipboard.writeText(result.url)}
            className="px-4 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-sm font-medium transition-colors"
          >
            Copy
          </button>
        </div>

        {!emailSent ? (
          <button
            type="button"
            onClick={handleEmailSend}
            className="inline-flex items-center gap-2 bg-[#e34041] text-white font-semibold px-6 py-3 rounded-xl hover:bg-[#c73233] transition-colors"
          >
            💌 Send link to {data.receiverName}&apos;s email
          </button>
        ) : (
          <p className="text-green-600 font-semibold">
            ✓ Email sent to {data.receiverEmail}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h3 className="font-semibold text-gray-800 mb-3">
          Preview — {data.receiverName}&apos;s calendar
        </h3>
        <CalendarPreview data={data} />
      </div>

      {error && (
        <p className="text-sm text-red-600 bg-red-50 rounded-xl px-4 py-2">{error}</p>
      )}

      <div className="flex justify-between">
        <button
          type="button"
          onClick={onBack}
          className="text-sm text-gray-500 hover:text-gray-700 px-4 py-2"
        >
          ← Back
        </button>
        <button
          type="button"
          onClick={handleSend}
          disabled={loading}
          className="inline-flex items-center gap-2 bg-[#e34041] text-white font-semibold px-6 py-3 rounded-xl disabled:opacity-50 hover:bg-[#c73233] transition-colors"
        >
          {loading ? "Creating…" : "🎁 Create & Get Link"}
        </button>
      </div>
    </div>
  );
}
