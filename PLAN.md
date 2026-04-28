# Gift Calendar — Project Plan

A personalized gift calendar app inspired by the Advent calendar format,
where givers prepare a series of gifts that receivers unlock one per day.

---

## Color Palette

| Name             | Hex       |
|------------------|-----------|
| strawberry-red   | #E34041   |
| light-gold       | #F2E588   |
| rose-kiss        | #EB7DA8   |
| soft-linen       | #ECE6D8   |
| celadon          | #BEE2B4   |
| amethyst-smoke   | #A88CC9   |
| amber-glow       | #FFAA3D   |
| frosted-blue     | #90E0F7   |

---

## Typography

### Site-wide base font
**Exo 2** — used for all UI chrome, forms, buttons, and body text.

```css
font-family: "Exo 2", sans-serif;
font-optical-sizing: auto;
```

### Giver-selectable theme fonts (calendar customization)

| Class key           | Font Family          | Stack       |
|---------------------|----------------------|-------------|
| `architects-daughter` | Architects Daughter | cursive     |
| `gochi-hand`          | Gochi Hand           | cursive     |
| `ms-madi`             | Ms Madi              | cursive     |
| `agbalumo`            | Agbalumo             | system-ui   |
| `chewy`               | Chewy                | system-ui   |
| `special-elite`       | Special Elite        | system-ui   |

All six are loaded via a single `<link>` tag from Google Fonts. Only the
font selected by the giver is applied to the calendar title, gift messages,
and decorative headings on the receiver's page.

---

## Tech Stack

| Layer       | Choice                          | Reason                                      |
|-------------|----------------------------------|----------------------------------------------|
| Frontend    | Next.js 14 (App Router)         | SSR for receiver pages, RSC for perf         |
| Styling     | Tailwind CSS + CSS animations    | Utility-first, easy palette config           |
| Base font   | Exo 2 (Google Fonts)             | Clean sans-serif for all UI chrome           |
| Theme fonts | 6 Google Fonts (see Typography)  | Giver-selectable decorative fonts            |
| Animations  | Framer Motion                   | Gift-opening reveal, confetti, transitions   |
| Backend     | Next.js API Routes               | Collocated, no separate server needed        |
| Database    | PostgreSQL (via Prisma ORM)      | Relational: calendars → gifts → reactions    |
| Auth        | None (out of scope)              | No login — givers create anonymously, link is the key     |
| Email       | Resend + React Email             | Transactional emails with React templates    |
| File upload | Cloudinary                       | Coupon/image attachments for gifts           |
| Hosting     | Vercel                           | Zero-config Next.js deploys                  |

---

## Data Model

```
User
  id, name, email, createdAt

Calendar
  id, slug (unique URL token)
  giverId → User
  receiverName, receiverEmail
  finalDate          // last gift unlock date
  totalGifts         // number of gifts (1–31)
  title, message     // main page copy
  bgColor            // background color token
  fontStyle          // font family key
  fontColor          // font color token (same palette as bgColor)
  stickers[]         // JSON array: [{ id, x, y }] — free-positioned
  status             // draft | sent | completed
  createdAt

Gift
  id, calendarId → Calendar
  position           // 1-based order
  unlockDate         // computed from finalDate & position
  icon               // predefined icon key (e.g. "movie_ticket")
  message            // rich text from giver
  link               // optional URL
  couponUrl          // optional Cloudinary URL
  isOpened           // boolean
  openedAt

Reaction
  id, giftId → Gift
  receiverMessage    // text sent back via email
  sentAt
```

---

## User Flows

### Giver Flow

```
1. Landing page  →  "Create a Calendar" CTA
2. Step 1 — Setup
     - Receiver's name & email
     - Final date (last gift date, e.g. birthday)
     - Number of gifts (1–31)
     → unlock dates are auto-calculated backwards from finalDate
4. Step 2 — Build gifts  (one card per gift)
     - Pick icon from predefined set
     - Write message (rich text, emoji-friendly)
     - Optional: add link or upload coupon image
5. Step 3 — Customize page
     - Choose background color (8-color palette)
     - Choose font style (6 options: Architects Daughter, Gochi Hand, Ms Madi, Agbalumo, Chewy, Special Elite)
     - Choose font color (same 8-color palette)
     - Write header message ("To: [name]")
     - Add stickers from preset library → drag them freely anywhere on the page
       (position stored as % x/y relative to the card container)
     - Reorder gift cards via drag-and-drop
6. Step 4 — Preview & Send
     - Preview the receiver's view
     - Confirm and generate shareable link
     - Optional: send link directly to receiver's email
```

### Receiver Flow

