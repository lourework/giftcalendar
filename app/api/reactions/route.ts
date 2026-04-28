import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const { giftId, receiverMessage } = (await req.json()) as {
      giftId: string;
      receiverMessage: string;
    };

    if (!giftId || !receiverMessage?.trim()) {
      return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    }

    const gift = await prisma.gift.findUnique({
      where: { id: giftId },
      include: { calendar: true },
    });
    if (!gift) {
      return NextResponse.json({ error: "Gift not found" }, { status: 404 });
    }

    const reaction = await prisma.reaction.create({
      data: { giftId, receiverMessage },
    });

    // TODO: send email to gift.calendar.giverEmail via Resend (Phase 2)

    return NextResponse.json({ ok: true, id: reaction.id }, { status: 201 });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
