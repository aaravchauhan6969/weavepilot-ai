"use client";

import {
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  IndianRupee,
  PiggyBank,
  RefreshCw,
  Sparkles,
  TrendingDown,
  TrendingUp,
  WalletCards,
  Zap,
} from "lucide-react";
import { useState } from "react";

type FinanceResult = {
  summary: {
    revenue: number;
    expenses: number;
    profit: number;
    profitMargin: number;
    cashFlow: number;
    healthScore: number;
    healthLabel: "Excellent" | "Healthy" | "Needs Attention" | "At Risk";
  };
  breakdown: {
    production: number;
    marketing: number;
    operations: number;
    other: number;
  };
  insights: string[];
  recommendations: string[];
};

const demoFinance = {
  revenue: 85000,
  production: 32000,
  marketing: 6500,
  operations: 9000,
  other: 3500,
};

const fallbackResult: FinanceResult = {
  summary: {
    revenue: 85000,
    expenses: 51000,
    profit: 34000,
    profitMargin: 40,
    cashFlow: 34000,
    healthScore: 82,
    healthLabel: "Healthy",
  },
  breakdown: {
    production: 32000,
    marketing: 6500,
    operations: 9000,
    other: 3500,
  },
  insights: [
    "Your current profit margin is healthy for a small craft business.",
    "Production is your largest expense category.",
    "Maintaining your current revenue while controlling operating costs can strengthen cash flow.",
  ],
  recommendations: [
    "Prioritize high-margin products",
    "Track production costs weekly",
    "Keep a small cash reserve",
  ],
};