```
1. Opens link  →  personalized calendar page
2. Sees all gift cards (locked state, icon visible)
3. Cards with past/today's date show a gentle pulse → tap to open
4. Gift opening:
     - Full-screen envelope/box unwrap animation (Framer Motion)
     - Reveals icon, message, link/coupon
     - "Send a thank you" button → opens email compose modal
       (sends via Resend to giver's address)
5. Opened cards change visual state (ribbon removed, slight fade)
6. When last gift is opened:
     - Confetti animation fills screen
     - Message: "You opened all the gifts. See you next time. 🎁"
```

---

## Pages & Routes

```
/                          Landing page (product overview + CTA)
/create                    Giver multi-step form (protected)
/calendar/[slug]           Receiver's calendar view (public)
/calendar/[slug]/gift/[id] Individual gift reveal (public)
/api/calendars             CRUD for calendars
/api/calendars/[id]/gifts  CRUD for gifts
/api/gifts/[id]/open       Mark gift as opened, trigger reaction email
/api/reactions             Post receiver reaction
```

---

## UI Components

### Shared
- `<ColorPalette />` — swatch picker for both background and font color (8 tokens)
- `<FontPicker />` — 6 Google Fonts options with live preview sample
- `<FontColorPicker />` — same 8-token palette, applied to decorative text
- `<StickerTray />` — horizontal scrollable tray of preset SVG stickers to pick from
- `<FreeDragSticker />` — individual sticker on the canvas; draggable via Framer Motion drag, position stored as % x/y
- `<IconGrid />` — predefined gift icon set (movie ticket, gift card, flower, etc.)
- `<RichTextEditor />` — lightweight (Tiptap or Lexical)

### Giver
- `<SetupForm />` — step 1 inputs
- `<GiftCard editor />` — individual gift editor card
- `<DraggableGiftList />` — reorder via react-beautiful-dnd
- `<StickerCanvas />` — full-card overlay layer; renders all placed `<FreeDragSticker />` instances, handles add/remove
- `<CalendarPreview />` — live preview panel (reads sticker positions in real time)
- `<ShareModal />` — generated link + email send option

### Receiver
- `<CalendarGrid />` — responsive grid of gift cards
- `<LockedCard />` — shows icon, lock badge, countdown or date
- `<UnlockableCard />` — pulsing CTA for today's gift
- `<OpenedCard />` — desaturated / ribbon-removed state
- `<GiftOpenAnimation />` — full-screen Framer Motion sequence
- `<ReactionModal />` — textarea + send button
- `<AllOpenedCelebration />` — confetti + "You opened all the gifts" message

---

## Animation Spec

### Gift Opening (Framer Motion)

```
1. Card scales up to fill screen (spring, 0.4s)
2. Box lid lifts open (rotateX 0 → -110deg, 0.5s ease-out)
3. Gift icon pops out with a bounce (scale 0 → 1.2 → 1, 0.4s)
4. Message fades in below (opacity 0 → 1, 0.3s delay)
5. Confetti burst on last gift (canvas-confetti, 2s)
```

### Sticker drag (Framer Motion)
- Stickers are absolutely positioned over the card using `position: absolute`, `left: {x}%`, `top: {y}%`
- Each sticker uses Framer Motion `drag` with `dragConstraints` bound to the card container ref
- On drag end, `x`/`y` pixel offsets are converted to % of container width/height and saved to state
- On the receiver's page, stickers render at the same saved % positions (read-only, no drag)

### Locked → Opened state transition
- Desaturate card color (filter: grayscale 0 → 60%)
- Checkmark badge fades in (scale 0 → 1)
- Ribbon SVG dissolves out

---

## Email Templates (React Email)

| Template                | Trigger                                  |
|-------------------------|------------------------------------------|
| `InviteReceiver`        | Giver sends calendar link                |
| `GiftUnlockedReminder`  | Daily cron at 08:00 on unlock day        |
| `ReceiverReaction`      | Receiver submits thank-you note          |
| `AllGiftsOpened`        | Final gift is opened                     |
| ~~`GiverEmailToken`~~   | ~~Auth~~ — removed from scope            |

---

## Milestone Roadmap

### Phase 1 — MVP (4–6 weeks)
- [ ] Project setup: Next.js, Tailwind, Prisma, Postgres
- [ ] No auth — giver identified by the calendar slug they create
- [ ] Giver multi-step form (setup + gift builder)
- [ ] Unlock date calculation logic
- [ ] Receiver calendar page (locked/unlocked states)
- [ ] Gift opening animation (basic)
- [ ] Reaction email
- [ ] Shareable slug generation
- [ ] Deploy to Vercel + Supabase (Postgres)

