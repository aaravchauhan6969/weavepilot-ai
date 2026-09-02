"use client";

import {
  Building2,
  MapPin,
  Sparkles,
  Search,
  MessageCircle,
  ArrowRight,
  CheckCircle2,
  Users,
  ShoppingBag,
} from "lucide-react";
import { useState } from "react";

type Buyer = {
  id: number;
  name: string;
  type: string;
  location: string;
  match: number;
  interestedIn: string[];
  description: string;
  aiReason?: string;
};

const buyers: Buyer[] = [
  {
    id: 1,
    name: "Rangoli Boutique",
    type: "Premium Ethnic Fashion Retailer",
    location: "New Delhi",
    match: 94,
    interestedIn: ["Silk Sarees", "Wedding Wear", "Handloom"],
    description:
      "A premium fashion boutique focused on traditional Indian clothing and wedding collections.",
  },
  {
    id: 2,
    name: "Heritage Exports",
    type: "Handicraft & Textile Exporter",
    location: "Jaipur",
    match: 89,
    interestedIn: ["Handloom", "Textiles", "Indian Crafts"],
    description:
      "An export-focused business looking for authentic Indian handcrafted and textile products.",
  },
  {
    id: 3,
    name: "Kala Collective",
    type: "Artisan Marketplace",
    location: "Mumbai",
    match: 86,
    interestedIn: ["Handmade Products", "Sarees", "Accessories"],
    description:
      "A curated marketplace connecting independent artisans with customers across India.",
  },
  {
    id: 4,
    name: "The Craft House",
    type: "Lifestyle & Home Store",
    location: "Bengaluru",
    match: 81,
    interestedIn: ["Handmade", "Home Decor", "Textiles"],
    description:
      "A lifestyle retailer that sources unique handcrafted products from Indian artisans.",
  },
];

const products = [
  "Banarasi Silk Saree",
  "Cotton Dupatta",
  "Handwoven Scarf",
  "Linen Dupatta",
  "Block Print Kurta",
  "Handcrafted Bamboo Basket",
];

