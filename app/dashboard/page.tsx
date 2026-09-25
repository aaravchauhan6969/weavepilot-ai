"use client";

import { useRef, useState } from "react";
import Link from "next/link";

import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Camera,
  CheckCircle2,
  ChevronRight,
  IndianRupee,
  Mic,
  Package,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  Store,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const salesData = [
  { day: "Mon", sales: 12500 },
  { day: "Tue", sales: 18200 },
  { day: "Wed", sales: 14800 },
  { day: "Thu", sales: 21400 },
  { day: "Fri", sales: 19700 },
  { day: "Sat", sales: 24600 },
  { day: "Sun", sales: 28300 },
];

const stats = [
  {
    label: "Revenue",
    value: "₹1,24,500",
    change: "+12.5%",
    icon: IndianRupee,
    detail: "vs last month",
  },
  {
    label: "Orders",
    value: "78",
    change: "+8.2%",
    icon: ShoppingBag,
    detail: "12 this week",
  },
  {
    label: "Catalogue",
    value: "146",
    change: "+5",
    icon: Package,
    detail: "active products",
  },
  {
    label: "Buyers",
    value: "32",
    change: "+4",
    icon: Users,
    detail: "active this month",
  },
];

const buyers = [
  {
    name: "Rangoli Boutique",
    location: "New Delhi",
    category: "Silk Sarees",
    match: 94,
    status: "High match",
  },
  {
    name: "Heritage Exports",
    location: "Jaipur",
    category: "Handloom",
    match: 89,
    status: "Strong match",
  },
  {
    name: "Kala Collective",
    location: "Mumbai",
    category: "Sarees",
    match: 86,
    status: "Strong match",
  },
];

const products = [
  {
    name: "Banarasi Silk Saree",
    category: "Silk · Saree",
    price: "₹5,999",
    stock: 12,
    trend: "+23%",
    status: "Healthy",
    demand: "High demand",
    width: "78%",
  },
  {
    name: "Cotton Dupatta",
    category: "Cotton · Dupatta",
    price: "₹1,299",
    stock: 25,
    trend: "+12%",
    status: "Healthy",
    demand: "Steady demand",
    width: "58%",
  },
  {
    name: "Linen Dupatta",
    category: "Linen · Dupatta",
    price: "₹1,499",
    stock: 8,
    trend: "+18%",
    status: "Low stock",
    demand: "Rising demand",
    width: "86%",
  },
];

