import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { calculateUnlockDate, generateSlug } from "@/lib/utils";
import type { CalendarFormData } from "@/lib/types";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as CalendarFormData;

    const {
      giverName,
      giverEmail,
      receiverName,
      receiverEmail,
      finalDate,
      totalGifts,
      gifts,
      title,
      bgColor,
      fontStyle,
      fontColor,
      stickers,
    } = body;

    if (
      !giverName ||
      !giverEmail ||
      !receiverName ||
      !receiverEmail ||
      !finalDate ||
      totalGifts < 1 ||
      totalGifts > 31
    ) {
      return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    }

    const slug = generateSlug();
    const final = new Date(finalDate);

    const calendar = await prisma.calendar.create({
      data: {
        slug,
        giverName,
        giverEmail,
        receiverName,
        receiverEmail,
        finalDate: final,
        totalGifts,
        title: title || `To: ${receiverName}`,
        bgColor,
        fontStyle,
        fontColor,
        stickers: stickers ?? [],
        status: "sent",
        gifts: {
          create: gifts.slice(0, totalGifts).map((g, i) => ({
            position: i + 1,
            unlockDate: calculateUnlockDate(final, totalGifts, i + 1),
            icon: g.icon || "🎁",
            message: g.message,
            link: g.link || null,
            couponUrl: g.couponUrl || null,
          })),
        },
      },
      include: { gifts: { orderBy: { position: "asc" } } },
    });

    return NextResponse.json({ slug: calendar.slug, id: calendar.id }, { status: 201 });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
