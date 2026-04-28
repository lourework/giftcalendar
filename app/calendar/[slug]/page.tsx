import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { COLOR_HEX, FONT_FAMILY } from "@/lib/utils";
import CalendarGrid from "./_components/CalendarGrid";

type Props = { params: Promise<{ slug: string }> };

export default async function CalendarPage({ params }: Props) {
  const { slug } = await params;

  const calendar = await prisma.calendar.findUnique({
    where: { slug },
    include: { gifts: { orderBy: { position: "asc" } } },
  });

  if (!calendar) notFound();

  const bgHex = COLOR_HEX[calendar.bgColor as keyof typeof COLOR_HEX] ?? "#ece6d8";
  const fontHex = COLOR_HEX[calendar.fontColor as keyof typeof COLOR_HEX] ?? "#e34041";
  const fontFamily = FONT_FAMILY[calendar.fontStyle] ?? '"Gochi Hand", cursive';

  const stickers = (calendar.stickers as { id: string; emoji: string; x: number; y: number }[]) ?? [];

  const gifts = calendar.gifts.map((g: (typeof calendar.gifts)[number]) => ({
    id: g.id,
    icon: g.icon,
    message: g.message,
    link: g.link,
    couponUrl: g.couponUrl,
    unlockDate: g.unlockDate.toISOString(),
    isOpened: g.isOpened,
  }));

  return (
    <main className="min-h-screen flex items-start justify-center px-4 py-16">
      <div className="w-full max-w-[940px] bg-white rounded-3xl shadow-xl overflow-hidden">
        {/* Logo */}
        <div className="flex justify-center pt-10 pb-6 border-b border-gray-100">
          <span className="text-2xl font-bold tracking-tight text-gray-800">
            🎁 Gift Calendar
          </span>
        </div>

        {/* Personalized calendar card */}
        <div
          className="relative mx-8 my-8 rounded-2xl overflow-hidden p-6"
          style={{ backgroundColor: bgHex, minHeight: 320 }}
        >
          {/* Stickers */}
          {stickers.map((s) => (
            <span
              key={s.id}
              className="absolute text-4xl pointer-events-none select-none z-10"
              style={{ left: `${s.x}%`, top: `${s.y}%` }}
            >
              {s.emoji}
            </span>
          ))}

          {/* Header */}
          <div className="text-center mb-6 relative z-20">
            <h1
              className="text-3xl"
              style={{ fontFamily, color: fontHex }}
            >
              {calendar.title || `To: ${calendar.receiverName}`}
            </h1>
            {calendar.message && (
              <p className="mt-2 text-sm" style={{ color: fontHex, opacity: 0.85 }}>
                {calendar.message}
              </p>
            )}
          </div>

          {/* Gift grid */}
          <div className="relative z-20">
            <CalendarGrid gifts={gifts} totalGifts={calendar.totalGifts} />
          </div>
        </div>
      </div>
    </main>
  );
}