export default function DashboardPage() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [analyzingImage, setAnalyzingImage] = useState(false);
  const [imageAnalysis, setImageAnalysis] = useState<any>(null);
  const [imageError, setImageError] = useState("");

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleImageSelect = (file: File) => {
    if (!file.type.startsWith("image/")) {
      setImageError("Please select an image file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setImageError("Image size should be less than 5MB.");
      return;
    }

    setImageError("");
    setImageAnalysis(null);
    setSelectedImage(file);

    const previewUrl = URL.createObjectURL(file);
    setImagePreview(previewUrl);
  };

  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (file) {
      handleImageSelect(file);
    }
  };

  const analyzeImage = async () => {
    if (!selectedImage) return;

    try {
      setAnalyzingImage(true);
      setImageError("");

      const reader = new FileReader();

      reader.onloadend = async () => {
        try {
          const base64 = reader.result?.toString().split(",")[1];

          if (!base64) {
            throw new Error("Could not read image.");
          }

          const response = await fetch("/api/ai", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              mode: "image-analysis",
              image: base64,
            }),
          });

          const data = await response.json();

          if (!response.ok) {
            throw new Error(
              data.error || "Failed to analyze image."
            );
          }

          setImageAnalysis(data.analysis);
        } catch (error) {
          console.error(error);
          setImageError(
            "We couldn't analyze the image. Please try again."
          );
        } finally {
          setAnalyzingImage(false);
        }
      };

      reader.readAsDataURL(selectedImage);
    } catch (error) {
      console.error(error);
      setAnalyzingImage(false);
      setImageError("Something went wrong while uploading.");
    }
  };

  const removeImage = () => {
    setSelectedImage(null);
    setImagePreview(null);
    setImageAnalysis(null);
    setImageError("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const showImageAnalyzer = selectedImage && imagePreview;

  return (
    <>
      {showImageAnalyzer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#211d2b]/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-2xl overflow-hidden rounded-[28px] border border-white/20 bg-[#faf9f6] shadow-[0_30px_100px_rgba(33,29,43,0.3)]">
            <div className="flex items-center justify-between border-b border-[#e8e3db] px-5 py-4 sm:px-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eeeaff]">
                  <Sparkles className="h-4 w-4 text-[#6657b9]" />
                </div>

                <div>
                  <p className="text-sm font-bold text-[#302b38]">
                    Analyze with WeavePilot
                  </p>

                  <p className="text-[9px] text-[#99939d]">
                    Turn your product photo into useful catalogue details
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={removeImage}
                className="flex h-9 w-9 items-center justify-center rounded-xl text-[#918b95] transition hover:bg-[#eeeae4] hover:text-[#302b38]"
                aria-label="Close image analyzer"
              >
                ✕
              </button>
            </div>

            <div className="p-5 sm:p-6">
              <div className="grid gap-5 md:grid-cols-[0.85fr_1.15fr]">
                <div className="overflow-hidden rounded-[22px] border border-[#e4dfd8] bg-[#f1eee8]">
                  <div className="aspect-square w-full">
                    <img
                      src={imagePreview}
                      alt="Selected product"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                <div className="flex flex-col justify-center">
                  {!imageAnalysis ? (
                    <>
                      <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#918b95]">
                        AI product vision
                      </p>

                      <h3 className="mt-2 text-xl font-bold tracking-[-0.04em] text-[#302b38]">
                        Let WeavePilot understand your product.
                      </h3>

                      <p className="mt-3 text-[11px] leading-5 text-[#8d858c]">
                        We&apos;ll analyze visible details such as product
                        type, colours, pattern, likely material and craft style.
                      </p>

                      <div className="mt-5 space-y-2">
                        <div className="flex items-center gap-3 rounded-xl bg-white p-3">
                          <span className="text-sm">🧵</span>
                          <span className="text-[10px] font-semibold text-[#625c68]">
                            Product & craft identification
                          </span>
                        </div>

                        <div className="flex items-center gap-3 rounded-xl bg-white p-3">
                          <span className="text-sm">🎨</span>
                          <span className="text-[10px] font-semibold text-[#625c68]">
                            Colours & visible patterns
                          </span>
                        </div>

                        <div className="flex items-center gap-3 rounded-xl bg-white p-3">
                          <span className="text-sm">✍️</span>
                          <span className="text-[10px] font-semibold text-[#625c68]">
                            Marketplace-ready description
                          </span>
                        </div>
                      </div>

                      {imageError && (
                        <div className="mt-4 rounded-xl border border-[#f1d5ca] bg-[#fff3ee] px-3 py-2.5 text-[10px] font-medium text-[#b9694c]">
                          {imageError}
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={analyzeImage}
                        disabled={analyzingImage}
                        className="mt-5 flex h-12 items-center justify-center gap-2 rounded-xl bg-[#6657b9] text-xs font-bold text-white shadow-[0_10px_25px_rgba(102,87,185,0.25)] transition hover:-translate-y-0.5 hover:bg-[#5749a7] disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {analyzingImage ? (
                          <>
                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                            WeavePilot is analyzing...
                          </>
                        ) : (
                          <>
                            <Sparkles className="h-4 w-4" />
                            Analyze with WeavePilot
                          </>
                        )}
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#918b95]">
                            AI analysis complete
                          </p>

                          <h3 className="mt-1.5 text-xl font-bold tracking-[-0.04em] text-[#302b38]">
                            {imageAnalysis.productName}
                          </h3>
                        </div>

                        <div className="rounded-full bg-[#edf7f1] px-2.5 py-1.5 text-[9px] font-bold text-[#4d8065]">
                          {imageAnalysis.confidence}% confidence
                        </div>
                      </div>

                      <div className="mt-5 grid grid-cols-2 gap-2">
                        <div className="rounded-xl bg-white p-3">
                          <p className="text-[8px] uppercase tracking-wider text-[#aaa4ad]">
                            Category
                          </p>

                          <p className="mt-1 text-[10px] font-bold text-[#39333f]">
                            {imageAnalysis.category}
                          </p>
                        </div>

                        <div className="rounded-xl bg-white p-3">
                          <p className="text-[8px] uppercase tracking-wider text-[#aaa4ad]">
                            Material
                          </p>

                          <p className="mt-1 text-[10px] font-bold text-[#39333f]">
                            {imageAnalysis.material}
                          </p>
                        </div>

                        <div className="rounded-xl bg-white p-3">
                          <p className="text-[8px] uppercase tracking-wider text-[#aaa4ad]">
                            Craft
                          </p>

                          <p className="mt-1 text-[10px] font-bold text-[#39333f]">
                            {imageAnalysis.craft}
                          </p>
                        </div>

                        <div className="rounded-xl bg-white p-3">
                          <p className="text-[8px] uppercase tracking-wider text-[#aaa4ad]">
                            Pattern
                          </p>

                          <p className="mt-1 text-[10px] font-bold text-[#39333f]">
                            {imageAnalysis.pattern}
                          </p>
                        </div>
                      </div>

                      <div className="mt-3 rounded-xl bg-white p-3">
                        <p className="text-[8px] uppercase tracking-wider text-[#aaa4ad]">
                          Colours
                        </p>

                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {imageAnalysis.colors?.map(
                            (color: string) => (
                              <span
                                key={color}
                                className="rounded-full bg-[#f3f0ff] px-2.5 py-1 text-[9px] font-semibold text-[#6657b9]"
                              >
                                {color}
                              </span>
                            )
                          )}
                        </div>
                      </div>

                      <div className="mt-3 rounded-xl bg-white p-3">
                        <p className="text-[8px] uppercase tracking-wider text-[#aaa4ad]">
                          AI description
                        </p>

                        <p className="mt-2 text-[10px] leading-5 text-[#716b75]">
                          {imageAnalysis.description}
                        </p>
                      </div>

                      <div className="mt-4 flex gap-2">
                        <button
                          type="button"
                          onClick={removeImage}
                          className="flex h-10 flex-1 items-center justify-center rounded-xl border border-[#e4dfd8] bg-white text-[10px] font-bold text-[#77717d] transition hover:bg-[#f4f1eb]"
                        >
                          Use another photo
                        </button>

                        <Link
                          href="/dashboard/products"
                          className="flex h-10 flex-1 items-center justify-center gap-1 rounded-xl bg-[#292331] text-[10px] font-bold text-white transition hover:bg-[#393140]"
                        >
                          Use these details
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="mx-auto w-full max-w-[1480px] pb-16">
        <header className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#72947d] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#72947d]" />
              </span>

              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#918b95]">
                Monday · Business overview
              </span>
            </div>

            <h1 className="text-[32px] font-bold tracking-[-0.055em] text-[#292331] sm:text-[38px]">
              Good morning, Meera
              <span className="ml-2">👋</span>
            </h1>

            <p className="mt-2 text-sm text-[#817b86]">
              Here&apos;s what&apos;s happening across your business today.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              className="group flex h-11 items-center gap-2 rounded-xl border border-[#e4dfd8] bg-white px-4 text-xs font-semibold text-[#77717d] shadow-[0_4px_16px_rgba(41,35,49,0.03)] transition hover:border-[#d7d0e9] hover:bg-[#faf8f4]"
              aria-label="Search dashboard"
            >
              <Search className="h-4 w-4 transition group-hover:text-[#6657b9]" />

              <span className="hidden sm:inline">Search</span>

              <span className="hidden rounded-md bg-[#f3f0eb] px-1.5 py-0.5 text-[9px] text-[#99939d] sm:inline">
                ⌘ K
              </span>
            </button>

            <Link
              href="/dashboard/products"
              className="flex h-11 items-center gap-2 rounded-xl bg-[#292331] px-4 text-xs font-bold text-white shadow-[0_8px_22px_rgba(41,35,49,0.12)] transition hover:-translate-y-0.5 hover:bg-[#393140]"
            >
              <Plus className="h-4 w-4" />
              Add product
            </Link>
          </div>
        </header>

        <section className="relative mb-8 overflow-hidden rounded-[32px] bg-[#292331] shadow-[0_28px_70px_rgba(41,35,49,0.18)]">
          <div className="pointer-events-none absolute -right-24 -top-28 h-[430px] w-[430px] rounded-full bg-[#7565c7]/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-44 left-[28%] h-[350px] w-[350px] rounded-full bg-[#c9795a]/15 blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 right-[35%] h-40 w-40 rounded-full bg-[#d6a85f]/10 blur-3xl" />

          <div className="relative grid lg:grid-cols-[0.92fr_1.08fr]">
            <div className="flex flex-col justify-center p-7 sm:p-9 lg:p-11">
              <div className="flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.07] px-3.5 py-2 backdrop-blur">
                <Sparkles className="h-3.5 w-3.5 text-[#d6a85f]" />

                <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#ddd8e2]">
                  WeavePilot Copilot
                </span>

                <span className="ml-1 h-1.5 w-1.5 rounded-full bg-[#72947d]" />
              </div>

              <h2 className="mt-6 max-w-[500px] text-[31px] font-bold leading-[1.04] tracking-[-0.055em] text-white sm:text-[43px]">
                Your business.
                <span className="block text-[#bcb2ff]">
                  One conversation away.
                </span>
              </h2>

              <p className="mt-5 max-w-[455px] text-[13px] leading-6 text-[#b9b3bf]">
                Ask about pricing, buyers, inventory or sales.
                Show WeavePilot a product and let AI turn it
                into something you can sell.
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                <span className="rounded-full border border-white/5 bg-white/[0.07] px-3.5 py-2 text-[10px] text-[#d1ccd5]">
                  🎙️ Speak naturally
                </span>

                <span className="rounded-full border border-white/5 bg-white/[0.07] px-3.5 py-2 text-[10px] text-[#d1ccd5]">
                  📸 Show a product
                </span>

                <span className="rounded-full border border-white/5 bg-white/[0.07] px-3.5 py-2 text-[10px] text-[#d1ccd5]">
                  🌐 Hindi & English
                </span>
              </div>

              <div className="mt-8 flex items-center gap-2 text-[9px] text-[#898390]">
                <Zap className="h-3 w-3 text-[#d6a85f]" />
                AI-powered business decisions, instantly
              </div>
            </div>

            <div className="p-4 sm:p-6 lg:p-7">
              <div className="rounded-[27px] border border-white/10 bg-white/[0.07] p-2 backdrop-blur-xl">
                <div className="rounded-[22px] bg-[#faf9f6] p-5 shadow-[0_20px_50px_rgba(0,0,0,0.12)] sm:p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#eeeaff]">
                        <Sparkles className="h-4 w-4 text-[#6657b9]" />
                      </div>

                      <div>
                        <p className="text-xs font-bold text-[#302b38]">
                          Ask WeavePilot
                        </p>

                        <p className="mt-0.5 text-[9px] text-[#aaa4ad]">
                          Your AI business assistant
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 rounded-full bg-[#edf7f1] px-2.5 py-1.5 text-[9px] font-bold text-[#4d8065]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#72947d]" />
                      Online
                    </div>
                  </div>

                  <div className="mt-6 rounded-[19px] border border-[#e6e1da] bg-white p-5 shadow-[0_6px_20px_rgba(41,35,49,0.03)]">
                    <div className="flex items-center justify-between">
                      <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-[#aaa4ad]">
                        Try asking
                      </p>

                      <span className="rounded-full bg-[#f3f0ff] px-2 py-1 text-[8px] font-semibold text-[#6657b9]">
                        AI suggestion
                      </span>
                    </div>

                    <p className="mt-3 text-[15px] font-semibold leading-6 text-[#423c48]">
                      &quot;Which products should I make more of this week?&quot;
                    </p>
                  </div>

                  <div className="mt-3 grid grid-cols-[1fr_50px] gap-2">
                    <Link
                      href="/dashboard/ai-sales"
                      className="group flex h-12 items-center justify-center gap-2 rounded-xl bg-[#6657b9] text-xs font-bold text-white shadow-[0_10px_25px_rgba(102,87,185,0.28)] transition hover:-translate-y-0.5 hover:bg-[#5749a7]"
                    >
                      <Mic className="h-4 w-4 transition group-hover:scale-110" />
                      Talk to WeavePilot
                    </Link>

                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />

                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="group flex h-12 items-center justify-center rounded-xl border border-[#e4dfd8] bg-[#faf9f6] text-[#6657b9] transition hover:border-[#d8d0ef] hover:bg-[#f0edff]"
                      aria-label="Upload product image"
                    >
                      <Camera className="h-4 w-4 transition group-hover:scale-110" />
                    </button>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <QuickPrompt text="Price a saree" />
                    <QuickPrompt text="Find buyers" />
                    <QuickPrompt text="Create quotation" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-8">
          <SectionHeading
            eyebrow="Business pulse"
            title="The numbers behind your business"
            right="Updated just now"
          />

          <div className="grid gap-4 lg:grid-cols-[1.3fr_0.7fr]">
            <div className="relative overflow-hidden rounded-[27px] border border-[#e0dbf2] bg-gradient-to-br from-[#f4f1ff] to-[#faf9ff] p-6 sm:p-7">
              <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-white/70 blur-3xl" />

              <div className="relative">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#817b86]">
                      Revenue this month
                    </p>

                    <div className="mt-3 flex flex-wrap items-end gap-3">
                      <span className="text-[34px] font-bold tracking-[-0.06em] text-[#292331] sm:text-[40px]">
                        ₹1,24,500
                      </span>

                      <span className="mb-1.5 flex items-center gap-1 rounded-full bg-white px-2.5 py-1.5 text-[9px] font-bold text-[#4d8065] shadow-sm">
                        <ArrowUpRight className="h-2.5 w-2.5" />
                        12.5%
                      </span>
                    </div>

                    <p className="mt-1.5 text-[10px] text-[#918b95]">
                      ₹13,800 more than last month
                    </p>
                  </div>

                  <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-white text-[#6657b9] shadow-sm">
                    <IndianRupee className="h-4 w-4" />
                  </div>
                </div>

                <div className="mt-8 h-[175px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={salesData}
                      margin={{
                        top: 5,
                        right: 0,
                        left: -30,
                        bottom: 0,
                      }}
                    >
                      <defs>
                        <linearGradient
                          id="revenueArea"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="0%"
                            stopColor="#7667c8"
                            stopOpacity={0.28}
                          />

                          <stop
                            offset="100%"
                            stopColor="#7667c8"
                            stopOpacity={0}
                          />
                        </linearGradient>
                      </defs>

                      <XAxis
                        dataKey="day"
                        axisLine={false}
                        tickLine={false}
                        tick={{
                          fill: "#918b95",
                          fontSize: 9,
                        }}
                      />

                      <YAxis hide />

                      <Tooltip
                        cursor={{
                          stroke: "#d8d2ed",
                          strokeWidth: 1,
                        }}
                        formatter={(value) => [
                          `₹${Number(value).toLocaleString("en-IN")}`,
                          "Sales",
                        ]}
                        contentStyle={{
                          borderRadius: "12px",
                          border: "1px solid #e5dfef",
                          background: "#ffffff",
                          fontSize: "10px",
                          boxShadow:
                            "0 12px 30px rgba(41,35,49,0.1)",
                        }}
                      />

                      <Area
                        type="monotone"
                        dataKey="sales"
                        stroke="#6657b9"
                        strokeWidth={3}
                        fill="url(#revenueArea)"
                        dot={false}
                        activeDot={{
                          r: 5,
                          strokeWidth: 3,
                          stroke: "#ffffff",
                          fill: "#6657b9",
                        }}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {stats.slice(1).map((stat) => {
                const Icon = stat.icon;

                return (
                  <div
                    key={stat.label}
                    className="group rounded-[24px] border border-[#e8e3db] bg-white p-5 shadow-[0_4px_18px_rgba(41,35,49,0.025)] transition duration-200 hover:-translate-y-1 hover:border-[#ddd6f0] hover:shadow-[0_15px_35px_rgba(41,35,49,0.07)]"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f5f2ec] text-[#625c68] transition group-hover:bg-[#f0edff] group-hover:text-[#6657b9]">
                        <Icon className="h-4 w-4" />
                      </div>

                      <span className="rounded-full bg-[#edf7f1] px-2 py-1 text-[9px] font-bold text-[#4d8065]">
                        {stat.change}
                      </span>
                    </div>

                    <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.09em] text-[#918b95]">
                      {stat.label}
                    </p>

                    <p className="mt-1 text-[25px] font-bold tracking-[-0.05em] text-[#292331]">
                      {stat.value}
                    </p>

                    <p className="mt-1 text-[9px] text-[#aaa4ad]">
                      {stat.detail}
                    </p>
                  </div>
                );
              })}

              <div className="group col-span-2 flex items-center justify-between rounded-[24px] border border-[#e8e3db] bg-[#faf8f4] p-4 transition hover:bg-white hover:shadow-[0_10px_25px_rgba(41,35,49,0.04)]">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#6657b9] shadow-sm">
                    <Users className="h-4 w-4" />
                  </div>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#918b95]">
                      Active buyers
                    </p>

                    <p className="mt-1 text-[9px] text-[#aaa4ad]">
                      4 new opportunities this month
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-[21px] font-bold tracking-[-0.04em] text-[#292331]">
                    32
                  </span>

                  <span className="flex items-center gap-1 rounded-full bg-[#edf7f1] px-2 py-1 text-[9px] font-bold text-[#4d8065]">
                    <TrendingUp className="h-3 w-3" />
                    +4
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-8">
          <SectionHeading
            eyebrow="AI business brief"
            title="What WeavePilot thinks you should know"
            action={
              <Link
                href="/dashboard/ai-sales"
                className="hidden items-center gap-1 rounded-full border border-[#ded8ef] bg-[#f7f4ff] px-3 py-1.5 text-[9px] font-bold text-[#6657b9] transition hover:bg-[#eeeaff] sm:flex"
              >
                Ask WeavePilot
                <ArrowUpRight className="h-3 w-3" />
              </Link>
            }
          />

          <div className="grid gap-4 lg:grid-cols-[1.35fr_0.825fr_0.825fr]">
            <div className="relative overflow-hidden rounded-[27px] bg-[#292331] p-6 text-white shadow-[0_16px_40px_rgba(41,35,49,0.1)]">
              <div className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full bg-[#7667c8]/25 blur-3xl" />

              <div className="relative">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
                      <Sparkles className="h-4 w-4 text-[#bcb2ff]" />
                    </div>

                    <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#aaa4b0]">
                      AI recommendation
                    </span>
                  </div>

                  <span className="rounded-full bg-[#7667c8]/20 px-2.5 py-1 text-[8px] font-bold text-[#c5bfff]">
                    HIGH CONFIDENCE
                  </span>
                </div>

                <h3 className="mt-6 max-w-md text-[20px] font-bold leading-6 tracking-[-0.03em]">
                  Increase Banarasi silk production this week.
                </h3>

                <p className="mt-3 max-w-md text-[11px] leading-5 text-[#aaa4b0]">
                  Demand for your silk products is trending upward,
                  while your current inventory can support only a
                  limited number of new orders.
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="rounded-full bg-white/[0.07] px-2.5 py-1.5 text-[8px] text-[#c4bec9]">
                    Demand ↑ 23%
                  </span>

                  <span className="rounded-full bg-white/[0.07] px-2.5 py-1.5 text-[8px] text-[#c4bec9]">
                    Stock · 12 pieces
                  </span>
                </div>

                <Link
                  href="/dashboard/pricing"
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-[10px] font-bold text-[#292331] transition hover:-translate-y-0.5 hover:bg-[#f1eff4]"
                >
                  Explore opportunity
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>

            <InsightCard
              icon={AlertTriangle}
              iconBg="bg-[#fff0e7]"
              iconColor="text-[#c47754]"
              label="Inventory alert"
              title="Inventory needs attention"
              description="Linen dupattas are down to 8 pieces while demand is rising."
              action="Review inventory"
              href="/dashboard/products"
            />

            <InsightCard
              icon={IndianRupee}
              iconBg="bg-[#edf7f1]"
              iconColor="text-[#4d8065]"
              label="Pricing opportunity"
              title="Room for a better price"
              description="Your Banarasi sarees may have room for a higher selling price."
              action="Check smart price"
              href="/dashboard/pricing"
            />
          </div>
        </section>

        <section className="mb-8 grid gap-5 xl:grid-cols-[0.92fr_1.08fr]">
          <div className="rounded-[28px] border border-[#e8e3db] bg-white p-5 shadow-[0_4px_18px_rgba(41,35,49,0.025)] sm:p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#918b95]">
                  Market access
                </p>

                <h2 className="mt-1.5 text-lg font-bold tracking-[-0.03em] text-[#302b38]">
                  Buyer opportunities
                </h2>

                <p className="mt-1.5 text-[10px] text-[#99939d]">
                  Buyers WeavePilot thinks you should approach.
                </p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f3f0ff] text-[#6657b9]">
                <Store className="h-4 w-4" />
              </div>
            </div>

            <div className="mt-6 space-y-2.5">
              {buyers.map((buyer, index) => (
                <div
                  key={buyer.name}
                  className="group flex items-center gap-3 rounded-[18px] border border-[#eeeae4] p-3.5 transition duration-200 hover:-translate-y-0.5 hover:border-[#ded7f0] hover:bg-[#faf9f6]"
                >
                  <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-[13px] bg-[#f4f1eb] text-[#6657b9]">
                    <Users className="h-4 w-4" />

                    {index === 0 && (
                      <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#72947d]" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-[11px] font-bold text-[#39333f]">
                        {buyer.name}
                      </p>

                      {index === 0 && (
                        <span className="hidden rounded-full bg-[#edf7f1] px-1.5 py-0.5 text-[7px] font-bold text-[#4d8065] sm:inline">
                          TOP MATCH
                        </span>
                      )}
                    </div>

                    <p className="mt-1 truncate text-[9px] text-[#99939d]">
                      {buyer.location} · {buyer.category}
                    </p>
                  </div>

                  <div className="hidden min-w-[70px] sm:block">
                    <div className="mb-1 flex items-center justify-between">
                      <span className="text-[8px] text-[#aaa4ad]">
                        Match
                      </span>

                      <span className="text-[10px] font-bold text-[#4d8065]">
                        {buyer.match}%
                      </span>
                    </div>

                    <div className="h-1 overflow-hidden rounded-full bg-[#eeeae4]">
                      <div
                        className="h-full rounded-full bg-[#72947d]"
                        style={{ width: `${buyer.match}%` }}
                      />
                    </div>
                  </div>

                  <ChevronRight className="h-4 w-4 shrink-0 text-[#aaa4ad] transition group-hover:translate-x-0.5 group-hover:text-[#6657b9]" />
                </div>
              ))}
            </div>

            <Link
              href="/dashboard/buyers"
              className="mt-4 flex h-10 items-center justify-center gap-1 rounded-xl border border-[#e5e0d9] text-[10px] font-bold text-[#6657b9] transition hover:border-[#d9d1f1] hover:bg-[#f5f2ff]"
            >
              Find more buyers
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="rounded-[28px] border border-[#e8e3db] bg-white p-5 shadow-[0_4px_18px_rgba(41,35,49,0.025)] sm:p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#918b95]">
                  Inventory intelligence
                </p>

                <h2 className="mt-1.5 text-lg font-bold tracking-[-0.03em] text-[#302b38]">
                  Products to watch
                </h2>

                <p className="mt-1.5 text-[10px] text-[#99939d]">
                  Demand and stock signals from your catalogue.
                </p>
              </div>

              <Link
                href="/dashboard/products"
                className="flex items-center gap-1 rounded-full bg-[#f7f4ff] px-3 py-1.5 text-[9px] font-bold text-[#6657b9] transition hover:bg-[#eeeaff]"
              >
                View all
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>

            <div className="mt-6 space-y-3">
              {products.map((product) => (
                <div
                  key={product.name}
                  className="group rounded-[19px] border border-[#eeeae4] p-4 transition duration-200 hover:border-[#ddd6f0] hover:bg-[#fcfbf9]"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[13px] bg-[#f4f1eb] text-[#6657b9] transition group-hover:bg-[#f0edff]">
                      <Package className="h-4 w-4" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-[11px] font-bold text-[#39333f]">
                          {product.name}
                        </p>

                        <span
                          className={`rounded-full px-2 py-0.5 text-[8px] font-bold ${
                            product.status === "Low stock"
                              ? "bg-[#fff1e9] text-[#b9694c]"
                              : "bg-[#edf7f1] text-[#4d8065]"
                          }`}
                        >
                          {product.status}
                        </span>
                      </div>

                      <p className="mt-1 text-[9px] text-[#99939d]">
                        {product.category}
                      </p>
                    </div>

                    <div className="hidden text-right sm:block">
                      <p className="text-xs font-bold text-[#302b38]">
                        {product.price}
                      </p>

                      <p className="mt-0.5 text-[8px] text-[#aaa4ad]">
                        {product.stock} pieces
                      </p>
                    </div>

                    <span className="flex items-center gap-1 rounded-full bg-[#edf7f1] px-2 py-1 text-[8px] font-bold text-[#4d8065]">
                      <TrendingUp className="h-3 w-3" />
                      {product.trend}
                    </span>
                  </div>

                  <div className="mt-4 flex items-center gap-3">
                    <span className="w-[76px] shrink-0 text-[8px] font-medium text-[#aaa4ad]">
                      {product.demand}
                    </span>

                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#eeeae4]">
                      <div
                        className="h-full rounded-full bg-[#7667c8] transition-all duration-700 group-hover:bg-[#6657b9]"
                        style={{ width: product.width }}
                      />
                    </div>

                    <span className="text-[8px] font-bold text-[#6657b9]">
                      Demand
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mb-8 overflow-hidden rounded-[28px] border border-[#e8e3db] bg-[#faf8f4] p-5 sm:p-6">
          <div className="grid gap-7 lg:grid-cols-[0.72fr_1.28fr] lg:items-center">
            <div className="flex items-center gap-5">
              <div className="relative flex h-[116px] w-[116px] shrink-0 items-center justify-center rounded-full bg-white shadow-[0_8px_25px_rgba(41,35,49,0.06)]">
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background:
                      "conic-gradient(#6657b9 82%, #e5e0fa 82%)",
                  }}
                />

                <div className="absolute inset-[8px] flex flex-col items-center justify-center rounded-full bg-[#faf8f4]">
                  <p className="text-[30px] font-bold tracking-[-0.06em] text-[#292331]">
                    82
                  </p>

                  <p className="text-[8px] font-semibold uppercase tracking-[0.1em] text-[#96909a]">
                    health
                  </p>
                </div>
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-lg font-bold tracking-[-0.03em] text-[#302b38]">
                    Business health
                  </p>

                  <span className="rounded-full bg-[#edf7f1] px-2 py-1 text-[8px] font-bold text-[#4d8065]">
                    GOOD
                  </span>
                </div>

                <p className="mt-1.5 max-w-sm text-[10px] leading-4 text-[#918b95]">
                  Your sales momentum is healthy. Inventory is
                  the main area that needs attention.
                </p>

                <Link
                  href="/dashboard/ai-sales"
                  className="mt-3 inline-flex items-center gap-1 text-[9px] font-bold text-[#6657b9]"
                >
                  Ask AI why
                  <ArrowUpRight className="h-3 w-3" />
                </Link>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <HealthFactor
                label="Sales"
                value="Strong"
                percentage="88%"
                good
              />

              <HealthFactor
                label="Inventory"
                value="Watch"
                percentage="67%"
                good={false}
              />

              <HealthFactor
                label="Buyer activity"
                value="Growing"
                percentage="91%"
                good
              />
            </div>
          </div>
        </section>

        <section>
          <div className="mb-4 flex items-center gap-3">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#918b95]">
                Keep moving
              </p>
            </div>

            <div className="h-px flex-1 bg-[#e8e3db]" />

            <span className="hidden text-[9px] text-[#aaa4ad] sm:block">
              Your next best actions
            </span>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            <ActionCard
              href="/dashboard/products"
              icon={Camera}
              title="Add a product"
              text="Turn a product photo into a marketplace-ready listing"
            />

            <ActionCard
              href="/dashboard/quotations"
              icon={ShoppingBag}
              title="Create quotation"
              text="Send a professional quote to a buyer"
            />

            <ActionCard
              href="/dashboard/ai-sales"
              icon={Mic}
              title="Talk to WeavePilot"
              text="Ask your AI copilot about anything in your business"
              featured
            />
          </div>
        </section>
      </div>
    </>
  );
}

function SectionHeading({
  eyebrow,
  title,
  right,
  action,
}: {
  eyebrow: string;
  title: string;
  right?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-4 flex items-end justify-between">
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#918b95]">
          {eyebrow}
        </p>

        <h2 className="mt-1.5 text-lg font-bold tracking-[-0.03em] text-[#302b38]">
          {title}
        </h2>
      </div>

      {action}

      {right && (
        <span className="hidden text-[9px] font-medium text-[#aaa4ad] sm:block">
          {right}
        </span>
      )}
    </div>
  );
}

function QuickPrompt({
  text,
}: {
  text: string;
}) {
  return (
    <Link
      href="/dashboard/ai-sales"
      className="rounded-full border border-[#e5e0d9] bg-[#faf9f6] px-3 py-1.5 text-[9px] font-medium text-[#77717d] transition hover:border-[#d9d1f1] hover:bg-[#f4f1ff] hover:text-[#6657b9]"
    >
      {text}
    </Link>
  );
}

function InsightCard({
  icon: Icon,
  iconBg,
  iconColor,
  label,
  title,
  description,
  action,
  href,
}: {
  icon: typeof AlertTriangle;
  iconBg: string;
  iconColor: string;
  label: string;
  title: string;
  description: string;
  action: string;
  href: string;
}) {
  return (
    <div className="group rounded-[27px] border border-[#e8e3db] bg-white p-5 transition duration-200 hover:-translate-y-1 hover:shadow-[0_15px_35px_rgba(41,35,49,0.06)]">
      <div
        className={`flex h-10 w-10 items-center justify-center rounded-xl ${iconBg} ${iconColor}`}
      >
        <Icon className="h-4 w-4" />
      </div>

      <p className="mt-5 text-[9px] font-bold uppercase tracking-[0.13em] text-[#aaa4ad]">
        {label}
      </p>

      <p className="mt-1.5 text-[13px] font-bold text-[#39333f]">
        {title}
      </p>

      <p className="mt-2 text-[10px] leading-5 text-[#8d858c]">
        {description}
      </p>

      <Link
        href={href}
        className={`mt-5 flex items-center gap-1 text-[9px] font-bold transition ${iconColor}`}
      >
        {action}

        <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
      </Link>
    </div>
  );
}

function HealthFactor({
  label,
  value,
  percentage,
  good,
}: {
  label: string;
  value: string;
  percentage: string;
  good: boolean;
}) {
  const numericValue = parseInt(percentage);

  return (
    <div className="group rounded-[20px] border border-[#e6e1d9] bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-[0_10px_25px_rgba(41,35,49,0.05)]">
      <div className="flex items-center justify-between">
        <p className="text-[10px] font-semibold text-[#77717d]">
          {label}
        </p>

        <CheckCircle2
          className={`h-3.5 w-3.5 ${
            good ? "text-[#72947d]" : "text-[#d19a5e]"
          }`}
        />
      </div>

      <div className="mt-3 flex items-end justify-between">
        <p className="text-sm font-bold text-[#302b38]">
          {value}
        </p>

        <p className="text-[9px] font-bold text-[#918b95]">
          {percentage}
        </p>
      </div>

      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#eeeae4]">
        <div
          className={`h-full rounded-full transition-all duration-700 ${
            good ? "bg-[#72947d]" : "bg-[#d19a5e]"
          }`}
          style={{ width: `${numericValue}%` }}
        />
      </div>
    </div>
  );
}

function ActionCard({
  href,
  icon: Icon,
  title,
  text,
  featured = false,
}: {
  href: string;
  icon: typeof Camera;
  title: string;
  text: string;
  featured?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`group relative flex items-center gap-4 overflow-hidden rounded-[22px] border p-4 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_15px_35px_rgba(41,35,49,0.07)] ${
        featured
          ? "border-[#dcd5f3] bg-[#f3f0ff]"
          : "border-[#e8e3db] bg-white"
      }`}
    >
      {featured && (
        <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#c8bfff]/30 blur-2xl" />
      )}

      <div
        className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-[13px] transition ${
          featured
            ? "bg-[#6657b9] text-white shadow-[0_7px_18px_rgba(102,87,185,0.22)]"
            : "bg-[#f3f0ff] text-[#6657b9] group-hover:bg-[#6657b9] group-hover:text-white"
        }`}
      >
        <Icon className="h-4 w-4 transition-transform group-hover:scale-110" />
      </div>

      <div className="relative min-w-0 flex-1">
        <p className="text-xs font-bold text-[#342e3a]">
          {title}
        </p>

        <p className="mt-1 text-[9px] leading-4 text-[#96909e]">
          {text}
        </p>
      </div>

      <ArrowRight className="relative h-4 w-4 shrink-0 text-[#aaa4ad] transition-transform group-hover:translate-x-1 group-hover:text-[#6657b9]" />
    </Link>
  );
}