import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isUnlocked } from "@/lib/utils";

export async function POST(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const gift = await prisma.gift.findUnique({ where: { id } });

    if (!gift) {
      return NextResponse.json({ error: "Gift not found" }, { status: 404 });
    }
    if (!isUnlocked(gift.unlockDate)) {
      return NextResponse.json({ error: "Gift is still locked" }, { status: 403 });
    }

    const updated = await prisma.gift.update({
      where: { id },
      data: { isOpened: true, openedAt: new Date() },
    });

    return NextResponse.json({ ok: true, openedAt: updated.openedAt });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
