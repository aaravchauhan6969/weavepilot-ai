"use client";

import {
  IndianRupee,
  Sparkles,
  TrendingUp,
  Calculator,
  Lightbulb,
} from "lucide-react";
import { useState } from "react";

export default function PricingPage() {
  const [productName, setProductName] = useState("");
  const [category, setCategory] = useState("Handloom Saree");
  const [materialCost, setMaterialCost] = useState("");
  const [labourCost, setLabourCost] = useState("");
  const [otherCost, setOtherCost] = useState("");
  const [result, setResult] = useState<PriceResult | null>(null);

  function calculatePrice() {
    const material = Number(materialCost) || 0;
    const labour = Number(labourCost) || 0;
    const other = Number(otherCost) || 0;

    const totalCost = material + labour + other;

    if (!productName || totalCost <= 0) {
      return;
    }

    /*
      This is a prototype pricing engine.
      Later we will replace this calculation with
      real AI + market data.
    */

    let multiplier = 1.5;

    if (category === "Handloom Saree") {
      multiplier = 1.55;
    } else if (category === "Jewellery") {
      multiplier = 1.7;
    } else if (category === "Pottery") {
      multiplier = 1.45;
    } else if (category === "Bamboo Craft") {
      multiplier = 1.5;
    }

    const recommendedPrice = Math.round(totalCost * multiplier);

    const minimumPrice = Math.round(recommendedPrice * 0.95);
    const maximumPrice = Math.round(recommendedPrice * 1.08);

    const profit = recommendedPrice - totalCost;
    const margin = (profit / recommendedPrice) * 100;

    setResult({
      totalCost,
      recommendedPrice,
      minimumPrice,
      maximumPrice,
      margin,
    });
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-950 text-amber-400">
            <Sparkles className="h-5 w-5" />
          </div>

          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-indigo-950 sm:text-3xl">
              Smart Pricing
            </h1>

            <p className="mt-1 text-sm text-stone-500">
              Find a fair and profitable price for your handmade products.
            </p>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Pricing Form */}
        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2">
            <Calculator className="h-5 w-5 text-indigo-900" />

            <h2 className="font-semibold text-indigo-950">
              Product Details
            </h2>
          </div>

          <p className="mt-1 text-sm text-stone-500">
            Enter your approximate production costs.
          </p>

          <div className="mt-6 space-y-4">
            {/* Product Name */}
            <Input
              label="Product Name"
              placeholder="e.g. Banarasi Silk Saree"
              value={productName}
              onChange={setProductName}
            />

            {/* Category */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-stone-700">
                Category
              </label>

              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2.5 text-sm text-stone-900 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
              >
                <option>Handloom Saree</option>
                <option>Textiles</option>
                <option>Jewellery</option>
                <option>Pottery</option>
                <option>Bamboo Craft</option>
                <option>Embroidery</option>
              </select>
            </div>

            {/* Costs */}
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

            <Input
              label="Other Costs"
              placeholder="250"
              value={otherCost}
              onChange={setOtherCost}
              type="number"
            />

            <button
              onClick={calculatePrice}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-900"
            >
              <Sparkles className="h-4 w-4 text-amber-400" />
              Generate Smart Price
            </button>
          </div>
        </div>

        {/* Result */}
        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
          {!result ? (
            <EmptyPricingState />
          ) : (
            <PricingResult result={result} productName={productName} />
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
              WeavePilot considers your production costs and product category
              to suggest a price that protects your margin while keeping your
              product competitively positioned.
            </p>

            <p className="mt-3 text-xs text-stone-500">
              Current version uses a prototype pricing model. Market data and
              AI-powered recommendations will be connected in a later step.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

type PriceResult = {
  totalCost: number;
  recommendedPrice: number;
  minimumPrice: number;
  maximumPrice: number;
  margin: number;
};

function PricingResult({
  result,
  productName,
}: {
  result: PriceResult;
  productName: string;
}) {
  return (
    <div>
      <div className="flex items-center gap-2">
        <Sparkles className="h-5 w-5 text-amber-500" />

        <h2 className="font-semibold text-indigo-950">
          Smart Price Recommendation
        </h2>
      </div>

      <p className="mt-1 text-sm text-stone-500">
        Suggested pricing for {productName}.
      </p>

      {/* Main price */}
      <div className="mt-6 rounded-2xl bg-indigo-950 p-6 text-white">
        <p className="text-sm text-indigo-200">
          Recommended Price
        </p>

        <div className="mt-2 flex items-center gap-1">
          <IndianRupee className="h-7 w-7 text-amber-400" />

          <span className="text-4xl font-bold">
            {result.recommendedPrice.toLocaleString("en-IN")}
          </span>
        </div>

        <div className="mt-3 inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-xs text-indigo-100">
          <TrendingUp className="h-3.5 w-3.5 text-amber-400" />
          Estimated margin {result.margin.toFixed(1)}%
        </div>
      </div>

      {/* Range */}
      <div className="mt-5 grid grid-cols-2 gap-3">
        <ResultCard
          label="Suggested Minimum"
          value={`₹${result.minimumPrice.toLocaleString("en-IN")}`}
        />

        <ResultCard
          label="Suggested Maximum"
          value={`₹${result.maximumPrice.toLocaleString("en-IN")}`}
        />
      </div>

      {/* Cost */}
      <div className="mt-3 rounded-xl border border-stone-200 bg-stone-50 p-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-stone-500">
            Total Production Cost
          </span>

          <span className="font-semibold text-indigo-950">
            ₹{result.totalCost.toLocaleString("en-IN")}
          </span>
        </div>
      </div>

      {/* Recommendation */}
      <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4">
        <p className="text-sm font-semibold text-indigo-950">
          AI Recommendation
        </p>

        <p className="mt-1 text-sm leading-relaxed text-stone-600">
          Your product can be positioned as a premium handcrafted item.
          Start around ₹
          {result.recommendedPrice.toLocaleString("en-IN")} and monitor buyer
          response before adjusting your price.
        </p>
      </div>
    </div>
  );
}

function ResultCard({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-stone-200 bg-stone-50 p-4">
      <p className="text-xs text-stone-500">{label}</p>

      <p className="mt-1 font-semibold text-indigo-950">
        {value}
      </p>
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
        Your smart price will appear here
      </h2>

      <p className="mt-2 max-w-sm text-sm leading-relaxed text-stone-500">
        Enter your product details and production costs to get a recommended
        selling price.
      </p>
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

      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2.5 text-sm text-stone-900 outline-none placeholder:text-stone-700 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
      />
    </label>
  );
}