export default function BuyersPage() {
  const [selectedProduct, setSelectedProduct] = useState(products[0]);
  const [showResults, setShowResults] = useState(false);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
const [aiMatches, setAiMatches] = useState<
  { name: string; match: number; reason: string }[]
>([]);

  const filteredBuyers = buyers.filter((buyer) => {
    const query = search.toLowerCase();

    return (
      buyer.name.toLowerCase().includes(query) ||
      buyer.type.toLowerCase().includes(query) ||
      buyer.location.toLowerCase().includes(query)
    );
  });
async function findBuyers() {
  setLoading(true);
  setShowResults(false);
  setAiMatches([]);

  try {
    const response = await fetch("/api/ai", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        mode: "buyer-matching",
        productName: selectedProduct,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Failed to find buyers.");
    }

    setAiMatches(data.matches);
    setShowResults(true);
  } catch (error) {
    console.error("Buyer matching error:", error);
  } finally {
    setLoading(false);
  }
}

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-950 text-amber-400">
              <Users className="h-5 w-5" />
            </div>

            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-indigo-950 sm:text-3xl">
                Buyer Matching
              </h1>

              <p className="mt-1 text-sm text-stone-500">
                Discover businesses that may be interested in your products.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700">
          <CheckCircle2 className="h-3.5 w-3.5" />
          {buyers.length} potential buyers
        </div>
      </div>

      {/* Product Selection */}
      <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2">
          <ShoppingBag className="h-5 w-5 text-indigo-900" />

          <h2 className="font-semibold text-indigo-950">
            What are you trying to sell?
          </h2>
        </div>

        <p className="mt-1 text-sm text-stone-500">
          Select one of your products and WeavePilot will identify suitable
          buyer profiles.
        </p>

        <div className="mt-5 flex flex-col gap-4 sm:flex-row">
          <select
            value={selectedProduct}
            onChange={(event) => {
              setSelectedProduct(event.target.value);
              setShowResults(false);
            }}
            className="flex-1 rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-stone-900 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
          >
            {products.map((product) => (
              <option key={product}>{product}</option>
            ))}
          </select>

          <button
            onClick={findBuyers}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-900"
          >
            <Sparkles className="h-4 w-4 text-amber-400" />
            {loading ? "Finding Buyers..." : "Find Matching Buyers"}
          </button>
        </div>
      </div>

      {/* Results */}
      {showResults && (
        <>
          {/* Result Header */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-indigo-950">
                Potential Buyers
              </h2>

              <p className="mt-1 text-sm text-stone-500">
                Matching businesses for{" "}
                <span className="font-medium text-stone-700">
                  {selectedProduct}
                </span>
              </p>
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />

              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search buyers..."
                className="w-full rounded-xl border border-stone-200 bg-white py-2.5 pl-10 pr-4 text-sm text-stone-900 outline-none placeholder:text-stone-700 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
              />
            </div>
          </div>

          {/* Buyer Cards */}
          <div className="grid gap-5 lg:grid-cols-2">
            {aiMatches.map((match) => {
  const buyer = buyers.find((item) => item.name === match.name);

  if (!buyer) return null;

  return (
    <BuyerCard
      key={buyer.id}
      buyer={{
        ...buyer,
        match: match.match,
        aiReason: match.reason,
      }}
    />
  );
})}
          </div>

          {filteredBuyers.length === 0 && (
            <div className="rounded-2xl border border-stone-200 bg-white p-10 text-center">
              <Users className="mx-auto h-10 w-10 text-stone-300" />

              <p className="mt-3 font-medium text-stone-700">
                No buyers found
              </p>

              <p className="mt-1 text-sm text-stone-500">
                Try another search term.
              </p>
            </div>
          )}
        </>
      )}

      {/* Empty state */}
      {!showResults && (
        <div className="rounded-2xl border border-dashed border-stone-300 bg-stone-50 p-10 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-900">
            <Sparkles className="h-6 w-6" />
          </div>

          <h2 className="mt-4 font-semibold text-indigo-950">
            Find the right buyers
          </h2>

          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-stone-500">
            Select a product above and WeavePilot will show businesses that
            are a strong potential match.
          </p>
        </div>
      )}

      {/* AI Explanation */}
      <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-6">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-950 text-amber-400">
            <Sparkles className="h-5 w-5" />
          </div>

          <div>
            <h3 className="font-semibold text-indigo-950">
              How Buyer Matching works
            </h3>

            <p className="mt-1 max-w-3xl text-sm leading-relaxed text-stone-600">
              WeavePilot compares your product category, style and target
              market with buyer profiles to identify businesses that are most
              likely to be interested in your products.
            </p>

            <p className="mt-3 text-xs text-stone-500">
              Current version uses a prototype matching dataset. Real buyer
              data and AI-powered matching will be connected later.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function BuyerCard({ buyer }: { buyer: Buyer }) {
  return (
    <div className="group rounded-2xl border border-stone-200 bg-white p-6 shadow-sm transition hover:border-indigo-200 hover:shadow-md">
      {/* Top */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-stone-100 text-indigo-900">
            <Building2 className="h-5 w-5" />
          </div>

          <div>
            <h3 className="font-semibold text-indigo-950">
              {buyer.name}
            </h3>

            <p className="mt-1 text-xs text-stone-500">
              {buyer.type}
            </p>
          </div>
        </div>

        {/* Match Score */}
        <div className="rounded-xl bg-emerald-50 px-3 py-2 text-center">
          <p className="text-lg font-bold text-emerald-700">
            {buyer.match}%
          </p>

          <p className="text-[10px] font-medium uppercase tracking-wide text-emerald-600">
            Match
          </p>
        </div>
      </div>

      {/* Location */}
      <div className="mt-5 flex items-center gap-2 text-sm text-stone-500">
        <MapPin className="h-4 w-4" />
        {buyer.location}
      </div>

      {/* Description */}
      <p className="mt-4 text-sm leading-relaxed text-stone-600">
        {buyer.description}
      </p>

      {buyer.aiReason && (
  <div className="mt-4 rounded-xl bg-indigo-50 p-3">
    <div className="flex items-center gap-2">
      <Sparkles className="h-4 w-4 text-indigo-700" />

      <span className="text-xs font-semibold text-indigo-950">
        Why this is a good match
      </span>
    </div>

    <p className="mt-1 text-sm text-indigo-900">
      {buyer.aiReason}
    </p>
  </div>
)}

      {/* Interested in */}
      <div className="mt-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-stone-400">
          Interested In
        </p>

        <div className="mt-2 flex flex-wrap gap-2">
          {buyer.interestedIn.map((item) => (
            <span
              key={item}
              className="rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-xs font-medium text-stone-600"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="mt-6 flex gap-3">
        <button className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-900">
          View Buyer
          <ArrowRight className="h-4 w-4" />
        </button>

        <button className="flex items-center justify-center gap-2 rounded-xl border border-stone-200 px-4 py-2.5 text-sm font-semibold text-stone-700 transition hover:bg-stone-50">
          <MessageCircle className="h-4 w-4" />
          Contact
        </button>
      </div>
    </div>
  );
}