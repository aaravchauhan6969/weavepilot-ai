"use client";

import {
  ArrowRight,
  BarChart3,
  Bot,
  CheckCircle2,
  ChevronRight,
  IndianRupee,
  Image as ImageIcon,
  Languages,
  MessageCircleMore,
  Mic,
  Package,
  PlayCircle,
  ScanLine,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  WandSparkles,
  Zap,
} from "lucide-react";

const FEATURES = [
  {
    icon: IndianRupee,
    title: "Smart Pricing",
    description:
      "Get practical price suggestions based on production cost, positioning and product details.",
  },
  {
    icon: MessageCircleMore,
    title: "AI Sales Assistant",
    description:
      "Answer buyer questions, prepare quotations and keep enquiries moving while you focus on your craft.",
  },
  {
    icon: Users,
    title: "Buyer Matching",
    description:
      "Discover relevant boutiques, retailers and export opportunities that fit what you make.",
  },
  {
    icon: WandSparkles,
    title: "AI Product Content",
    description:
      "Turn product details into polished, marketplace-ready descriptions in seconds.",
  },
  {
    icon: TrendingUp,
    title: "Demand Intelligence",
    description:
      "Understand what may sell next and plan production before inventory becomes a problem.",
  },
  {
    icon: BarChart3,
    title: "Business Health",
    description:
      "See revenue, expenses, profitability and practical actions without complicated spreadsheets.",
  },
];

