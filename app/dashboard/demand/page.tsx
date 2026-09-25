"use client";

import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Flame,
  Package,
  RefreshCw,
  Sparkles,
  Target,
  TrendingDown,
  TrendingUp,
  Zap,
} from "lucide-react";

type DemandItem = {
  productName: string;
  category: string;
  currentStock: number;
  demandScore: number;
  demandLevel: "High" | "Medium" | "Low";
  trend: "Rising" | "Stable" | "Falling";
  expectedDemand: number;
  recommendedProduction: number;
  seasonalImpact: string;
  reason: string;
  action: string;
};

type DemandResponse = {
  overview: {
    overallScore: number;
    outlook: string;
    recommendation: string;
  };
  products: DemandItem[];
  insights: string[];
};

const demoProducts = [
  {
    productName: "Banarasi Silk Saree",
    category: "Handloom Sarees",
    stock: 12,
  },
  {
    productName: "Cotton Dupatta",
    category: "Textiles",
    stock: 25,
  },
  {
    productName: "Handwoven Scarf",
    category: "Handloom",
    stock: 40,
  },
  {
    productName: "Linen Dupatta",
    category: "Textiles",
    stock: 8,
  },
  {
    productName: "Block Print Kurta",
    category: "Block Printing",
    stock: 15,
  },
  {
    productName: "Handcrafted Bamboo Basket",
    category: "Bamboo Craft",
    stock: 6,
  },
];

const fallbackDemand: DemandResponse = {
  overview: {
    overallScore: 82,
    outlook: "Positive",
    recommendation:
      "Prioritize premium handloom products while keeping production controlled for slower-moving inventory.",
  },
  products: [
    {
      productName: "Banarasi Silk Saree",
      category: "Handloom Sarees",
      currentStock: 12,
      demandScore: 94,
      demandLevel: "High",
      trend: "Rising",
      expectedDemand: 18,
      recommendedProduction: 12,
      seasonalImpact: "Wedding & festive demand",
      reason:
        "Premium handloom sarees are well suited to wedding and festive purchasing.",
      action: "Increase production",
    },
    {
      productName: "Cotton Dupatta",
      category: "Textiles",
      currentStock: 25,
      demandScore: 81,
      demandLevel: "High",
      trend: "Rising",
      expectedDemand: 30,
      recommendedProduction: 18,
      seasonalImpact: "Strong everyday demand",
      reason:
        "Affordable textile products can attract repeat buyers and boutique orders.",
      action: "Maintain strong stock",
    },
    {
      productName: "Handwoven Scarf",
      category: "Handloom",
      currentStock: 40,
      demandScore: 68,
      demandLevel: "Medium",
      trend: "Stable",
      expectedDemand: 28,
      recommendedProduction: 8,
      seasonalImpact: "Moderate seasonal demand",
      reason:
        "Current inventory is healthy, so additional production should remain limited.",
      action: "Control production",
    },
    {
      productName: "Linen Dupatta",
      category: "Textiles",
      currentStock: 8,
      demandScore: 72,
      demandLevel: "Medium",
      trend: "Rising",
      expectedDemand: 12,
      recommendedProduction: 8,
      seasonalImpact: "Warm-weather preference",
      reason:
        "Low current stock combined with moderate demand creates a replenishment opportunity.",
      action: "Replenish stock",
    },
    {
      productName: "Block Print Kurta",
      category: "Block Printing",
      currentStock: 15,
      demandScore: 76,
      demandLevel: "Medium",
      trend: "Stable",
      expectedDemand: 16,
      recommendedProduction: 6,
      seasonalImpact: "Festive & casual wear",
      reason:
        "Demand looks balanced, with room for a small production increase.",
      action: "Produce selectively",
    },
    {
      productName: "Handcrafted Bamboo Basket",
      category: "Bamboo Craft",
      currentStock: 6,
      demandScore: 55,
      demandLevel: "Low",
      trend: "Falling",
      expectedDemand: 5,
      recommendedProduction: 0,
      seasonalImpact: "Limited seasonal impact",
      reason:
        "Demand appears weaker relative to current product availability.",
      action: "Pause production",
    },
  ],
  insights: [
    "Banarasi Silk Saree currently has the strongest demand opportunity.",
    "Linen Dupatta needs attention because stock is low while demand is increasing.",
    "Avoid producing more Bamboo Baskets until existing inventory starts moving.",
  ],
};

