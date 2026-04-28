-- CreateEnum
CREATE TYPE "CalendarStatus" AS ENUM ('draft', 'sent', 'completed');

-- CreateTable
CREATE TABLE "Calendar" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "giverName" TEXT NOT NULL,
    "giverEmail" TEXT NOT NULL,
    "receiverName" TEXT NOT NULL,
    "receiverEmail" TEXT NOT NULL,
    "finalDate" TIMESTAMP(3) NOT NULL,
    "totalGifts" INTEGER NOT NULL,
    "title" TEXT NOT NULL DEFAULT '',
    "message" TEXT NOT NULL DEFAULT '',
    "bgColor" TEXT NOT NULL DEFAULT 'soft-linen',
    "fontStyle" TEXT NOT NULL DEFAULT 'gochi-hand',
    "fontColor" TEXT NOT NULL DEFAULT 'strawberry-red',
    "stickers" JSONB NOT NULL DEFAULT '[]',
    "status" "CalendarStatus" NOT NULL DEFAULT 'draft',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Calendar_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Gift" (
    "id" TEXT NOT NULL,
    "calendarId" TEXT NOT NULL,
    "position" INTEGER NOT NULL,
    "unlockDate" TIMESTAMP(3) NOT NULL,
    "icon" TEXT NOT NULL DEFAULT '🎁',
    "message" TEXT NOT NULL DEFAULT '',
    "link" TEXT,
    "couponUrl" TEXT,
    "isOpened" BOOLEAN NOT NULL DEFAULT false,
    "openedAt" TIMESTAMP(3),

    CONSTRAINT "Gift_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Reaction" (
    "id" TEXT NOT NULL,
    "giftId" TEXT NOT NULL,
    "receiverMessage" TEXT NOT NULL,
    "sentAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Reaction_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Calendar_slug_key" ON "Calendar"("slug");

-- AddForeignKey
ALTER TABLE "Gift" ADD CONSTRAINT "Gift_calendarId_fkey" FOREIGN KEY ("calendarId") REFERENCES "Calendar"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Reaction" ADD CONSTRAINT "Reaction_giftId_fkey" FOREIGN KEY ("giftId") REFERENCES "Gift"("id") ON DELETE CASCADE ON UPDATE CASCADE;