const AGENTS = [
  {
    icon: IndianRupee,
    name: "Smart Pricing",
    text: "Know what your craft is worth.",
  },
  {
    icon: Users,
    name: "Buyer Discovery",
    text: "Find buyers that fit your products.",
  },
  {
    icon: MessageCircleMore,
    name: "Sales Copilot",
    text: "Turn enquiries into opportunities.",
  },
  {
    icon: TrendingUp,
    name: "Demand Prediction",
    text: "Produce smarter with demand signals.",
  },
  {
    icon: Package,
    name: "Inventory Intelligence",
    text: "Know what you have and what needs attention.",
  },
  {
    icon: BarChart3,
    name: "Business Coach",
    text: "Make better decisions with AI guidance.",
  },
];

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
    <div className="min-h-screen overflow-hidden bg-[#faf9f6] text-stone-900">
      {/* NAV */}
      <header className="sticky top-0 z-50 border-b border-stone-200/70 bg-[#faf9f6]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#" className="flex items-center gap-2.5">
            <WeaveMark className="h-8 w-8 text-[#5143a5]" />
            <span className="text-lg font-bold tracking-tight text-[#211d2b]">
              WeavePilot <span className="text-[#d28b28]">AI</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-stone-600 md:flex">
            <a href="#features" className="transition hover:text-[#5143a5]">
              Features
            </a>
            <a
              href="#how-it-works"
              className="transition hover:text-[#5143a5]"
            >
              How it works
            </a>
            <a href="#agents" className="transition hover:text-[#5143a5]">
              AI Agents
            </a>
          </nav>

          <a
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-full bg-[#211d2b] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#342e40]"
          >
            Open Dashboard
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="relative">
        <WeaveBackground className="pointer-events-none absolute inset-0 text-[#5143a5]/[0.045]" />

        <div className="mx-auto max-w-7xl px-5 pb-20 pt-14 sm:px-8 sm:pb-28 sm:pt-20 lg:pt-24">
          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            {/* LEFT */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#5143a5]/15 bg-[#5143a5]/[0.06] px-3.5 py-2 text-xs font-semibold text-[#5143a5]">
                <Sparkles className="h-3.5 w-3.5" />
                AI Business Copilot for Artisans
              </div>

              <h1 className="mt-7 max-w-3xl text-5xl font-bold leading-[1.03] tracking-[-0.045em] text-[#211d2b] sm:text-6xl lg:text-[72px]">
                Your craft.
                <br />
                <span className="text-[#5143a5]">Smarter business.</span>
              </h1>

              <p className="mt-7 max-w-xl text-base leading-7 text-stone-600 sm:text-lg">
                WeavePilot AI helps artisans price products, discover buyers,
                create listings, manage inventory and make better business
                decisions — from one simple AI workspace.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href="/dashboard"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#211d2b] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-stone-900/10 transition hover:-translate-y-0.5 hover:bg-[#342e40]"
                >
                  Start with WeavePilot
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </a>

                <a
                  href="#how-it-works"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-stone-300 bg-white px-7 py-3.5 text-sm font-semibold text-stone-700 transition hover:border-[#5143a5]/30 hover:bg-[#5143a5]/[0.04]"
                >
                  <PlayCircle className="h-4 w-4 text-[#5143a5]" />
                  See how it works
                </a>
              </div>

              <div className="mt-9 flex flex-wrap gap-2">
                {CRAFTS.map((craft) => (
                  <span
                    key={craft}
                    className="rounded-full border border-stone-200 bg-white/80 px-3 py-1.5 text-xs font-medium text-stone-500"
                  >
                    {craft}
                  </span>
                ))}
              </div>

              <div className="mt-10 flex items-center gap-5 text-xs text-stone-500">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#5143a5]" />
                  Voice-first
                </div>

                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#5143a5]" />
                  Photo-powered
                </div>

                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#5143a5]" />
                  Multilingual
                </div>
              </div>
            </div>

            {/* AI COMMAND CENTER */}
            <div className="relative">
              <div className="absolute -inset-10 rounded-full bg-[#5143a5]/10 blur-3xl" />

              <div className="relative overflow-hidden rounded-[30px] border border-stone-200 bg-white p-4 shadow-[0_30px_90px_rgba(33,29,43,0.12)] sm:p-5">
                <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-[#e7a84b]/10 blur-3xl" />

                {/* fake browser header */}
                <div className="flex items-center justify-between border-b border-stone-100 pb-4">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-stone-200" />
                      <span className="h-2.5 w-2.5 rounded-full bg-stone-200" />
                      <span className="h-2.5 w-2.5 rounded-full bg-stone-200" />
                    </div>
                    <span className="ml-2 text-[11px] font-medium text-stone-400">
                      WeavePilot AI
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-600">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    AI Online
                  </div>
                </div>

                {/* command center */}
                <div className="relative mt-4 rounded-2xl bg-[#211d2b] p-5 text-white sm:p-6">
                  <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-[#5143a5]/30 blur-2xl" />

                  <div className="relative">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">
                          AI Command Center
                        </p>
                        <h3 className="mt-1 text-lg font-semibold">
                          Good afternoon, Artisan
                        </h3>
                      </div>

                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                        <Bot className="h-5 w-5 text-[#e7a84b]" />
                      </div>
                    </div>

                    <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.07] p-4">
                      <div className="flex gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#5143a5]">
                          <Sparkles className="h-4 w-4" />
                        </div>

                        <div>
                          <p className="text-xs font-semibold text-white/50">
                            WeavePilot suggests
                          </p>
                          <p className="mt-1 text-sm leading-6 text-white/90">
                            Your Banarasi Silk Saree is showing strong demand.
                            Consider producing 6 more units this month.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-3 gap-2">
                      <MiniDashboardCard
                        label="Revenue"
                        value="₹85K"
                        icon={IndianRupee}
                      />
                      <MiniDashboardCard
                        label="Buyers"
                        value="24"
                        icon={Users}
                      />
                      <MiniDashboardCard
                        label="Health"
                        value="82"
                        icon={TrendingUp}
                      />
                    </div>
                  </div>
                </div>

                {/* voice / photo row */}
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-stone-200 bg-[#faf9f6] p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#5143a5]/10 text-[#5143a5]">
                        <Mic className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-stone-800">
                          Ask by voice
                        </p>
                        <p className="mt-0.5 text-[10px] text-stone-400">
                          Hindi • English • More
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-stone-200 bg-[#faf9f6] p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e7a84b]/15 text-[#b87519]">
                        <ImageIcon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-stone-800">
                          Upload a photo
                        </p>
                        <p className="mt-0.5 text-[10px] text-stone-400">
                          AI identifies your product
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST / VALUE STRIP */}
      <section className="border-y border-stone-200 bg-white">
        <div className="mx-auto grid max-w-7xl divide-y divide-stone-200 px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8">
          <ValueItem
            icon={Zap}
            title="One AI workspace"
            text="Sales, pricing, buyers, inventory and business insights."
          />
          <ValueItem
            icon={Mic}
            title="Built for real workflows"
            text="Talk to your copilot or simply upload a product photo."
          />
          <ValueItem
            icon={Target}
            title="Made for artisans"
            text="Simple guidance without complicated business software."
          />
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#5143a5]/[0.07] px-3 py-1.5 text-xs font-semibold text-[#5143a5]">
              <Sparkles className="h-3.5 w-3.5" />
              Everything in one place
            </div>

            <h2 className="mt-5 text-4xl font-bold tracking-[-0.035em] text-[#211d2b] sm:text-5xl">
              Your business team,
              <br />
              powered by AI.
            </h2>

            <p className="mt-5 max-w-xl text-base leading-7 text-stone-500">
              Instead of switching between spreadsheets, marketplaces and
              disconnected tools, let one intelligent workspace help run the
              business behind your craft.
            </p>
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title, description }, index) => (
              <div
                key={title}
                className="group relative overflow-hidden rounded-3xl border border-stone-200 bg-[#faf9f6] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#5143a5]/25 hover:shadow-xl hover:shadow-[#5143a5]/5"
              >
                <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-[#5143a5]/5 blur-2xl transition group-hover:bg-[#5143a5]/10" />

                <div className="relative">
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#211d2b] text-[#e7a84b]">
                      <Icon className="h-5 w-5" />
                    </div>

                    <span className="text-xs font-semibold text-stone-300">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-[#211d2b]">
                    {title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-stone-500">
                    {description}
                  </p>

                  <div className="mt-6 flex items-center gap-1 text-xs font-semibold text-[#5143a5]">
                    Explore capability
                    <ChevronRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="relative overflow-hidden bg-[#211d2b] text-white"
      >
        <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#5143a5]/30 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-[#e7a84b]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-xs font-semibold text-[#e7a84b]">
              <ScanLine className="h-3.5 w-3.5" />
              Simple by design
            </div>

            <h2 className="mt-5 text-4xl font-bold tracking-[-0.035em] sm:text-5xl">
              From product to
              <br />
              opportunity.
            </h2>

            <p className="mt-5 max-w-xl text-base leading-7 text-white/55">
              WeavePilot turns everyday business tasks into simple AI-assisted
              actions.
            </p>
          </div>

          <div className="mt-16 grid gap-5 md:grid-cols-3">
            <StepCard
              number="01"
              icon={ImageIcon}
              title="Show your product"
              text="Upload a photo or tell WeavePilot what you make using your voice."
            />

            <StepCard
              number="02"
              icon={Bot}
              title="Let AI understand it"
              text="WeavePilot can identify product details, suggest pricing, content and business actions."
            />

            <StepCard
              number="03"
              icon={ArrowRight}
              title="Take action"
              text="Create a listing, discover buyers, prepare a quotation or plan production."
            />
          </div>
        </div>
      </section>

      {/* AI AGENTS */}
      <section id="agents" className="bg-[#faf9f6]">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#e7a84b]/10 px-3 py-1.5 text-xs font-semibold text-[#a96c16]">
                <Bot className="h-3.5 w-3.5" />
                Multi-agent intelligence
              </div>

              <h2 className="mt-5 text-4xl font-bold tracking-[-0.035em] text-[#211d2b] sm:text-5xl">
                One copilot.
                <br />
                Multiple AI specialists.
              </h2>
            </div>

            <p className="max-w-md text-sm leading-6 text-stone-500">
              Each capability focuses on a different part of your business,
              while WeavePilot keeps the experience simple and connected.
            </p>
          </div>

          <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {AGENTS.map(({ icon: Icon, name, text }) => (
              <div
                key={name}
                className="flex items-center gap-4 rounded-2xl border border-stone-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#5143a5]/20 hover:shadow-lg hover:shadow-stone-900/5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#5143a5]/10 text-[#5143a5]">
                  <Icon className="h-5 w-5" />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#211d2b]">{name}</h3>
                  <p className="mt-1 text-xs leading-5 text-stone-500">
                    {text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VOICE + PHOTO */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#5143a5]/[0.07] px-3 py-1.5 text-xs font-semibold text-[#5143a5]">
                <Mic className="h-3.5 w-3.5" />
                Natural interaction
              </div>

              <h2 className="mt-5 text-4xl font-bold tracking-[-0.035em] text-[#211d2b] sm:text-5xl">
                You make the craft.
                <br />
                <span className="text-[#5143a5]">AI handles the complexity.</span>
              </h2>

              <p className="mt-6 max-w-xl text-base leading-7 text-stone-500">
                No need to learn complicated software. Ask questions by voice,
                upload a product photo, or simply type what you need.
              </p>

              <div className="mt-8 space-y-4">
                <Bullet
                  icon={Mic}
                  title="Voice-first assistance"
                  text="Ask business questions naturally instead of navigating through complex menus."
                />
                <Bullet
                  icon={ImageIcon}
                  title="Photo-powered product setup"
                  text="Let AI extract useful product information from a simple image."
                />
                <Bullet
                  icon={Languages}
                  title="Built for diverse languages"
                  text="Designed to make AI more accessible to India's artisan community."
                />
              </div>
            </div>

            <div className="rounded-[30px] border border-stone-200 bg-[#faf9f6] p-5 shadow-xl shadow-stone-900/5 sm:p-7">
              <div className="rounded-2xl bg-white p-5 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#5143a5] text-white">
                    <Bot className="h-5 w-5" />
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-stone-400">
                      WeavePilot AI
                    </p>
                    <p className="text-sm font-semibold text-stone-800">
                      How can I help?
                    </p>
                  </div>
                </div>

                <div className="mt-6 rounded-2xl bg-[#211d2b] p-4 text-sm leading-6 text-white/90">
                  “Which of my products should I produce more of this month?”
                </div>

                <div className="mt-3 rounded-2xl border border-stone-200 bg-[#faf9f6] p-4">
                  <div className="flex gap-3">
                    <Sparkles className="mt-1 h-4 w-4 shrink-0 text-[#5143a5]" />
                    <p className="text-sm leading-6 text-stone-600">
                      Your Banarasi Silk Saree currently has strong demand
                      signals. Consider increasing production while keeping
                      your lower-stock products available.
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2 text-xs text-stone-400">
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#5143a5]/10">
                    <Mic className="h-3 w-3 text-[#5143a5]" />
                  </span>
                  Try asking another question...
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#faf9f6] px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-[#5143a5] px-6 py-16 text-center text-white shadow-2xl shadow-[#5143a5]/20 sm:px-12">
          <div className="mx-auto max-w-2xl">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
              <Sparkles className="h-5 w-5 text-[#e7a84b]" />
            </div>

            <h2 className="mt-6 text-4xl font-bold tracking-[-0.035em] sm:text-5xl">
              Your craft deserves
              <br />
              a smarter business.
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-white/65 sm:text-base">
              Meet the AI copilot designed to help artisans sell smarter,
              earn better and reach more buyers.
            </p>

            <a
              href="/dashboard"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#211d2b] transition hover:-translate-y-0.5 hover:bg-stone-100"
            >
              Explore WeavePilot
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-stone-200 bg-[#faf9f6]">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="flex items-center gap-2.5">
            <WeaveMark className="h-6 w-6 text-[#5143a5]" />
            <span className="text-sm font-bold text-[#211d2b]">
              WeavePilot <span className="text-[#d28b28]">AI</span>
            </span>
          </div>

          <p className="text-xs text-stone-400">
            Empowering India's artisan economy with AI.
          </p>

          <a
            href="/dashboard"
            className="text-xs font-semibold text-[#5143a5] hover:underline"
          >
            Open Dashboard →
          </a>
        </div>
      </footer>
    </div>
  );
}

/* ---------------- COMPONENTS ---------------- */

function MiniDashboardCard({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string;
  icon: React.ElementType;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.06] p-3">
      <Icon className="h-3.5 w-3.5 text-[#e7a84b]" />
      <p className="mt-2 text-[9px] text-white/40">{label}</p>
      <p className="mt-0.5 text-sm font-bold">{value}</p>
    </div>
  );
}

function ValueItem({
  icon: Icon,
  title,
  text,
}: {
  icon: React.ElementType;
  title: string;
  text: string;
}) {
  return (
    <div className="flex gap-4 px-2 py-7 sm:px-8 sm:py-8">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#5143a5]/10 text-[#5143a5]">
        <Icon className="h-4 w-4" />
      </div>

      <div>
        <p className="text-sm font-bold text-[#211d2b]">{title}</p>
        <p className="mt-1 text-xs leading-5 text-stone-500">{text}</p>
      </div>
    </div>
  );
}

function StepCard({
  number,
  icon: Icon,
  title,
  text,
}: {
  number: string;
  icon: React.ElementType;
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.055] p-6 transition hover:bg-white/[0.08]">
      <div className="flex items-center justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#5143a5]">
          <Icon className="h-5 w-5" />
        </div>

        <span className="text-xs font-bold tracking-widest text-white/20">
          {number}
        </span>
      </div>

      <h3 className="mt-7 text-lg font-bold">{title}</h3>

      <p className="mt-2 text-sm leading-6 text-white/45">{text}</p>
    </div>
  );
}

function Bullet({
  icon: Icon,
  title,
  text,
}: {
  icon: React.ElementType;
  title: string;
  text: string;
}) {
  return (
    <div className="flex gap-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#5143a5]/10 text-[#5143a5]">
        <Icon className="h-4 w-4" />
      </div>

      <div>
        <p className="text-sm font-bold text-[#211d2b]">{title}</p>
        <p className="mt-1 text-sm leading-6 text-stone-500">{text}</p>
      </div>
    </div>
  );
}

/* ---------------- LOGO ---------------- */

function WeaveMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 3 L27 16 L16 29 L5 16 Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M16 3 V29 M5 16 H27"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  );
}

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
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="28"
            stroke="currentColor"
            strokeWidth="1"
          />
          <line
            x1="14"
            y1="0"
            x2="14"
            y2="28"
            stroke="currentColor"
            strokeWidth="1"
          />
        </pattern>
      </defs>

      <rect width="100%" height="100%" fill="url(#weave)" />
    </svg>
  );
}