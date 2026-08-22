"use client";

import {
  Copy,
  FileText,
  Sparkles,
  Check,
  WandSparkles,
} from "lucide-react";
import { useState } from "react";
const demoDescriptions: Record<string, string> = {
  saree:
    "Discover timeless Indian craftsmanship with this elegant Banarasi Silk Saree. Handwoven with traditional artistry, its rich silk texture and intricate detailing make it a beautiful choice for weddings, festive celebrations and special occasions. Designed for those who appreciate authentic craftsmanship, this saree brings together heritage, elegance and contemporary style.",

  textile:
    "Experience the beauty of traditional Indian craftsmanship with this thoughtfully crafted textile piece. Made with quality materials and careful attention to detail, it combines comfort, character and timeless design. Perfect for everyday styling, festive occasions or thoughtful gifting.",

  jewellery:
    "Add a touch of handcrafted elegance to your collection with this beautifully designed artisan jewellery piece. Created with attention to detail and inspired by Indian craftsmanship, it brings together traditional character and modern styling. A perfect choice for festive occasions, celebrations and everyday statement looks.",

  pottery:
    "Bring authentic handcrafted character to your space with this artisan pottery piece. Carefully shaped and finished by hand, it celebrates the beauty of traditional craftsmanship while fitting naturally into contemporary homes. Perfect for décor, gifting or adding a unique handmade touch to your surroundings.",

  general:
    "Bring home the beauty of authentic Indian craftsmanship with this carefully handcrafted product. Made with attention to detail and inspired by traditional artisan techniques, it combines quality, character and timeless appeal. Perfect for customers who value unique handmade products and meaningful craftsmanship.",
};

export default function DescriptionsPage() {
  const [productName, setProductName] = useState("");
  const [material, setMaterial] = useState("");
  const [craft, setCraft] = useState("");
  const [targetCustomer, setTargetCustomer] = useState("");
  const [language, setLanguage] = useState("English");
  const [description, setDescription] = useState("");
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);

  async function generateDescription() {
  if (!productName.trim()) {
    return;
  }
   setLoading(true);
  setDescription("");
  setCopied(false);

  try {
    const response = await fetch("/api/ai", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        productName,
        material,
        craft,
        targetCustomer,
        language,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Something went wrong.");
    }

    setDescription(data.description);
  } catch (error) {
    console.error(error);

    setDescription(
      "Sorry, we could not generate the description right now. Please try again."
    );
  }
  finally{
     setLoading(false);
  }
}
  
  async function copyDescription() {
    if (!description) return;

    await navigator.clipboard.writeText(description);

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-950 text-amber-400">
            <WandSparkles className="h-5 w-5" />
          </div>

          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-indigo-950 sm:text-3xl">
              AI Product Description
            </h1>

            <p className="mt-1 text-sm text-stone-500">
              Turn simple product details into a polished product listing.
            </p>
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Form */}
        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-indigo-900" />

            <h2 className="font-semibold text-indigo-950">
              Product Information
            </h2>
          </div>

          <p className="mt-1 text-sm text-stone-500">
            Give WeavePilot a few details about your product.
          </p>

          <div className="mt-6 space-y-4">
            {/* Product */}
            <Input
              label="Product Name"
              placeholder="e.g. Banarasi Silk Saree"
              value={productName}
              onChange={setProductName}
            />

            {/* Material */}
            <Input
              label="Material"
              placeholder="e.g. Pure Silk"
              value={material}
              onChange={setMaterial}
            />

            {/* Craft */}
            <Input
              label="Craft / Style"
              placeholder="e.g. Traditional Banarasi weaving"
              value={craft}
              onChange={setCraft}
            />

            {/* Target Customer */}
            <Input
              label="Target Customer"
              placeholder="e.g. Wedding and festive wear customers"
              value={targetCustomer}
              onChange={setTargetCustomer}
            />

            {/* Language */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-stone-700">
                Language
              </label>

              <select
                value={language}
                onChange={(event) => setLanguage(event.target.value)}
                className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2.5 text-sm text-stone-900 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
              >
                <option>English</option>
                <option>Hindi</option>
                <option>Hinglish</option>
              </select>
            </div>

            {/* Generate */}
           <button
  onClick={generateDescription}
  disabled={loading}
  className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-900 disabled:cursor-not-allowed disabled:opacity-60"
>
  <Sparkles className="h-4 w-4 text-amber-400" />

  {loading ? "Generating..." : "Generate Description"}
</button>
          </div>
        </div>

        {/* Result */}
        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
          {!description ? (
            <EmptyState />
          ) : (
            <div>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-amber-500" />

                    <h2 className="font-semibold text-indigo-950">
                      Generated Description
                    </h2>
                  </div>

                  <p className="mt-1 text-sm text-stone-500">
                    Ready to use in your product listing.
                  </p>
                </div>

                <button
                  onClick={copyDescription}
                  className="inline-flex items-center gap-2 rounded-xl border border-stone-200 px-3 py-2 text-xs font-semibold text-stone-700 transition hover:bg-stone-50"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="mt-6 rounded-2xl border border-stone-200 bg-stone-50 p-5">
                <h3 className="font-serif text-xl font-semibold text-indigo-950">
                  {productName}
                </h3>

                <p className="mt-4 whitespace-pre-line text-sm leading-7 text-stone-600">
                  {description}
                </p>
              </div>

              <div className="mt-4 flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3">
                <Sparkles className="h-4 w-4 shrink-0 text-amber-600" />

                <p className="text-xs leading-relaxed text-stone-600">
                  Generated using your product details and WeavePilot's
                  product-writing engine.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Explanation */}
      <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-6">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-950 text-amber-400">
            <Sparkles className="h-5 w-5" />
          </div>

          <div>
            <h3 className="font-semibold text-indigo-950">
              Why this matters for artisans
            </h3>

            <p className="mt-1 max-w-3xl text-sm leading-relaxed text-stone-600">
              Many artisans know how to make exceptional products but may not
              have the time or expertise to create polished online listings.
              WeavePilot turns simple product information into buyer-friendly
              descriptions.
            </p>

            <p className="mt-3 text-xs text-stone-500">
              Current version uses a prototype generation engine. Live AI
              generation will be connected during the AI integration stage.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex min-h-[500px] flex-col items-center justify-center text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-900">
        <FileText className="h-7 w-7" />
      </div>

      <h2 className="mt-5 text-xl font-semibold text-indigo-950">
        Your description will appear here
      </h2>

      <p className="mt-2 max-w-sm text-sm leading-relaxed text-stone-500">
        Add a few details about your product and let WeavePilot create a
        polished listing for you.
      </p>
    </div>
  );
}

function Input({
  label,
  placeholder,
  value,
  onChange,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-stone-700">
        {label}
      </span>

      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2.5 text-sm text-stone-900 outline-none placeholder:text-stone-700 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
      />
    </label>
  );
}