export default function DemandInsightsPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DemandResponse | null>(null);
  const [error, setError] = useState("");

  const analyzeDemand = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          mode: "demand-prediction",
          products: demoProducts,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Unable to analyze demand");
      }

      setResult(data.demand);
    } catch (err) {
      console.error(err);
      setError("AI analysis failed. Showing the latest available insight.");
      setResult(fallbackDemand);
    } finally {
      setLoading(false);
    }
  };

  const data = result || fallbackDemand;

  const stats = useMemo(() => {
    const high = data.products.filter(
      (item) => item.demandLevel === "High"
    ).length;

    const rising = data.products.filter(
      (item) => item.trend === "Rising"
    ).length;

    const production = data.products.reduce(
      (sum, item) => sum + item.recommendedProduction,
      0
    );

    return {
      high,
      rising,
      production,
    };
  }, [data]);

  return (
    <div className="mx-auto max-w-[1500px] space-y-7">
      {/* HERO */}
      <section className="relative overflow-hidden rounded-[30px] bg-[#211d2b] px-6 py-8 text-white shadow-[0_24px_70px_rgba(33,29,43,0.18)] sm:px-9 sm:py-10">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#6d5ce7]/20 blur-3xl" />
        <div className="absolute -bottom-28 left-1/3 h-64 w-64 rounded-full bg-[#e7a84b]/10 blur-3xl" />

        <div className="relative z-10 flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.07] px-3 py-1.5 text-xs font-semibold text-white/80">
              <Sparkles className="h-3.5 w-3.5 text-[#e7a84b]" />
              WeavePilot AI · Demand Intelligence
            </div>

            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Know what to produce
              <span className="text-[#b9adff]"> before demand arrives.</span>
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-white/60 sm:text-base">
              AI analyzes your current product inventory and business context
              to identify demand opportunities, production priorities, and
              products that may need attention.
            </p>
          </div>

          <button
            onClick={analyzeDemand}
            disabled={loading}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-[#211d2b] transition hover:bg-[#f5f2ff] disabled:cursor-not-allowed disabled:opacity-70"
          >
            <RefreshCw
              className={`h-4 w-4 ${loading ? "animate-spin" : ""}`}
            />
            {loading ? "Analyzing Demand..." : "Analyze Demand"}
          </button>
        </div>
      </section>

      {error && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          {error}
        </div>
      )}

      {/* TOP STATS */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={<Target className="h-5 w-5" />}
          label="Demand Score"
          value={`${data.overview.overallScore}/100`}
          note={`${data.overview.outlook} outlook`}
          positive
        />

        <StatCard
          icon={<Flame className="h-5 w-5" />}
          label="High Demand Products"
          value={stats.high.toString()}
          note="Priority products"
          positive
        />

        <StatCard
          icon={<TrendingUp className="h-5 w-5" />}
          label="Rising Products"
          value={stats.rising.toString()}
          note="Demand trending upward"
          positive
        />

        <StatCard
          icon={<Package className="h-5 w-5" />}
          label="Recommended Production"
          value={`${stats.production} units`}
          note="Based on current signals"
        />
      </section>

      {/* AI BRIEF + SEASON */}
      <section className="grid gap-5 lg:grid-cols-[1.4fr_0.6fr]">
        <div className="rounded-[26px] border border-stone-200 bg-white p-6 shadow-sm sm:p-7">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#eeeaff] text-[#5b4bb7]">
              <Sparkles className="h-5 w-5" />
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5b4bb7]">
                AI Business Brief
              </p>
              <h2 className="mt-1 text-xl font-semibold text-[#211d2b]">
                Your demand outlook
              </h2>
            </div>
          </div>

          <div className="mt-6 rounded-2xl bg-[#f7f5f0] p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
              Recommended move
            </p>

            <p className="mt-2 text-base font-medium leading-7 text-[#211d2b]">
              {data.overview.recommendation}
            </p>
          </div>

          <div className="mt-5 space-y-3">
            {data.insights.map((insight, index) => (
              <div
                key={index}
                className="flex gap-3 rounded-2xl border border-stone-100 p-4"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5b4bb7]" />
                <p className="text-sm leading-6 text-stone-600">{insight}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[26px] bg-gradient-to-br from-[#f1edff] to-white p-6 shadow-sm ring-1 ring-[#e3ddff] sm:p-7">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5b4bb7]">
                Planning Window
              </p>
              <h2 className="mt-1 text-xl font-semibold text-[#211d2b]">
                Next 30 days
              </h2>
            </div>

            <CalendarDays className="h-6 w-6 text-[#5b4bb7]" />
          </div>

          <div className="mt-8 flex items-center justify-center">
            <div className="relative flex h-40 w-40 items-center justify-center rounded-full bg-white shadow-sm ring-8 ring-[#e9e4ff]">
              <div className="text-center">
                <p className="text-4xl font-bold text-[#211d2b]">
                  {data.overview.overallScore}
                </p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-stone-400">
                  Demand Index
                </p>
              </div>
            </div>
          </div>

          <div className="mt-7 rounded-2xl bg-white/80 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#211d2b]">
              <Zap className="h-4 w-4 text-[#e7a84b]" />
              Planning tip
            </div>
            <p className="mt-2 text-sm leading-6 text-stone-500">
              Focus production capacity on high-score products before
              increasing stock for slower categories.
            </p>
          </div>
        </div>
      </section>

      {/* PRODUCT DEMAND TABLE */}
      <section className="rounded-[26px] border border-stone-200 bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-stone-100 px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5b4bb7]">
              Product Intelligence
            </p>
            <h2 className="mt-1 text-xl font-semibold text-[#211d2b]">
              Demand by product
            </h2>
            <p className="mt-1 text-sm text-stone-500">
              Prioritize production using AI demand signals.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-xl bg-stone-50 px-3 py-2 text-xs font-medium text-stone-500">
            <BarChart3 className="h-4 w-4" />
            {data.products.length} products analyzed
          </div>
        </div>

        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[900px]">
            <thead>
              <tr className="border-b border-stone-100 text-left">
                <th className="px-7 py-4 text-xs font-semibold uppercase tracking-wider text-stone-400">
                  Product
                </th>
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-stone-400">
                  Demand
                </th>
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-stone-400">
                  Trend
                </th>
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-stone-400">
                  Stock
                </th>
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-stone-400">
                  Expected
                </th>
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-stone-400">
                  AI Action
                </th>
              </tr>
            </thead>

            <tbody>
              {data.products.map((item) => (
                <DemandRow key={item.productName} item={item} />
              ))}
            </tbody>
          </table>
        </div>

        <div className="divide-y divide-stone-100 md:hidden">
          {data.products.map((item) => (
            <MobileDemandCard key={item.productName} item={item} />
          ))}
        </div>
      </section>

      {/* PRODUCTION PRIORITIES */}
      <section className="grid gap-5 lg:grid-cols-3">
        {data.products
          .slice()
          .sort((a, b) => b.demandScore - a.demandScore)
          .slice(0, 3)
          .map((item, index) => (
            <PriorityCard key={item.productName} item={item} rank={index + 1} />
          ))}
      </section>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  note,
  positive = false,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  note: string;
  positive?: boolean;
}) {
  return (
    <div className="rounded-[22px] border border-stone-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f1efff] text-[#5b4bb7]">
          {icon}
        </div>

        {positive && (
          <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
            Healthy
          </span>
        )}
      </div>

      <p className="mt-5 text-sm font-medium text-stone-500">{label}</p>
      <p className="mt-1 text-2xl font-bold tracking-tight text-[#211d2b]">
        {value}
      </p>
      <p className="mt-1 text-xs text-stone-400">{note}</p>
    </div>
  );
}

function DemandRow({ item }: { item: DemandItem }) {
  const levelClass =
    item.demandLevel === "High"
      ? "bg-emerald-50 text-emerald-700"
      : item.demandLevel === "Medium"
        ? "bg-amber-50 text-amber-700"
        : "bg-rose-50 text-rose-700";

  const TrendIcon =
    item.trend === "Rising"
      ? TrendingUp
      : item.trend === "Falling"
        ? TrendingDown
        : ArrowUpRight;

  return (
    <tr className="border-b border-stone-100 last:border-0">
      <td className="px-7 py-5">
        <div>
          <p className="font-semibold text-[#211d2b]">{item.productName}</p>
          <p className="mt-1 text-xs text-stone-400">{item.category}</p>
        </div>
      </td>

      <td className="px-5 py-5">
        <div className="flex items-center gap-3">
          <div className="h-2 w-24 overflow-hidden rounded-full bg-stone-100">
            <div
              className="h-full rounded-full bg-[#5b4bb7]"
              style={{ width: `${item.demandScore}%` }}
            />
          </div>
          <span className="text-sm font-bold text-[#211d2b]">
            {item.demandScore}
          </span>
          <span
            className={`rounded-full px-2 py-1 text-[10px] font-bold ${levelClass}`}
          >
            {item.demandLevel}
          </span>
        </div>
      </td>

      <td className="px-5 py-5">
        <div className="flex items-center gap-2 text-sm font-medium text-stone-600">
          <TrendIcon
            className={`h-4 w-4 ${
              item.trend === "Rising"
                ? "text-emerald-600"
                : item.trend === "Falling"
                  ? "text-rose-600"
                  : "text-stone-400"
            }`}
          />
          {item.trend}
        </div>
      </td>

      <td className="px-5 py-5 text-sm font-semibold text-[#211d2b]">
        {item.currentStock} units
      </td>

      <td className="px-5 py-5">
        <p className="text-sm font-semibold text-[#211d2b]">
          {item.expectedDemand} units
        </p>
        <p className="mt-1 text-xs text-stone-400">
          +{item.recommendedProduction} recommended
        </p>
      </td>

      <td className="px-5 py-5">
        <div>
          <p className="text-sm font-semibold text-[#211d2b]">{item.action}</p>
          <p className="mt-1 max-w-[210px] text-xs leading-5 text-stone-400">
            {item.reason}
          </p>
        </div>
      </td>
    </tr>
  );
}

function MobileDemandCard({ item }: { item: DemandItem }) {
  const levelClass =
    item.demandLevel === "High"
      ? "bg-emerald-50 text-emerald-700"
      : item.demandLevel === "Medium"
        ? "bg-amber-50 text-amber-700"
        : "bg-rose-50 text-rose-700";

  return (
    <div className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-semibold text-[#211d2b]">{item.productName}</p>
          <p className="mt-1 text-xs text-stone-400">{item.category}</p>
        </div>

        <span
          className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${levelClass}`}
        >
          {item.demandLevel}
        </span>
      </div>

      <div className="mt-5">
        <div className="mb-2 flex items-center justify-between text-xs">
          <span className="text-stone-400">Demand score</span>
          <span className="font-bold text-[#211d2b]">
            {item.demandScore}/100
          </span>
        </div>

        <div className="h-2 overflow-hidden rounded-full bg-stone-100">
          <div
            className="h-full rounded-full bg-[#5b4bb7]"
            style={{ width: `${item.demandScore}%` }}
          />
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <MiniMetric label="Current stock" value={`${item.currentStock}`} />
        <MiniMetric label="Expected demand" value={`${item.expectedDemand}`} />
      </div>

      <div className="mt-4 rounded-xl bg-stone-50 p-3">
        <p className="text-xs font-semibold text-[#211d2b]">{item.action}</p>
        <p className="mt-1 text-xs leading-5 text-stone-500">{item.reason}</p>
      </div>
    </div>
  );
}

function MiniMetric({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-stone-100 bg-white p-3">
      <p className="text-[10px] font-semibold uppercase tracking-wider text-stone-400">
        {label}
      </p>
      <p className="mt-1 text-lg font-bold text-[#211d2b]">{value}</p>
    </div>
  );
}

function PriorityCard({
  item,
  rank,
}: {
  item: DemandItem;
  rank: number;
}) {
  return (
    <div className="group rounded-[24px] border border-stone-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-center justify-between">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#eeeaff] text-sm font-bold text-[#5b4bb7]">
          {rank}
        </div>

        <ChevronRight className="h-4 w-4 text-stone-300 transition group-hover:translate-x-1" />
      </div>

      <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-[#5b4bb7]">
        Production priority
      </p>

      <h3 className="mt-1 text-lg font-semibold text-[#211d2b]">
        {item.productName}
      </h3>

      <div className="mt-5 flex items-end justify-between">
        <div>
          <p className="text-xs text-stone-400">Demand score</p>
          <p className="mt-1 text-3xl font-bold text-[#211d2b]">
            {item.demandScore}
          </p>
        </div>

        <div className="text-right">
          <p className="text-xs text-stone-400">Produce</p>
          <p className="mt-1 text-lg font-bold text-[#5b4bb7]">
            +{item.recommendedProduction}
          </p>
        </div>
      </div>

      <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-stone-100">
        <div
          className="h-full rounded-full bg-[#5b4bb7]"
          style={{ width: `${item.demandScore}%` }}
        />
      </div>

      <p className="mt-4 text-sm leading-6 text-stone-500">
        {item.seasonalImpact}
      </p>
    </div>
  );
}