### Phase 2 — Polish (2–3 weeks)
- [ ] Page customization (colors, fonts, stickers)
- [ ] Drag-and-drop reorder
- [ ] Coupon/image upload (Cloudinary)
- [ ] Daily reminder email cron
- [ ] All-gifts-opened celebration screen
- [ ] Mobile responsive pass
### Phase 3 — Growth (future)
- [ ] Multiple givers collaborating on one calendar
- [ ] Calendar templates (birthday, anniversary, Valentine's)
- [ ] Public gallery of anonymized calendar designs
- [ ] Analytics for giver (opened rates, reactions)
- [ ] Paid tier: custom domain for the calendar link

---

## Layout

All pages share a single centered card container:

- **Max width:** 940px
- **Padding top:** 100px (from viewport top)
- **Horizontal padding:** 40px (inner)
- **Background:** the card sits on a neutral full-bleed page background
- **Shape:** rounded corners, soft drop shadow — feels like a physical gift card

```
  ┌─────────────────── 1920px viewport ─────────────────────┐
  │                                                         │
  │        ┌─────────────── 940px card ──────────────┐      │
  │        │                                         │      │
  │        │  (100px padding-top from viewport)      │      │
  │        │                                         │      │
  │        │   [ logo centered ]                     │      │
  │        │                                         │      │
  │        │   page content here                     │      │
  │        │                                         │      │
  │        └─────────────────────────────────────────┘      │
  │                                                         │
  └─────────────────────────────────────────────────────────┘
```

The logo on every page is centered inside the card at the top.

---

## Screens (ASCII)

All screens share the 940px centered card container on a full-bleed background.
Logo is centered at the top of every card.

---

### Landing Page

```
┌─────────────────────────── 1920px ────────────────────────────┐
│                                                               │
│              ┌────────────── 940px ───────────────┐           │
│              │                                    │           │
│              │           🎁 Gift Calendar         │           │
│              │                                    │           │
│              │      Give gifts one day at a time  │           │
│              │   Like an Advent calendar, but for │           │
│              │         the people you love most.  │           │
│              │                                    │           │
│              │        [ Create a Calendar ]       │           │
│              │                                    │           │
│              │   ┌────────┐ ┌────────┐ ┌────────┐ │           │
│              │   │  🎬   │ │  🌸   │ │  🎟️   │ │           │
│              │   └────────┘ └────────┘ └────────┘ │           │
│              │                                    │           │
│              └────────────────────────────────────┘           │
│                                                               │
└───────────────────────────────────────────────────────────────┘
```

---

### Giver — Step 2: Build Gifts

```
┌─────────────────────────── 1920px ────────────────────────────┐
│                                                               │
│              ┌────────────── 940px ───────────────┐           │
│              │         🎁 Gift Calendar           │           │
│              │                                    │           │
│              │  ← Back   Build gifts  ●●●○        │           │
│              ├──────────────────┬─────────────────┤           │
│              │  Gift 1  ✓       │  PREVIEW        │           │
│              │  Gift 2  ✓       │  ┌────────────┐ │           │
│              │▶ Gift 3  ━━━━━━  │  │🎁 To: Sofia│ │           │
│              │  Gift 4  ○       │  ├─┬─┬─┬─┬─┬─┤ │           │
│              │  Gift 5  ○       │  │✓│✓│●│🔒│🔒│ │           │
│              │                  │  ├─┴─┴─┴─┴─┴─┤ │           │
│              │ ┌──────────────┐ │  │🔒 🔒 🔒 🔒│ │           │
│              │ │ 🎬 🌸 🎟️ 💌 │ │  └────────────┘ │           │
│              │ └──────────────┘ │                 │           │
│              │ ┌──────────────┐ │                 │           │
│              │ │ Message...   │ │                 │           │
│              │ └──────────────┘ │                 │           │
│              │ [+link] [+coupon]│                 │           │
│              │        [ Next →] │                 │           │
│              └──────────────────┴─────────────────┘           │
│                                                               │
└───────────────────────────────────────────────────────────────┘
```

---

### Giver — Step 3: Customize Page

```
┌─────────────────────────── 1920px ────────────────────────────┐
│                                                               │
│              ┌────────────── 940px ───────────────┐           │
│              │         🎁 Gift Calendar           │           │
│              │                                    │           │
│              │  ← Back   Customize   ●●●●         │           │
│              ├──────────────────┬─────────────────┤           │
│              │                  │  PREVIEW        │           │
│              │  Background      │  ╔═════════════╗│           │
│              │  ● ○ ○ ○ ○ ○ ○ ○ │  ║  🎀         ║│← sticker  │
│              │                  │  ║  Happy      ║│  freely   │
│              │  Font family     │  ║  Birthday,  ║│  placed   │
│              │  [Gochi Hand  ▾] │  ║  Sofia!  🌷 ║│           │
│              │                  │  ╠══╦══╦══╦══╦═╣│           │
│              │  Font color      │  ║🔒║🔒║🔒║🔒║🔒║│           │
│              │  ○ ● ○ ○ ○ ○ ○ ○ │  ╠══╩══╩══╩══╩═╣│           │
│              │                  │  ║ 🔒  🔒  🔒  ║│           │
│              │  Header message  │  ╚═════════════╝│           │
│              │  ┌─────────────┐ │                 │           │
│              │  │Happy Bday…  │ │                 │           │
│              │  └─────────────┘ │                 │           │
│              │                  │                 │           │
│              │  Stickers        │                 │           │
│              │  [🎀][🌷][⭐][🦋][🌙][🎊]          │           │
│              │   ↑ pick → drops on preview,       │           │
│              │     drag freely anywhere on card   │           │
│              │                                    │           │
│              │             [ Next → ]             │           │
│              └──────────────────┴─────────────────┘           │
│                                                               │
└───────────────────────────────────────────────────────────────┘
```

---

### Receiver — Calendar Page

```
┌─────────────────────────── 1920px ────────────────────────────┐
│                                                               │
│              ┌────────────── 940px ───────────────┐           │
│              │         🎁 Gift Calendar           │           │
│              │                                    │           │
│              │  🎀           🌷  ← stickers at    │           │
│              │     ✨ Happy Birthday, Sofia! ✨   │  saved    │
│              │                              ⭐    │  positions│
│              │  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐         │
│              │  │  🎬  │ │  🌸  │ │  ✉️  │ │  🔒  │         │
│              │  │Apr 20│ │Apr 21│ │Apr 22│ │Apr 23│         │
│              │  │  ✓   │ │  ✓   │ │●open●│ │      │         │
│              │  └──────┘ └──────┘ └──────┘ └──────┘         │
│              │                                    │           │
│              │  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐         │
│              │  │  🔒  │ │  🔒  │ │  🔒  │ │  🎁  │         │
│              │  │Apr 24│ │Apr 25│ │Apr 26│ │Apr 27│         │
│              │  └──────┘ └──────┘ └──────┘ └──────┘         │
│              │                                    │           │
│              └────────────────────────────────────┘           │
│                                                               │
└───────────────────────────────────────────────────────────────┘
```

---

### Receiver — Gift Opening Animation

```
┌─────────────────────────── 1920px ────────────────────────────┐
│                                                               │
│              ┌────────────── 940px ───────────────┐           │
│              │         🎁 Gift Calendar           │           │
│              │                                    │           │
│              │       ┌──────────────────┐         │           │
│              │       │▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│  ↑ lid  │           │
│              │       ╔══════════════════╗         │           │
│              │       ║       🎬         ║         │           │
│              │       ║                  ║         │           │
│              │       ║ "Enjoy a movie   ║         │           │
│              │       ║  night on me!"   ║         │           │
│              │       ║                  ║         │           │
│              │       ║  🔗 redeem link  ║         │           │
│              │       ╚══════════════════╝         │           │
│              │                                    │           │
│              │        [ 💌 Send a thank you ]     │           │
│              │                                    │           │
│              └────────────────────────────────────┘           │
│                                                               │
└───────────────────────────────────────────────────────────────┘
```

---

### Receiver — All Gifts Opened

```
┌─────────────────────────── 1920px ────────────────────────────┐
│                                                               │
│              ┌────────────── 940px ───────────────┐           │
│              │                                    │           │
│              │  🎊 ✨ 🎉 ✦ 🎊 ✨ 🎉 ✦ 🎊 ✨ 🎉  │           │
│              │                                    │           │
│              │      You opened all the gifts.     │           │
│              │                                    │           │
│              │         See you next time. 🎁      │           │
│              │                                    │           │
│              │  🎊 ✨ 🎉 ✦ 🎊 ✨ 🎉 ✦ 🎊 ✨ 🎉  │           │
│              │                                    │           │
│              └────────────────────────────────────┘           │
│                                                               │
└───────────────────────────────────────────────────────────────┘
```

---

## Decisions

| Topic              | Decision                                                          |
|--------------------|-------------------------------------------------------------------|
| Giver auth         | No login — out of scope entirely                                  |
| Unlock time zone   | Display in receiver's local browser time                          |
| Gift limit         | 1–31 gifts max                                                    |
| Coupon format      | Image upload only (no PDF)                                        |
| "Send a gift back" | Removed from scope                                                |
| Layout             | Centered 940px card, 100px padding-top, logo centered             |