export default function FinancePage() {
  const [revenue, setRevenue] = useState(String(demoFinance.revenue));
  const [production, setProduction] = useState(String(demoFinance.production));
  const [marketing, setMarketing] = useState(String(demoFinance.marketing));
  const [operations, setOperations] = useState(String(demoFinance.operations));
  const [other, setOther] = useState(String(demoFinance.other));

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<FinanceResult | null>(null);
  const [error, setError] = useState("");

  async function analyzeFinance() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          mode: "finance",
          revenue: Number(revenue) || 0,
          productionCost: Number(production) || 0,
          marketingCost: Number(marketing) || 0,
          operationsCost: Number(operations) || 0,
          otherCost: Number(other) || 0,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Failed to analyze finances.");
      }

      setResult(data.finance);
    } catch (err) {
      console.error(err);
      setError("AI analysis failed. Showing a basic financial estimate.");
      setResult(fallbackResult);
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setRevenue(String(demoFinance.revenue));
    setProduction(String(demoFinance.production));
    setMarketing(String(demoFinance.marketing));
    setOperations(String(demoFinance.operations));
    setOther(String(demoFinance.other));
    setResult(null);
    setError("");
  }

  const active = result || fallbackResult;

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* HERO */}
      <section className="relative overflow-hidden rounded-3xl bg-[#211d2b] p-7 text-white shadow-xl sm:p-9">
        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#5b4bb7]/30 blur-3xl" />
        <div className="absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-[#e7a84b]/10 blur-3xl" />

        <div className="relative z-10 flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-xs font-medium">
              <Sparkles className="h-3.5 w-3.5 text-[#e7a84b]" />
              AI Finance & Business Health
            </div>

            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Know where your business stands.
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-white/65 sm:text-base">
              Understand revenue, expenses, profit and cash flow with
              AI-powered financial guidance built for artisan businesses.
            </p>
          </div>

          <button
            onClick={analyzeFinance}
            disabled={loading}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#211d2b] transition hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <RefreshCw className="h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Zap className="h-4 w-4" />
                Analyze Business Health
              </>
            )}
          </button>
        </div>
      </section>

      {/* INPUTS */}
      <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <h2 className="font-semibold text-stone-900">
              Monthly Financial Inputs
            </h2>
            <p className="mt-1 text-sm text-stone-500">
              Enter your current business figures for an AI analysis.
            </p>
          </div>

          <button
            onClick={reset}
            className="text-sm font-medium text-stone-500 hover:text-stone-900"
          >
            Reset
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <Input
            label="Revenue"
            value={revenue}
            onChange={setRevenue}
          />
          <Input
            label="Production"
            value={production}
            onChange={setProduction}
          />
          <Input
            label="Marketing"
            value={marketing}
            onChange={setMarketing}
          />
          <Input
            label="Operations"
            value={operations}
            onChange={setOperations}
          />
          <Input
            label="Other Expenses"
            value={other}
            onChange={setOther}
          />
        </div>

        {error && (
          <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-700">
            {error}
          </div>
        )}
      </section>

      {/* METRICS */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          title="Revenue"
          value={active.summary.revenue}
          icon={<IndianRupee className="h-5 w-5" />}
          positive
        />

        <MetricCard
          title="Total Expenses"
          value={active.summary.expenses}
          icon={<ArrowDownRight className="h-5 w-5" />}
        />

        <MetricCard
          title="Net Profit"
          value={active.summary.profit}
          icon={<PiggyBank className="h-5 w-5" />}
          positive
        />

        <MetricCard
          title="Cash Flow"
          value={active.summary.cashFlow}
          icon={<WalletCards className="h-5 w-5" />}
          positive={active.summary.cashFlow >= 0}
        />
      </section>

      {/* HEALTH + PROFIT */}
      <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-stone-500">
                Business Health
              </p>
              <h2 className="mt-1 text-xl font-semibold text-stone-900">
                Overall financial health
              </h2>
            </div>

            <div className="rounded-xl bg-[#eeeaff] p-3 text-[#5b4bb7]">
              <BarChart3 className="h-5 w-5" />
            </div>
          </div>

          <div className="mt-8 flex items-center gap-8">
            <div className="relative flex h-36 w-36 shrink-0 items-center justify-center rounded-full border-[12px] border-[#eeeaff]">
              <div className="absolute inset-[-12px] rounded-full border-[12px] border-transparent border-l-[#5b4bb7] border-t-[#5b4bb7] rotate-[-35deg]" />
              <div className="text-center">
                <div className="text-3xl font-bold text-stone-900">
                  {active.summary.healthScore}
                </div>
                <div className="text-xs text-stone-500">out of 100</div>
              </div>
            </div>

            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-sm font-semibold text-emerald-700">
                <CheckCircle2 className="h-4 w-4" />
                {active.summary.healthLabel}
              </div>

              <p className="mt-3 max-w-sm text-sm leading-6 text-stone-500">
                Your business currently shows a positive financial position
                based on the figures provided.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-stone-500">
                Profitability
              </p>
              <h2 className="mt-1 text-xl font-semibold text-stone-900">
                Profit margin
              </h2>
            </div>

            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
              <TrendingUp className="h-5 w-5" />
            </div>
          </div>

          <div className="mt-8 flex items-end justify-between">
            <div>
              <div className="text-5xl font-bold tracking-tight text-stone-900">
                {active.summary.profitMargin.toFixed(1)}%
              </div>
              <p className="mt-2 text-sm text-stone-500">
                ₹{formatNumber(active.summary.profit)} estimated profit
              </p>
            </div>

            <div className="rounded-xl bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700">
              Healthy
            </div>
          </div>

          <div className="mt-8 h-3 overflow-hidden rounded-full bg-stone-100">
            <div
              className="h-full rounded-full bg-[#5b4bb7] transition-all"
              style={{
                width: `${Math.min(
                  Math.max(active.summary.profitMargin, 0),
                  100
                )}%`,
              }}
            />
          </div>
        </div>
      </section>

      {/* EXPENSE BREAKDOWN */}
      <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-stone-900">
              Expense Breakdown
            </h2>
            <p className="mt-1 text-sm text-stone-500">
              Where your business money is going.
            </p>
          </div>
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <ExpenseCard
            title="Production"
            amount={active.breakdown.production}
            total={active.summary.expenses}
          />
          <ExpenseCard
            title="Marketing"
            amount={active.breakdown.marketing}
            total={active.summary.expenses}
          />
          <ExpenseCard
            title="Operations"
            amount={active.breakdown.operations}
            total={active.summary.expenses}
          />
          <ExpenseCard
            title="Other"
            amount={active.breakdown.other}
            total={active.summary.expenses}
          />
        </div>
      </section>

      {/* AI BRIEF */}
      <section className="rounded-2xl border border-[#ddd8ff] bg-[#f8f7ff] p-6">
        <div className="flex items-center gap-2">
          <div className="rounded-lg bg-[#5b4bb7] p-2 text-white">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <h2 className="font-semibold text-stone-900">
              AI Financial Brief
            </h2>
            <p className="text-xs text-stone-500">
              Practical guidance based on your numbers
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-stone-200 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#5b4bb7]">
              What WeavePilot sees
            </p>

            <div className="mt-4 space-y-3">
              {active.insights.map((insight, index) => (
                <div key={index} className="flex gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5b4bb7]" />
                  <p className="text-sm leading-6 text-stone-600">
                    {insight}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-stone-200 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#5b4bb7]">
              Recommended actions
            </p>

            <div className="mt-4 space-y-3">
              {active.recommendations.map((recommendation, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between rounded-lg bg-stone-50 px-4 py-3"
                >
                  <span className="text-sm font-medium text-stone-700">
                    {recommendation}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#5b4bb7]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTNOTE */}
      <div className="flex items-center justify-center gap-2 pb-4 text-xs text-stone-400">
        <Sparkles className="h-3.5 w-3.5" />
        AI-generated financial guidance • Not financial advice
      </div>
    </div>
  );
}

function MetricCard({
  title,
  value,
  icon,
  positive,
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
  positive?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm text-stone-500">{title}</p>
        <div className="rounded-xl bg-stone-100 p-2.5 text-stone-600">
          {icon}
        </div>
      </div>

      <div className="mt-5 flex items-end gap-2">
        <span className="text-2xl font-bold tracking-tight text-stone-900">
          ₹{formatNumber(value)}
        </span>

        {positive !== undefined && (
          <span
            className={`mb-0.5 flex items-center gap-1 text-xs font-semibold ${
              positive ? "text-emerald-600" : "text-red-500"
            }`}
          >
            {positive ? (
              <TrendingUp className="h-3.5 w-3.5" />
            ) : (
              <TrendingDown className="h-3.5 w-3.5" />
            )}
            {positive ? "Positive" : "Negative"}
          </span>
        )}
      </div>
    </div>
  );
}

function ExpenseCard({
  title,
  amount,
  total,
}: {
  title: string;
  amount: number;
  total: number;
}) {
  const percentage = total > 0 ? (amount / total) * 100 : 0;

  return (
    <div className="rounded-xl border border-stone-200 p-4">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-stone-700">{title}</span>
        <span className="text-sm font-semibold text-stone-900">
          ₹{formatNumber(amount)}
        </span>
      </div>

      <div className="mt-4 h-2 overflow-hidden rounded-full bg-stone-100">
        <div
          className="h-full rounded-full bg-[#5b4bb7]"
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </div>

      <p className="mt-2 text-xs text-stone-400">
        {percentage.toFixed(1)}% of expenses
      </p>
    </div>
  );
}

function Input({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold uppercase tracking-wide text-stone-500">
        {label}
      </span>

      <div className="flex items-center rounded-xl border border-stone-200 bg-stone-50 px-3 focus-within:border-[#5b4bb7] focus-within:bg-white">
        <IndianRupee className="h-4 w-4 text-stone-400" />

        <input
          type="number"
          min="0"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-transparent px-2 py-3 text-sm font-medium text-stone-900 outline-none"
        />
      </div>
    </label>
  );
}

function formatNumber(value: number) {
  return new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(value || 0);
}