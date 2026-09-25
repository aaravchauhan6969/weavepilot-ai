"use client";

import {
  IndianRupee,
  Sparkles,
  TrendingUp,
  Calculator,
  Lightbulb,
  ShieldCheck,
  Crown,
  Target,
  Loader2,
  RotateCcw,
} from "lucide-react";
import { useState } from "react";

type PriceResult = {
  totalCost: number;
  minimumPrice: number;
  recommendedPrice: number;
  premiumPrice: number;
  profitAtRecommended: number;
  marginAtRecommended: number;
  strategy: string;
  reason: string;
  marketPosition: string;
};

export default function PricingPage() {
  const [productName, setProductName] = useState("");
  const [category, setCategory] = useState("Handloom Saree");
  const [materialCost, setMaterialCost] = useState("");
  const [labourCost, setLabourCost] = useState("");
  const [otherCost, setOtherCost] = useState("");

  const [result, setResult] = useState<PriceResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function calculatePrice() {
    setError("");

    const material = Number(materialCost) || 0;
    const labour = Number(labourCost) || 0;
    const other = Number(otherCost) || 0;

    const totalCost = material + labour + other;

    if (!productName.trim()) {
      setError("Please enter a product name.");
      return;
    }

    if (totalCost <= 0) {
      setError("Please enter at least one production cost.");
      return;
    }

    try {
      setLoading(true);
      setResult(null);

      const response = await fetch("/api/ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          mode: "pricing",
          productName,
          category,
          materialCost: material,
          labourCost: labour,
          otherCost: other,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Failed to generate smart price.");
      }

      setResult(data.pricing);
    } catch (err) {
      console.error(err);

      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while generating the price."
      );
    } finally {
      setLoading(false);
    }
  }

  function resetPricing() {
    setProductName("");
    setCategory("Handloom Saree");
    setMaterialCost("");
    setLabourCost("");
    setOtherCost("");
    setResult(null);
    setError("");
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-950 text-amber-400 shadow-sm">
              <Sparkles className="h-5 w-5" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-semibold tracking-tight text-indigo-950 sm:text-3xl">
                  Smart Pricing
                </h1>

                <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-indigo-700">
                  AI Agent
                </span>
              </div>

              <p className="mt-1 text-sm text-stone-500">
                Let AI find a fair, profitable price for your handmade product.
              </p>
            </div>
          </div>
        </div>

        {result && (
          <button
            onClick={resetPricing}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm font-medium text-stone-700 transition hover:border-indigo-200 hover:bg-indigo-50"
          >
            <RotateCcw className="h-4 w-4" />
            New Pricing
          </button>
        )}
      </div>

      {/* AI intro */}
      <div className="overflow-hidden rounded-2xl bg-indigo-950 p-6 text-white shadow-sm">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-amber-400">
              <Sparkles className="h-4 w-4" />
              <span className="text-xs font-bold uppercase tracking-widest">
                WeavePilot Pricing Intelligence
              </span>
            </div>

            <h2 className="mt-2 text-xl font-semibold sm:text-2xl">
              Stop guessing your product prices.
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-indigo-200">
              Enter your real production costs and WeavePilot will suggest
              minimum, recommended and premium pricing positions.
            </p>
          </div>

          <div className="hidden shrink-0 rounded-2xl border border-white/10 bg-white/5 p-5 lg:block">
            <Target className="h-8 w-8 text-amber-400" />
            <p className="mt-2 text-xs text-indigo-200">
              AI-powered estimate
            </p>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Form */}
        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2">
            <Calculator className="h-5 w-5 text-indigo-900" />

            <div>
              <h2 className="font-semibold text-indigo-950">
                Product & Cost Details
              </h2>

              <p className="text-xs text-stone-500">
                Use your actual production costs for a better recommendation.
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <Input
              label="Product Name"
              placeholder="e.g. Banarasi Silk Saree"
              value={productName}
              onChange={setProductName}
            />

            <div>
              <label className="mb-1.5 block text-sm font-medium text-stone-700">
                Category
              </label>

              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2.5 text-sm text-stone-900 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
              >
                <option>Handloom Saree</option>
                <option>Textiles</option>
                <option>Jewellery</option>
                <option>Pottery</option>
                <option>Bamboo Craft</option>
                <option>Embroidery</option>
              </select>
            </div>

            <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-4">
              <p className="mb-3 text-xs font-bold uppercase tracking-wider text-stone-500">
                Production Costs
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  label="Material Cost"
                  placeholder="2500"
                  value={materialCost}
                  onChange={setMaterialCost}
                  type="number"
                />

                <Input
                  label="Labour Cost"
                  placeholder="1500"
                  value={labourCost}
                  onChange={setLabourCost}
                  type="number"
                />
              </div>

              <div className="mt-4">
                <Input
                  label="Other Costs"
                  placeholder="250"
                  value={otherCost}
                  onChange={setOtherCost}
                  type="number"
                />
              </div>
            </div>

            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            )}

            <button
              onClick={calculatePrice}
              disabled={loading}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-900 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  AI is analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 text-amber-400" />
                  Generate Smart Price
                </>
              )}
            </button>

            <p className="text-center text-[11px] text-stone-400">
              AI pricing is an estimate. Always consider your actual market
              conditions.
            </p>
          </div>
        </div>

        {/* Result */}
        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
          {!result ? (
            <EmptyPricingState />
          ) : (
            <PricingResult
              result={result}
              productName={productName}
            />
          )}
        </div>
      </div>

      {/* Explanation */}
      <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-6">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-950 text-amber-400">
            <Lightbulb className="h-5 w-5" />
          </div>

          <div>
            <h3 className="font-semibold text-indigo-950">
              How WeavePilot Smart Pricing works
            </h3>

            <p className="mt-1 max-w-3xl text-sm leading-relaxed text-stone-600">
              WeavePilot analyzes your production costs, product category and
              positioning to suggest three pricing levels: a safer minimum,
              a balanced recommended price and a premium position.
            </p>

            <p className="mt-3 text-xs text-stone-500">
              Recommendations are AI-generated estimates and do not use live
              competitor pricing unless connected to external market data.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function PricingResult({
  result,
  productName,
}: {
  result: PriceResult;
  productName: string;
}) {
  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-amber-500" />

            <h2 className="font-semibold text-indigo-950">
              AI Price Recommendation
            </h2>
          </div>

          <p className="mt-1 text-sm text-stone-500">
            Suggested pricing for {productName}.
          </p>
        </div>

        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
          {result.marketPosition}
        </span>
      </div>

      {/* Recommended */}
      <div className="mt-6 rounded-2xl bg-indigo-950 p-6 text-white">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-indigo-200">
              Recommended Selling Price
            </p>

            <div className="mt-2 flex items-center gap-1">
              <IndianRupee className="h-7 w-7 text-amber-400" />

              <span className="text-4xl font-bold">
                {formatPrice(result.recommendedPrice)}
              </span>
            </div>
          </div>

          <div className="rounded-xl bg-white/10 p-3">
            <TrendingUp className="h-6 w-6 text-amber-400" />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-indigo-100">
            Margin {Number(result.marginAtRecommended).toFixed(1)}%
          </span>

          <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-indigo-100">
            Profit ₹{formatPrice(result.profitAtRecommended)}
          </span>
        </div>
      </div>

      {/* Pricing levels */}
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <PriceLevel
          icon={<ShieldCheck className="h-4 w-4" />}
          label="Minimum"
          value={result.minimumPrice}
          description="Safer floor"
        />

        <PriceLevel
          icon={<Target className="h-4 w-4" />}
          label="Recommended"
          value={result.recommendedPrice}
          description="Best balance"
          highlighted
        />

        <PriceLevel
          icon={<Crown className="h-4 w-4" />}
          label="Premium"
          value={result.premiumPrice}
          description="Higher positioning"
        />
      </div>

      {/* Cost breakdown */}
      <div className="mt-4 rounded-xl border border-stone-200 bg-stone-50 p-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-stone-500">
            Total Production Cost
          </span>

          <span className="font-semibold text-indigo-950">
            ₹{formatPrice(result.totalCost)}
          </span>
        </div>
      </div>

      {/* AI Strategy */}
      <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4">
        <div className="flex items-center gap-2">
          <Lightbulb className="h-4 w-4 text-amber-600" />

          <p className="text-sm font-semibold text-indigo-950">
            AI Pricing Strategy
          </p>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-stone-600">
          {result.strategy}
        </p>

        <div className="mt-3 border-t border-amber-200 pt-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
            Why this price?
          </p>

          <p className="mt-1 text-sm leading-relaxed text-stone-600">
            {result.reason}
          </p>
        </div>
      </div>
    </div>
  );
}

