import {
  IndianRupee,
  MessageCircleMore,
  Handshake,
  PenLine,
  BarChart3,
  ArrowRight,
  PlayCircle,
} from "lucide-react";

// The five things WeavePilot does for an artisan business.
// Kept as plain data so the JSX below stays easy to read.
const FEATURES = [
  {
    icon: IndianRupee,
    title: "Smart Pricing",
    description:
      "Get fair, data-backed price suggestions for your products so you never undersell your craft or lose a buyer to a high quote.",
  },
  {
    icon: MessageCircleMore,
    title: "AI Sales Assistant",
    description:
      "A always-on assistant that talks to buyers, answers questions, and follows up — so no enquiry goes cold while you're at the loom.",
  },
  {
    icon: Handshake,
    title: "Buyer Matching",
    description:
      "WeavePilot matches your products with buyers actively looking for what you make, from boutiques to export houses.",
  },
  {
    icon: PenLine,
    title: "AI Product Descriptions",
    description:
      "Turn a photo and a few words into a polished, sellable product listing in seconds — in the language your buyers read in.",
  },
  {
    icon: BarChart3,
    title: "Business Intelligence",
    description:
      "See what's selling, what's not, and what to make next — simple insights that help you plan without spreadsheets.",
  },
];

// Craft categories shown as small chips under the hero, to ground the
// product in the real artisan economy it's built for.
const CRAFTS = [
  "Handloom Sarees",
  "Block Printing",
  "Pottery",
  "Jewellery",
  "Bamboo Craft",
  "Embroidery",
];

export default function Home() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      {/* ---------- Nav ---------- */}
      <header className="sticky top-0 z-20 border-b border-stone-200/80 bg-stone-50/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2.5">
            <WeaveMark className="h-8 w-8 text-indigo-900" />
            <span className="text-lg font-semibold tracking-tight text-indigo-950">
              WeavePilot <span className="text-amber-600">AI</span>
            </span>
          </div>
          <nav className="hidden items-center gap-8 text-sm font-medium text-stone-600 sm:flex">
            <a href="#features" className="transition-colors hover:text-indigo-950">
              Features
            </a>
            <a href="#how-it-works" className="transition-colors hover:text-indigo-950">
              How it works
            </a>
          </nav>
          <a
            href="/dashboard"
            className="hidden items-center gap-1.5 rounded-full bg-indigo-950 px-4 py-2 text-sm font-semibold text-stone-50 transition-colors hover:bg-indigo-900 sm:inline-flex"
          >
            Open Dashboard
          </a>
        </div>
      </header>

      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden">
        {/* subtle woven-thread background texture — the one signature visual */}
        <WeaveBackground className="pointer-events-none absolute inset-0 -z-10 text-indigo-950/[0.05]" />

        <div className="mx-auto max-w-6xl px-6 pb-20 pt-16 sm:pb-28 sm:pt-24">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full border border-amber-600/30 bg-amber-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wide text-amber-700">
              The AI Business Operating System for India&apos;s Artisan Economy
            </span>

            <h1 className="mt-6 font-serif text-4xl font-semibold leading-tight tracking-tight text-indigo-950 sm:text-5xl md:text-6xl">
              Sell Smarter. Earn Better.
              <br />
              Reach More Buyers.
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg">
              WeavePilot AI helps artisans and handloom businesses price their
              work fairly, write listings that sell, find the right buyers,
              and make confident business decisions — all in one place.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="/dashboard"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-indigo-950 px-6 py-3.5 text-sm font-semibold text-stone-50 transition-colors hover:bg-indigo-900 sm:w-auto"
              >
                Open Dashboard
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#how-it-works"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-stone-300 bg-white px-6 py-3.5 text-sm font-semibold text-stone-800 transition-colors hover:border-stone-400 hover:bg-stone-100 sm:w-auto"
              >
                <PlayCircle className="h-4 w-4" />
                See AI in Action
              </a>
            </div>

            {/* craft chips — grounds the pitch in real, specific trades */}
            <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
              {CRAFTS.map((craft) => (
                <span
                  key={craft}
                  className="rounded-full border border-stone-200 bg-white px-3.5 py-1.5 text-xs font-medium text-stone-600"
                >
                  {craft}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Features ---------- */}
      <section id="features" className="border-t border-stone-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-indigo-950 sm:text-4xl">
              Everything your business needs, handled
            </h2>
            <p className="mt-4 text-base leading-relaxed text-stone-600">
              WeavePilot AI brings the tools of a full business team into one
              simple assistant — built for how artisans actually work.
            </p>
          </div>

          <div id="how-it-works" className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-2xl border border-stone-200 bg-stone-50 p-6 transition-colors hover:border-amber-600/40 hover:bg-amber-50/40"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-950 text-amber-400">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-indigo-950">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Footer ---------- */}
      <footer className="border-t border-stone-200 bg-stone-50">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
          <div className="flex items-center gap-2">
            <WeaveMark className="h-5 w-5 text-indigo-900" />
            <span className="text-sm font-semibold text-indigo-950">
              WeavePilot AI
            </span>
          </div>
          <p className="text-xs text-stone-500">
            Built for India&apos;s artisan economy.
          </p>
        </div>
      </footer>
    </div>
  );
}

// Small woven-diamond logomark, drawn as inline SVG so no image asset
// or extra dependency is needed.
function WeaveMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 3 L27 16 L16 29 L5 16 Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M16 3 V29 M5 16 H27" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

// Faint repeating crosshatch pattern used once, behind the hero, as a
// nod to woven handloom thread. Kept very low-opacity so it reads as
// texture, not decoration.
function WeaveBackground({ className }: { className?: string }) {
  return (
    <svg className={className} aria-hidden="true">
      <defs>
        <pattern
          id="weave"
          width="28"
          height="28"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line x1="0" y1="0" x2="0" y2="28" stroke="currentColor" strokeWidth="1" />
          <line x1="14" y1="0" x2="14" y2="28" stroke="currentColor" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#weave)" />
    </svg>
  );
}