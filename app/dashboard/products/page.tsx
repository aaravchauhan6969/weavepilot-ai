"use client";

import {
  Plus,
  Search,
  Package,
  IndianRupee,
  AlertTriangle,
  Sparkles,
  MoreHorizontal,
  Camera,
  Upload,
  X,
  Loader2,
  CheckCircle2,
  Palette,
  Scissors,
  Tag,
  FileText,
  TrendingUp,
  Boxes,
} from "lucide-react";
import { useMemo, useRef, useState } from "react";

type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  material?: string;
  craft?: string;
  colors?: string[];
  pattern?: string;
  description?: string;
};

type ImageAnalysis = {
  productName: string;
  category: string;
  material: string;
  craft: string;
  colors: string[];
  pattern: string;
  description: string;
  confidence: number;
};

const initialProducts: Product[] = [
  {
    id: 1,
    name: "Banarasi Silk Saree",
    category: "Handloom Sarees",
    price: 5999,
    stock: 12,
  },
  {
    id: 2,
    name: "Cotton Dupatta",
    category: "Textiles",
    price: 1299,
    stock: 25,
  },
  {
    id: 3,
    name: "Handwoven Scarf",
    category: "Handloom",
    price: 699,
    stock: 40,
  },
  {
    id: 4,
    name: "Linen Dupatta",
    category: "Textiles",
    price: 1499,
    stock: 8,
  },
  {
    id: 5,
    name: "Block Print Kurta",
    category: "Block Printing",
    price: 1899,
    stock: 15,
  },
  {
    id: 6,
    name: "Handcrafted Bamboo Basket",
    category: "Bamboo Craft",
    price: 899,
    stock: 6,
  },
];

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [showModal, setShowModal] = useState(false);

  const [showPhotoAI, setShowPhotoAI] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [imageData, setImageData] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<ImageAnalysis | null>(null);
  const [photoError, setPhotoError] = useState("");

  const [aiProductDetails, setAIProductDetails] =
    useState<ImageAnalysis | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // =====================================================
  // FILTER PRODUCTS
  // =====================================================

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" ||
        (filter === "In Stock" && product.stock > 10) ||
        (filter === "Low Stock" && product.stock <= 10);

      return matchesSearch && matchesFilter;
    });
  }, [products, search, filter]);

  // =====================================================
  // INVENTORY INTELLIGENCE
  // =====================================================

  const lowStockProducts = products.filter(
    (product) => product.stock > 0 && product.stock <= 10
  );

  const outOfStockProducts = products.filter(
    (product) => product.stock === 0
  );

  const lowStockCount = lowStockProducts.length;

  const totalProducts = products.length;

  const totalUnits = products.reduce(
    (total, product) => total + product.stock,
    0
  );

  const totalInventoryValue = products.reduce(
    (total, product) => total + product.price * product.stock,
    0
  );

  const healthyStockCount = products.filter(
    (product) => product.stock > 10
  ).length;

  const inventoryHealth =
    totalProducts === 0
      ? 0
      : Math.round((healthyStockCount / totalProducts) * 100);

  // =====================================================
  // ADD PRODUCT
  // =====================================================

  function addProduct(product: Product) {
    setProducts((current) => [...current, product]);
    setShowModal(false);
    setAIProductDetails(null);
  }

  // =====================================================
  // PHOTO AI
  // =====================================================

  function openPhotoAI() {
    setShowPhotoAI(true);
    setSelectedImage(null);
    setImageData(null);
    setAnalysis(null);
    setPhotoError("");
  }

  function closePhotoAI() {
    if (analyzing) return;

    setShowPhotoAI(false);
    setSelectedImage(null);
    setImageData(null);
    setAnalysis(null);
    setPhotoError("");
  }

  function handleImageSelect(file: File) {
    setPhotoError("");

    if (!file.type.startsWith("image/")) {
      setPhotoError("Please select a valid image file.");
      return;
    }

    if (file.size > 8 * 1024 * 1024) {
      setPhotoError("Image must be smaller than 8 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      const result = reader.result as string;

      setSelectedImage(result);

      const base64 = result.split(",")[1];

      setImageData(base64);
      setAnalysis(null);
    };

    reader.readAsDataURL(file);
  }

  function handleFileChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];

    if (file) {
      handleImageSelect(file);
    }

    event.target.value = "";
  }

  async function analyzeProductImage() {
    if (!imageData) {
      setPhotoError("Please upload a product photo first.");
      return;
    }

    setAnalyzing(true);
    setPhotoError("");
    setAnalysis(null);

    try {
      const response = await fetch("/api/ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          mode: "image-analysis",
          image: imageData,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.error || "Failed to analyze the product image."
        );
      }

      setAnalysis(data.analysis);
    } catch (error) {
      console.error("Photo AI error:", error);

      setPhotoError(
        error instanceof Error
          ? error.message
          : "Something went wrong while analyzing the image."
      );
    } finally {
      setAnalyzing(false);
    }
  }

  // =====================================================
  // USE AI PRODUCT DETAILS
  // =====================================================

  function useAIProduct() {
    if (!analysis) return;

    setAIProductDetails(analysis);
    setShowPhotoAI(false);
    setShowModal(true);
  }

  // =====================================================
  // UI
  // =====================================================

  return (
    <div className="space-y-6">
      {/* Header */}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-indigo-950 sm:text-3xl">
            Products & Inventory
          </h1>

          <p className="mt-1 text-sm text-stone-500">
            Manage your artisan products, prices and stock.
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <button
            onClick={openPhotoAI}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2.5 text-sm font-semibold text-indigo-950 transition hover:bg-indigo-100"
          >
            <Camera className="h-4 w-4" />
            Photo AI
          </button>

          <button
            onClick={() => {
              setAIProductDetails(null);
              setShowModal(true);
            }}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-950 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-900"
          >
            <Plus className="h-4 w-4" />
            Add Product
          </button>
        </div>
      </div>

      {/* Stats */}

      <div className="grid gap-4 sm:grid-cols-4">
        <StatCard
          icon={Package}
          label="Total Products"
          value={totalProducts.toString()}
        />

        <StatCard
          icon={Boxes}
          label="Total Units"
          value={totalUnits.toLocaleString("en-IN")}
        />

        <StatCard
          icon={AlertTriangle}
          label="Low Stock"
          value={lowStockCount.toString()}
          warning={lowStockCount > 0}
        />

        <StatCard
          icon={IndianRupee}
          label="Inventory Value"
          value={`₹${totalInventoryValue.toLocaleString("en-IN")}`}
        />
      </div>

      {/* Inventory Intelligence */}

      <div className="overflow-hidden rounded-2xl border border-indigo-100 bg-white shadow-sm">
        <div className="relative overflow-hidden bg-indigo-950 p-6 text-white">
          <div className="absolute -right-16 -top-20 h-48 w-48 rounded-full bg-indigo-700/30 blur-3xl" />

          <div className="relative">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10">
                  <Sparkles className="h-6 w-6 text-amber-300" />
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-semibold">
                      Inventory Intelligence
                    </h2>

                    <span className="rounded-full bg-amber-300/15 px-2.5 py-1 text-[11px] font-semibold text-amber-200">
                      AI READY
                    </span>
                  </div>

                  <p className="mt-1 max-w-2xl text-sm leading-6 text-indigo-100">
                    WeavePilot monitors your stock levels and highlights
                    products that may need attention.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/15">
                  <TrendingUp className="h-5 w-5 text-emerald-300" />
                </div>

                <div>
                  <p className="text-xs text-indigo-200">
                    Inventory Health
                  </p>

                  <p className="text-lg font-bold">
                    {inventoryHealth}%
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-4 p-5 sm:grid-cols-2 lg:grid-cols-3">
          <InventoryInsight
            icon={AlertTriangle}
            title="Low stock items"
            value={lowStockCount.toString()}
            description={
              lowStockCount > 0
                ? `${lowStockProducts
                    .slice(0, 2)
                    .map((product) => product.name)
                    .join(", ")} need attention.`
                : "No products currently need restocking."
            }
            warning={lowStockCount > 0}
          />

          <InventoryInsight
            icon={Package}
            title="Units in inventory"
            value={totalUnits.toLocaleString("en-IN")}
            description="Total finished-product units currently available."
          />

          <InventoryInsight
            icon={IndianRupee}
            title="Stock value"
            value={`₹${totalInventoryValue.toLocaleString("en-IN")}`}
            description="Estimated value based on current selling prices."
          />
        </div>

        {lowStockProducts.length > 0 && (
          <div className="border-t border-stone-100 bg-amber-50/60 px-5 py-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />

              <div>
                <p className="text-sm font-semibold text-amber-900">
                  Restock attention needed
                </p>

                <p className="mt-1 text-sm text-amber-800">
                  {lowStockProducts
                    .map(
                      (product) =>
                        `${product.name} (${product.stock} units)`
                    )
                    .join(" • ")}
                </p>
              </div>
            </div>
          </div>
        )}

        {outOfStockProducts.length > 0 && (
          <div className="border-t border-red-100 bg-red-50 px-5 py-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />

              <div>
                <p className="text-sm font-semibold text-red-900">
                  Out of stock
                </p>

                <p className="mt-1 text-sm text-red-800">
                  {outOfStockProducts
                    .map((product) => product.name)
                    .join(" • ")}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Photo AI Banner */}

      <div className="relative overflow-hidden rounded-2xl bg-indigo-950 p-6 text-white shadow-sm">
        <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-indigo-700/30 blur-3xl" />

        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10">
              <Camera className="h-6 w-6 text-amber-300" />
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-semibold">
                  Turn a product photo into product data
                </h2>

                <span className="rounded-full bg-amber-300/15 px-2.5 py-1 text-[11px] font-semibold text-amber-200">
                  AI POWERED
                </span>
              </div>

              <p className="mt-1 max-w-2xl text-sm leading-6 text-indigo-100">
                Upload a photo and WeavePilot can identify the product,
                category, colors, visible pattern and likely material.
              </p>
            </div>
          </div>

          <button
            onClick={openPhotoAI}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-indigo-950 transition hover:bg-indigo-50"
          >
            <Sparkles className="h-4 w-4" />
            Analyze Product Photo
          </button>
        </div>
      </div>

      {/* Search + Filters */}

      <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-3 lg:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="w-full rounded-xl border border-stone-200 bg-stone-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          <div className="flex gap-2">
            {["All", "In Stock", "Low Stock"].map((option) => (
              <button
                key={option}
                onClick={() => setFilter(option)}
                className={`rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                  filter === option
                    ? "bg-indigo-950 text-white"
                    : "border border-stone-200 bg-white text-stone-600 hover:bg-stone-50"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Products */}

      <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
        <div className="border-b border-stone-200 px-6 py-5">
          <h2 className="font-semibold text-indigo-950">
            Your Products
          </h2>

          <p className="mt-1 text-sm text-stone-500">
            {filteredProducts.length} products displayed
          </p>
        </div>

        {/* Desktop */}

        <div className="hidden overflow-x-auto md:block">
          <table className="w-full">
            <thead>
              <tr className="border-b border-stone-100 bg-stone-50 text-left text-xs font-semibold uppercase tracking-wide text-stone-500">
                <th className="px-6 py-4">Product</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4">Stock</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>

            <tbody className="divide-y divide-stone-100">
              {filteredProducts.map((product) => (
                <ProductRow
                  key={product.id}
                  product={product}
                />
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile */}

        <div className="divide-y divide-stone-100 md:hidden">
          {filteredProducts.map((product) => (
            <div key={product.id} className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-semibold text-indigo-950">
                    {product.name}
                  </p>

                  <p className="mt-1 text-xs text-stone-500">
                    {product.category}
                  </p>
                </div>

                <MoreHorizontal className="h-5 w-5 text-stone-400" />
              </div>

              <div className="mt-4 flex items-center justify-between">
                <span className="font-semibold text-indigo-950">
                  ₹{product.price.toLocaleString("en-IN")}
                </span>

                <StockBadge stock={product.stock} />
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="p-12 text-center">
            <Package className="mx-auto h-10 w-10 text-stone-300" />

            <p className="mt-3 font-medium text-stone-700">
              No products found
            </p>

            <p className="mt-1 text-sm text-stone-500">
              Try changing your search or filter.
            </p>
          </div>
        )}
      </div>

      {/* AI Pricing CTA */}

      <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-950 text-amber-400">
              <Sparkles className="h-5 w-5" />
            </div>

            <div>
              <h3 className="font-semibold text-indigo-950">
                Not sure what to charge?
              </h3>

              <p className="mt-1 text-sm text-stone-600">
                Let WeavePilot AI suggest a fair selling price based on
                your product.
              </p>
            </div>
          </div>

          <button className="rounded-xl border border-indigo-950 px-4 py-2.5 text-sm font-semibold text-indigo-950 transition hover:bg-indigo-950 hover:text-white">
            Get AI Price Suggestion
          </button>
        </div>
      </div>

      {/* Add Product Modal */}

      {showModal && (
        <AddProductModal
          initialData={aiProductDetails}
          onAdd={addProduct}
          onClose={() => {
            setShowModal(false);
            setAIProductDetails(null);
          }}
        />
      )}

      {/* Photo AI Modal */}

      {showPhotoAI && (
        <PhotoAIModal
          selectedImage={selectedImage}
          analysis={analysis}
          analyzing={analyzing}
          error={photoError}
          fileInputRef={fileInputRef}
          onFileChange={handleFileChange}
          onAnalyze={analyzeProductImage}
          onClose={closePhotoAI}
          onUploadClick={() => fileInputRef.current?.click()}
          onUseProduct={useAIProduct}
        />
      )}
    </div>
  );
}

// =====================================================
// INVENTORY INSIGHT
// =====================================================

function InventoryInsight({
  icon: Icon,
  title,
  value,
  description,
  warning = false,
}: {
  icon: typeof Package;
  title: string;
  value: string;
  description: string;
  warning?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-stone-200 bg-stone-50 p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-indigo-900 shadow-sm">
          <Icon className="h-5 w-5" />
        </div>

        {warning && (
          <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[10px] font-bold text-amber-700">
            ATTENTION
          </span>
        )}
      </div>

      <p className="mt-4 text-xs font-medium uppercase tracking-wide text-stone-400">
        {title}
      </p>

      <p className="mt-1 text-xl font-bold text-indigo-950">
        {value}
      </p>

      <p className="mt-2 text-xs leading-5 text-stone-500">
        {description}
      </p>
    </div>
  );
}

// =====================================================
// PHOTO AI MODAL
// =====================================================

function PhotoAIModal({
  selectedImage,
  analysis,
  analyzing,
  error,
  fileInputRef,
  onFileChange,
  onAnalyze,
  onClose,
  onUploadClick,
  onUseProduct,
}: {
  selectedImage: string | null;
  analysis: ImageAnalysis | null;
  analyzing: boolean;
  error: string;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  onFileChange: (
    event: React.ChangeEvent<HTMLInputElement>
  ) => void;
  onAnalyze: () => void;
  onClose: () => void;
  onUploadClick: () => void;
  onUseProduct: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 p-4 backdrop-blur-sm">
      <div className="flex min-h-full items-center justify-center py-8">
        <div className="w-full max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl">
          {/* Header */}

          <div className="flex items-center justify-between border-b border-stone-200 px-6 py-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-950 text-amber-300">
                <Sparkles className="h-5 w-5" />
              </div>

              <div>
                <h2 className="font-semibold text-indigo-950">
                  Photo AI
                </h2>

                <p className="text-xs text-stone-500">
                  Let WeavePilot understand your product
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              disabled={analyzing}
              className="rounded-lg p-2 text-stone-400 transition hover:bg-stone-100 hover:text-stone-700 disabled:opacity-40"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="grid gap-6 p-6 lg:grid-cols-2">
            {/* Upload Side */}

            <div>
              <div
                onClick={!selectedImage ? onUploadClick : undefined}
                className={`relative flex min-h-[340px] items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed transition ${
                  selectedImage
                    ? "border-indigo-200 bg-stone-50"
                    : "cursor-pointer border-stone-300 bg-stone-50 hover:border-indigo-400 hover:bg-indigo-50/30"
                }`}
              >
                {selectedImage ? (
                  <img
                    src={selectedImage}
                    alt="Selected product"
                    className="h-full max-h-[340px] w-full object-contain"
                  />
                ) : (
                  <div className="px-6 text-center">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-900">
                      <Upload className="h-7 w-7" />
                    </div>

                    <h3 className="mt-5 font-semibold text-indigo-950">
                      Upload product photo
                    </h3>

                    <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-stone-500">
                      Upload a clear photo of your saree, textile,
                      basket, craft or handmade product.
                    </p>

                    <span className="mt-4 inline-flex rounded-lg bg-white px-3 py-2 text-xs font-medium text-stone-600 shadow-sm">
                      JPG, PNG • Max 8 MB
                    </span>
                  </div>
                )}
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={onFileChange}
                className="hidden"
              />

              <div className="mt-3 flex gap-2">
                <button
                  onClick={onUploadClick}
                  disabled={analyzing}
                  className="flex-1 rounded-xl border border-stone-200 px-4 py-2.5 text-sm font-semibold text-stone-700 transition hover:bg-stone-50 disabled:opacity-40"
                >
                  {selectedImage ? "Change Photo" : "Choose Photo"}
                </button>

                {selectedImage && (
                  <button
                    onClick={onAnalyze}
                    disabled={analyzing}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-900 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {analyzing ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4" />
                        Analyze with AI
                      </>
                    )}
                  </button>
                )}
              </div>

              {error && (
                <div className="mt-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </div>
              )}
            </div>

            {/* Result Side */}

            <div className="rounded-2xl border border-stone-200 bg-stone-50 p-5">
              {!analysis && !analyzing && (
                <div className="flex h-full min-h-[340px] flex-col items-center justify-center text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-stone-400 shadow-sm">
                    <Sparkles className="h-6 w-6" />
                  </div>

                  <h3 className="mt-4 font-semibold text-indigo-950">
                    AI insights will appear here
                  </h3>

                  <p className="mt-2 max-w-xs text-sm leading-6 text-stone-500">
                    Upload a photo and click{" "}
                    <span className="font-medium text-indigo-900">
                      Analyze with AI
                    </span>
                    .
                  </p>
                </div>
              )}

              {analyzing && (
                <div className="flex min-h-[340px] flex-col items-center justify-center text-center">
                  <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-900">
                    <Sparkles className="h-7 w-7" />

                    <span className="absolute inset-0 animate-ping rounded-2xl bg-indigo-200 opacity-40" />
                  </div>

                  <h3 className="mt-5 font-semibold text-indigo-950">
                    WeavePilot is analyzing...
                  </h3>

                  <p className="mt-2 max-w-xs text-sm leading-6 text-stone-500">
                    Identifying visible product details, colors,
                    category and craft style.
                  </p>
                </div>
              )}

              {analysis && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-indigo-500">
                        AI Analysis
                      </p>

                      <h3 className="mt-1 text-lg font-semibold text-indigo-950">
                        {analysis.productName}
                      </h3>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {analysis.confidence}% confidence
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <ResultItem
                      icon={Tag}
                      label="Category"
                      value={analysis.category}
                    />

                    <ResultItem
                      icon={Scissors}
                      label="Material"
                      value={analysis.material}
                    />

                    <ResultItem
                      icon={Sparkles}
                      label="Craft / Style"
                      value={analysis.craft}
                    />

                    <ResultItem
                      icon={Palette}
                      label="Pattern"
                      value={analysis.pattern}
                    />
                  </div>

                  <div className="rounded-xl border border-stone-200 bg-white p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-stone-400">
                      Visible Colors
                    </p>

                    <div className="mt-2 flex flex-wrap gap-2">
                      {analysis.colors.map((color, index) => (
                        <span
                          key={`${color}-${index}`}
                          className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-900"
                        >
                          {color}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl border border-stone-200 bg-white p-4">
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-indigo-700" />

                      <p className="text-xs font-semibold uppercase tracking-wide text-stone-400">
                        AI Description
                      </p>
                    </div>

                    <p className="mt-2 text-sm leading-6 text-stone-600">
                      {analysis.description}
                    </p>
                  </div>

                  <button
                    onClick={onUseProduct}
                    className="w-full rounded-xl bg-indigo-950 py-3 text-sm font-semibold text-white transition hover:bg-indigo-900"
                  >
                    Use AI Product Details
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// =====================================================
// RESULT ITEM
// =====================================================

function ResultItem({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Tag;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-stone-200 bg-white p-3">
      <div className="flex items-center gap-2">
        <Icon className="h-3.5 w-3.5 text-indigo-600" />

        <span className="text-[11px] font-semibold uppercase tracking-wide text-stone-400">
          {label}
        </span>
      </div>

      <p className="mt-2 text-sm font-medium text-indigo-950">
        {value}
      </p>
    </div>
  );
}

// =====================================================
// STAT CARD
// =====================================================

function StatCard({
  icon: Icon,
  label,
  value,
  warning = false,
}: {
  icon: typeof Package;
  label: string;
  value: string;
  warning?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl border bg-white p-5 shadow-sm ${
        warning
          ? "border-amber-200"
          : "border-stone-200"
      }`}
    >
      <div
        className={`flex h-10 w-10 items-center justify-center rounded-xl ${
          warning
            ? "bg-amber-50 text-amber-700"
            : "bg-indigo-50 text-indigo-900"
        }`}
      >
        <Icon className="h-5 w-5" />
      </div>

      <p className="mt-4 text-sm text-stone-500">
        {label}
      </p>

      <p className="mt-1 text-2xl font-bold text-indigo-950">
        {value}
      </p>
    </div>
  );
}

// =====================================================
// PRODUCT ROW
// =====================================================

function ProductRow({
  product,
}: {
  product: Product;
}) {
  return (
    <tr className="transition hover:bg-stone-50">
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-stone-100">
            <Package className="h-5 w-5 text-indigo-900" />
          </div>

          <span className="text-sm font-semibold text-indigo-950">
            {product.name}
          </span>
        </div>
      </td>

      <td className="px-6 py-4 text-sm text-stone-600">
        {product.category}
      </td>

      <td className="px-6 py-4 text-sm font-semibold text-indigo-950">
        ₹{product.price.toLocaleString("en-IN")}
      </td>

      <td className="px-6 py-4 text-sm text-stone-600">
        {product.stock} units
      </td>

      <td className="px-6 py-4">
        <StockBadge stock={product.stock} />
      </td>

      <td className="px-6 py-4">
        <button className="rounded-lg p-2 text-stone-400 hover:bg-stone-100 hover:text-stone-700">
          <MoreHorizontal className="h-5 w-5" />
        </button>
      </td>
    </tr>
  );
}

// =====================================================
// STOCK BADGE
// =====================================================

function StockBadge({
  stock,
}: {
  stock: number;
}) {
  if (stock === 0) {
    return (
      <span className="rounded-full bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700">
        Out of Stock
      </span>
    );
  }

  if (stock <= 10) {
    return (
      <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700">
        Low Stock
      </span>
    );
  }

  return (
    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
      In Stock
    </span>
  );
}

// =====================================================
// ADD PRODUCT MODAL
// =====================================================

function AddProductModal({
  initialData,
  onAdd,
  onClose,
}: {
  initialData: ImageAnalysis | null;
  onAdd: (product: Product) => void;
  onClose: () => void;
}) {
  const [name, setName] = useState(
    initialData?.productName || ""
  );

  const [category, setCategory] = useState(
    initialData?.category || ""
  );

  const [material, setMaterial] = useState(
    initialData?.material || ""
  );

  const [craft, setCraft] = useState(
    initialData?.craft || ""
  );

  const [colors, setColors] = useState(
    initialData?.colors?.join(", ") || ""
  );

  const [pattern, setPattern] = useState(
    initialData?.pattern || ""
  );

  const [description, setDescription] = useState(
    initialData?.description || ""
  );

  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    if (!name || !category || !price || !stock) {
      return;
    }

    onAdd({
      id: Date.now(),
      name,
      category,
      price: Number(price),
      stock: Number(stock),
      material: material || undefined,
      craft: craft || undefined,
      colors: colors
        ? colors
            .split(",")
            .map((color) => color.trim())
            .filter(Boolean)
        : undefined,
      pattern: pattern || undefined,
      description: description || undefined,
    });
  }

  const usingAI = Boolean(initialData);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/40 p-4 backdrop-blur-sm">
      <div className="flex min-h-full items-center justify-center py-8">
        <div className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-2xl">
          {/* Header */}

          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-semibold text-indigo-950">
                  Add Product
                </h2>

                {usingAI && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-1 text-[10px] font-bold text-indigo-700">
                    <Sparkles className="h-3 w-3" />
                    AI FILLED
                  </span>
                )}
              </div>

              <p className="mt-1 text-sm text-stone-500">
                {usingAI
                  ? "Review the AI-generated details and add price and stock."
                  : "Add a new product to your inventory."}
              </p>
            </div>

            <button
              onClick={onClose}
              className="rounded-lg p-2 text-stone-400 transition hover:bg-stone-100 hover:text-stone-700"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* AI Notice */}

          {usingAI && (
            <div className="mt-5 flex items-start gap-3 rounded-xl border border-indigo-200 bg-indigo-50 p-3">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-indigo-700" />

              <p className="text-xs leading-5 text-indigo-800">
                These product details were generated from your uploaded
                photo. Review them before adding the product to your
                inventory.
              </p>
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="mt-6 space-y-5"
          >
            {/* Basic Details */}

            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Product Name"
                value={name}
                onChange={setName}
                placeholder="e.g. Handwoven Silk Stole"
              />

              <Input
                label="Category"
                value={category}
                onChange={setCategory}
                placeholder="e.g. Handloom"
              />

              <Input
                label="Material"
                value={material}
                onChange={setMaterial}
                placeholder="e.g. Silk"
              />

              <Input
                label="Craft / Style"
                value={craft}
                onChange={setCraft}
                placeholder="e.g. Banarasi Weaving"
              />

              <Input
                label="Colors"
                value={colors}
                onChange={setColors}
                placeholder="e.g. Red, Gold, Blue"
              />

              <Input
                label="Pattern"
                value={pattern}
                onChange={setPattern}
                placeholder="e.g. Floral"
              />
            </div>

            {/* Description */}

            <div>
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-stone-700">
                  Product Description
                </span>

                <textarea
                  value={description}
                  onChange={(event) =>
                    setDescription(event.target.value)
                  }
                  placeholder="Product description..."
                  rows={4}
                  className="w-full resize-none rounded-xl border border-stone-200 bg-stone-50 px-3 py-2.5 text-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                />
              </label>
            </div>

            {/* Price + Stock */}

            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Selling Price"
                value={price}
                onChange={setPrice}
                placeholder="5999"
                type="number"
              />

              <Input
                label="Stock"
                value={stock}
                onChange={setStock}
                placeholder="20"
                type="number"
              />
            </div>

            {/* Submit */}

            <button
              type="submit"
              className="w-full rounded-xl bg-indigo-950 py-3 text-sm font-semibold text-white transition hover:bg-indigo-900"
            >
              {usingAI
                ? "Add AI Product to Inventory"
                : "Add Product"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

// =====================================================
// INPUT
// =====================================================

function Input({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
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
        onChange={(event) =>
          onChange(event.target.value)
        }
        placeholder={placeholder}
        className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2.5 text-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
      />
    </label>
  );
}