function PriceLevel({
  icon,
  label,
  value,
  description,
  highlighted = false,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  description: string;
  highlighted?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border p-4 ${
        highlighted
          ? "border-indigo-200 bg-indigo-50"
          : "border-stone-200 bg-stone-50"
      }`}
    >
      <div className="flex items-center gap-2 text-indigo-800">
        {icon}

        <span className="text-xs font-semibold">{label}</span>
      </div>

      <p className="mt-2 text-lg font-bold text-indigo-950">
        ₹{formatPrice(value)}
      </p>

      <p className="mt-0.5 text-[11px] text-stone-500">{description}</p>
    </div>
  );
}

function EmptyPricingState() {
  return (
    <div className="flex h-full min-h-[420px] flex-col items-center justify-center text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-900">
        <IndianRupee className="h-7 w-7" />
      </div>

      <h2 className="mt-5 text-xl font-semibold text-indigo-950">
        Your AI price will appear here
      </h2>

      <p className="mt-2 max-w-sm text-sm leading-relaxed text-stone-500">
        Enter your product details and production costs. WeavePilot will
        generate three pricing positions for you.
      </p>

      <div className="mt-5 flex flex-wrap justify-center gap-2">
        <span className="rounded-full bg-stone-100 px-3 py-1 text-xs text-stone-500">
          Minimum
        </span>

        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs text-indigo-600">
          Recommended
        </span>

        <span className="rounded-full bg-amber-50 px-3 py-1 text-xs text-amber-700">
          Premium
        </span>
      </div>
    </div>
  );
}

function Input({
  label,
  placeholder,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-stone-700">
        {label}
      </span>

      <div className="relative">
        {type === "number" && (
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-stone-400">
            ₹
          </span>
        )}

        <input
          type={type}
          min={type === "number" ? "0" : undefined}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className={`w-full rounded-xl border border-stone-200 bg-stone-50 py-2.5 text-sm text-stone-900 outline-none placeholder:text-stone-400 transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 ${
            type === "number" ? "pl-8 pr-3" : "px-3"
          }`}
        />
      </div>
    </label>
  );
}

function formatPrice(value: number) {
  return Number(value || 0).toLocaleString("en-IN");
}