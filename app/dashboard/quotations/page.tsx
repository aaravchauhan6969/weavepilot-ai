"use client";

import {
  FileText,
  Sparkles,
  Plus,
  Trash2,
  Download,
  IndianRupee,
  User,
  Building2,
  CheckCircle2,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

type QuoteItem = {
  id: number;
  product: string;
  quantity: number;
  price: number;
};

export default function QuotationsPage() {
  const searchParams = useSearchParams();

  const [artisanName, setArtisanName] = useState("");
  const [buyerName, setBuyerName] = useState("");
  const [buyerCompany, setBuyerCompany] = useState("");
  const [buyerEmail, setBuyerEmail] = useState("");

  const [items, setItems] = useState<QuoteItem[]>([
    {
      id: 1,
      product: "Banarasi Silk Saree",
      quantity: 1,
      price: 6499,
    },
  ]);

  const [generated, setGenerated] = useState(false);

  // =====================================================
  // AI QUOTATION DATA FROM URL
  // =====================================================

  useEffect(() => {
    const product = searchParams.get("product");
    const quantity = searchParams.get("quantity");
    const price = searchParams.get("price");
    const buyer = searchParams.get("buyer");
    const company = searchParams.get("company");
    const email = searchParams.get("email");

    const hasAIData =
      product || quantity || price || buyer || company || email;

    if (!hasAIData) return;

    setItems([
      {
        id: 1,
        product: product || "",
        quantity: Number(quantity) || 1,
        price: Number(price) || 0,
      },
    ]);

    if (buyer) {
      setBuyerName(buyer);
    }

    if (company) {
      setBuyerCompany(company);
    }

    if (email) {
      setBuyerEmail(email);
    }

    setGenerated(false);
  }, [searchParams]);

  // =====================================================
  // ADD PRODUCT
  // =====================================================

  function addItem() {
    setItems([
      ...items,
      {
        id: Date.now(),
        product: "",
        quantity: 1,
        price: 0,
      },
    ]);
  }

  // =====================================================
  // REMOVE PRODUCT
  // =====================================================

  function removeItem(id: number) {
    if (items.length === 1) return;

    setItems(items.filter((item) => item.id !== id));
  }

  // =====================================================
  // UPDATE PRODUCT
  // =====================================================

  function updateItem(
    id: number,
    field: keyof QuoteItem,
    value: string | number
  ) {
    setItems(
      items.map((item) =>
        item.id === id
          ? {
              ...item,
              [field]: value,
            }
          : item
      )
    );
  }

  // =====================================================
  // GENERATE QUOTATION
  // =====================================================

  function generateQuotation() {
    setGenerated(true);
  }

  const subtotal = items.reduce(
    (total, item) => total + item.quantity * item.price,
    0
  );

  const gst = subtotal * 0.05;
  const grandTotal = subtotal + gst;

  return (
    <div className="space-y-6">
      {/* Header */}

      <div>
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-950 text-amber-400">
            <FileText className="h-5 w-5" />
          </div>

          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-indigo-950 sm:text-3xl">
              Quotation Generator
            </h1>

            <p className="mt-1 text-sm text-stone-500">
              Create professional quotations for your buyers in seconds.
            </p>
          </div>
        </div>
      </div>

      {/* AI PREFILL NOTICE */}

      {searchParams.get("product") && (
        <div className="flex items-start gap-3 rounded-2xl border border-indigo-200 bg-indigo-50 p-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-950 text-amber-400">
            <Sparkles className="h-4 w-4" />
          </div>

          <div>
            <p className="text-sm font-semibold text-indigo-950">
              AI quotation data loaded
            </p>

            <p className="mt-1 text-xs leading-relaxed text-indigo-700">
              WeavePilot has pre-filled the quotation using the information
              provided by the AI assistant. Review the details before sharing.
            </p>
          </div>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        {/* =====================================================
            LEFT SIDE
        ===================================================== */}

        <div className="space-y-6">
          {/* Artisan */}

          <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2">
              <User className="h-5 w-5 text-indigo-900" />

              <h2 className="font-semibold text-indigo-950">
                Your Details
              </h2>
            </div>

            <div className="mt-5">
              <Input
                label="Artisan / Business Name"
                placeholder="e.g. Aarav Handloom"
                value={artisanName}
                onChange={setArtisanName}
              />
            </div>
          </div>

          {/* Buyer */}

          <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-indigo-900" />

              <h2 className="font-semibold text-indigo-950">
                Buyer Details
              </h2>
            </div>

            <div className="mt-5 space-y-4">
              <Input
                label="Buyer Name"
                placeholder="e.g. Rahul Sharma"
                value={buyerName}
                onChange={setBuyerName}
              />

              <Input
                label="Company / Business"
                placeholder="e.g. Rangoli Boutique"
                value={buyerCompany}
                onChange={setBuyerCompany}
              />

              <Input
                label="Email"
                placeholder="buyer@example.com"
                value={buyerEmail}
                onChange={setBuyerEmail}
                type="email"
              />
            </div>
          </div>

          {/* Products */}

          <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-semibold text-indigo-950">
                  Products
                </h2>

                <p className="mt-1 text-xs text-stone-500">
                  Add products and their selling prices.
                </p>
              </div>

              <button
                onClick={addItem}
                className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 px-3 py-2 text-xs font-semibold text-stone-700 transition hover:bg-stone-50"
              >
                <Plus className="h-4 w-4" />
                Add Product
              </button>
            </div>

            <div className="mt-5 space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-stone-200 bg-stone-50 p-4"
                >
                  <div className="grid gap-3 sm:grid-cols-[1fr_100px_130px_auto] sm:items-end">
                    <Input
                      label="Product"
                      placeholder="Product name"
                      value={item.product}
                      onChange={(value) =>
                        updateItem(item.id, "product", value)
                      }
                    />

                    <Input
                      label="Qty"
                      type="number"
                      placeholder="1"
                      value={String(item.quantity)}
                      onChange={(value) =>
                        updateItem(
                          item.id,
                          "quantity",
                          Number(value) || 0
                        )
                      }
                    />

                    <Input
                      label="Price"
                      type="number"
                      placeholder="0"
                      value={String(item.price)}
                      onChange={(value) =>
                        updateItem(
                          item.id,
                          "price",
                          Number(value) || 0
                        )
                      }
                    />

                    <button
                      onClick={() => removeItem(item.id)}
                      disabled={items.length === 1}
                      className="flex h-10 items-center justify-center rounded-xl border border-stone-200 px-3 text-stone-400 transition hover:bg-red-50 hover:text-red-500 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-3 text-right text-sm font-semibold text-indigo-950">
                    ₹
                    {(item.quantity * item.price).toLocaleString(
                      "en-IN"
                    )}
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={generateQuotation}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-900"
            >
              <Sparkles className="h-4 w-4 text-amber-400" />
              Generate Quotation
            </button>
          </div>
        </div>

        {/* =====================================================
            RIGHT SIDE
        ===================================================== */}

        <div className="lg:sticky lg:top-24 lg:self-start">
          {!generated ? (
            <EmptyQuotation />
          ) : (
            <QuotationPreview
              artisanName={artisanName}
              buyerName={buyerName}
              buyerCompany={buyerCompany}
              buyerEmail={buyerEmail}
              items={items}
              subtotal={subtotal}
              gst={gst}
              grandTotal={grandTotal}
            />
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
              Why Quotations Matter
            </h3>

            <p className="mt-1 max-w-3xl text-sm leading-relaxed text-stone-600">
              Artisans can turn a buyer conversation into a professional
              business quotation without manually preparing documents or
              calculating totals.
            </p>

            <p className="mt-3 text-xs text-stone-500">
              This prototype calculates a 5% GST estimate. Tax rules can be
              configured later according to the artisan&apos;s actual
              business requirements.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// =====================================================
// QUOTATION PREVIEW
// =====================================================

function QuotationPreview({
  artisanName,
  buyerName,
  buyerCompany,
  buyerEmail,
  items,
  subtotal,
  gst,
  grandTotal,
}: {
  artisanName: string;
  buyerName: string;
  buyerCompany: string;
  buyerEmail: string;
  items: QuoteItem[];
  subtotal: number;
  gst: number;
  grandTotal: number;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
      {/* Top */}

      <div className="border-b border-stone-200 bg-indigo-950 p-6 text-white">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-indigo-200">
              WeavePilot AI
            </p>

            <h2 className="mt-2 text-2xl font-semibold">
              QUOTATION
            </h2>
          </div>

          <div className="rounded-xl bg-white/10 px-3 py-2 text-right">
            <p className="text-[10px] uppercase tracking-wide text-indigo-200">
              Quote
            </p>

            <p className="mt-1 text-sm font-semibold">
              WP-{Date.now().toString().slice(-6)}
            </p>
          </div>
        </div>
      </div>

      {/* Details */}

      <div className="p-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-stone-400">
              From
            </p>

            <p className="mt-2 font-semibold text-indigo-950">
              {artisanName || "Your Business"}
            </p>

            <p className="mt-1 text-sm text-stone-500">
              Artisan / Seller
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-stone-400">
              To
            </p>

            <p className="mt-2 font-semibold text-indigo-950">
              {buyerName || "Buyer Name"}
            </p>

            <p className="text-sm text-stone-500">
              {buyerCompany || "Buyer Company"}
            </p>

            {buyerEmail && (
              <p className="mt-1 text-xs text-stone-400">
                {buyerEmail}
              </p>
            )}
          </div>
        </div>

        {/* Items */}

        <div className="mt-8 overflow-hidden rounded-xl border border-stone-200">
          <div className="grid grid-cols-[1fr_60px_100px] bg-stone-50 px-4 py-3 text-xs font-semibold uppercase tracking-wide text-stone-500">
            <span>Product</span>

            <span className="text-center">Qty</span>

            <span className="text-right">Amount</span>
          </div>

          {items.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-[1fr_60px_100px] border-t border-stone-200 px-4 py-4 text-sm"
            >
              <span className="font-medium text-stone-800">
                {item.product || "Product"}
              </span>

              <span className="text-center text-stone-500">
                {item.quantity}
              </span>

              <span className="text-right font-medium text-stone-800">
                ₹
                {(item.quantity * item.price).toLocaleString(
                  "en-IN"
                )}
              </span>
            </div>
          ))}
        </div>

        {/* Totals */}

        <div className="mt-6 ml-auto max-w-xs space-y-3">
          <div className="flex justify-between text-sm text-stone-500">
            <span>Subtotal</span>

            <span>
              ₹{subtotal.toLocaleString("en-IN")}
            </span>
          </div>

          <div className="flex justify-between text-sm text-stone-500">
            <span>GST (5%)</span>

            <span>
              ₹
              {gst.toLocaleString("en-IN", {
                maximumFractionDigits: 0,
              })}
            </span>
          </div>

          <div className="flex items-center justify-between border-t border-stone-200 pt-3">
            <span className="font-semibold text-indigo-950">
              Total
            </span>

            <span className="flex items-center text-lg font-bold text-indigo-950">
              <IndianRupee className="h-4 w-4" />

              {grandTotal.toLocaleString("en-IN", {
                maximumFractionDigits: 0,
              })}
            </span>
          </div>
        </div>

        {/* Status */}

        <div className="mt-8 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />

          <p className="text-xs font-medium text-emerald-700">
            Quotation ready to share with buyer
          </p>
        </div>

        {/* Download */}

        <button
          onClick={() => window.print()}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-stone-200 px-4 py-3 text-sm font-semibold text-stone-700 transition hover:bg-stone-50"
        >
          <Download className="h-4 w-4" />
          Print / Save as PDF
        </button>
      </div>
    </div>
  );
}

// =====================================================
// EMPTY QUOTATION
// =====================================================

function EmptyQuotation() {
  return (
    <div className="flex min-h-[650px] flex-col items-center justify-center rounded-2xl border border-dashed border-stone-300 bg-stone-50 p-10 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-900">
        <FileText className="h-7 w-7" />
      </div>

      <h2 className="mt-5 text-xl font-semibold text-indigo-950">
        Your quotation will appear here
      </h2>

      <p className="mt-2 max-w-sm text-sm leading-relaxed text-stone-500">
        Add your details, buyer information and products to generate
        a professional quotation.
      </p>
    </div>
  );
}

// =====================================================
// INPUT
// =====================================================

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