import Link from "next/link";

const PREVIEW_CARDS = [
  { icon: "🎬", date: "Apr 20", state: "opened" },
  { icon: "🌸", date: "Apr 21", state: "opened" },
  { icon: "🎟️", date: "Apr 22", state: "unlockable" },
  { icon: "🎁", date: "Apr 23", state: "locked" },
] as const;

export default function LandingPage() {
  return (
    <main className="min-h-screen flex items-start justify-center px-4 py-16">
      <div className="w-full max-w-[940px] bg-white rounded-3xl shadow-xl overflow-hidden">
        {/* Logo */}
        <div className="flex justify-center pt-10 pb-6 border-b border-gray-100">
          <span className="text-2xl font-bold tracking-tight text-gray-800">
            🎁 Gift Calendar
          </span>
        </div>

        {/* Hero */}
        <div className="flex flex-col items-center text-center px-10 py-16 gap-6">
          <h1 className="text-5xl font-bold text-gray-900 leading-tight max-w-xl">
            Give gifts one day at a time
          </h1>
          <p className="text-xl text-gray-500 max-w-md">
            Like an Advent calendar, but for the people you love most.
          </p>

          <Link
            href="/create"
            className="mt-4 inline-flex items-center gap-2 bg-[#e34041] text-white text-lg font-semibold px-8 py-4 rounded-2xl shadow-md hover:bg-[#c73233] transition-colors"
          >
            Create a Calendar
          </Link>

          {/* Preview grid */}
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            {PREVIEW_CARDS.map((card) => (
              <div
                key={card.date}
                className={`
                  relative flex flex-col items-center justify-center gap-2
                  w-36 h-40 rounded-2xl border-2 shadow-sm
                  ${
                    card.state === "opened"
                      ? "border-gray-200 bg-gray-50 opacity-70"
                      : card.state === "unlockable"
                      ? "border-[#e34041] bg-white pulse-ring"
                      : "border-gray-200 bg-gray-50 opacity-50"
                  }
                `}
              >
                <span className="text-4xl">{card.icon}</span>
                <span className="text-sm font-medium text-gray-500">{card.date}</span>
                {card.state === "opened" && (
                  <span className="absolute top-2 right-2 text-green-500 text-sm font-bold">✓</span>
                )}
                {card.state === "locked" && (
                  <span className="text-gray-400">🔒</span>
                )}
                {card.state === "unlockable" && (
                  <span className="text-xs font-semibold text-[#e34041] animate-pulse">
                    Open me!
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Feature strip */}
        <div className="grid grid-cols-3 divide-x divide-gray-100 border-t border-gray-100">
          {[
            { icon: "🗓️", title: "Any occasion", desc: "Birthday, anniversary, or just because." },
            { icon: "🎨", title: "Fully customized", desc: "Colors, fonts, stickers — made with love." },
            { icon: "💌", title: "Shared by link", desc: "No account needed. Just a magical URL." },
          ].map((f) => (
            <div
              key={f.title}
              className="flex flex-col items-center text-center px-8 py-10 gap-2"
            >
              <span className="text-3xl">{f.icon}</span>
              <h3 className="font-semibold text-gray-800">{f.title}</h3>
              <p className="text-sm text-gray-500">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
