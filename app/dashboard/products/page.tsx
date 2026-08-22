"use client";

import {
  Plus,
  Search,
  Package,
  IndianRupee,
  AlertTriangle,
  Sparkles,
  MoreHorizontal,
} from "lucide-react";
import { useMemo, useState } from "react";

type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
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
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);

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

  const lowStockCount = products.filter(
    (product) => product.stock <= 10
  ).length;

  const totalProducts = products.length;

  const totalInventoryValue = products.reduce(
    (total, product) => total + product.price * product.stock,
    0
  );

  function addProduct(product: Product) {
    setProducts((current) => [...current, product]);
    setShowModal(false);
  }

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

        <button
          onClick={() => setShowModal(true)}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-950 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-900"
        >
          <Plus className="h-4 w-4" />
          Add Product
        </button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          icon={Package}
          label="Total Products"
          value={totalProducts.toString()}
        />

        <StatCard
          icon={AlertTriangle}
          label="Low Stock"
          value={lowStockCount.toString()}
        />

        <StatCard
          icon={IndianRupee}
          label="Inventory Value"
          value={`₹${totalInventoryValue.toLocaleString("en-IN")}`}
        />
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

        {/* Desktop table */}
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
                <ProductRow key={product.id} product={product} />
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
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
      {showModal && <AddProductModal onAdd={addProduct} onClose={() => setShowModal(false)} />}
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Package;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-900">
        <Icon className="h-5 w-5" />
      </div>

      <p className="mt-4 text-sm text-stone-500">{label}</p>

      <p className="mt-1 text-2xl font-bold text-indigo-950">{value}</p>
    </div>
  );
}

function ProductRow({ product }: { product: Product }) {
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

function StockBadge({ stock }: { stock: number }) {
  const lowStock = stock <= 10;

  return (
    <span
      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
        lowStock
          ? "bg-amber-50 text-amber-700"
          : "bg-emerald-50 text-emerald-700"
      }`}
    >
      {lowStock ? "Low Stock" : "In Stock"}
    </span>
  );
}

function AddProductModal({
  onAdd,
  onClose,
}: {
  onAdd: (product: Product) => void;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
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
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-indigo-950">
              Add Product
            </h2>

            <p className="mt-1 text-sm text-stone-500">
              Add a new product to your inventory.
            </p>
          </div>

          <button
            onClick={onClose}
            className="text-sm text-stone-400 hover:text-stone-700"
          >
            Close
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4 text-stone-700 ">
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

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Price"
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

          <button
            type="submit"
            className="w-full rounded-xl bg-indigo-950 py-3 text-sm font-semibold text-white transition hover:bg-indigo-900"
          >
            Add Product
          </button>
        </form>
      </div>
    </div>
  );
}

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
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2.5 text-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
      />
    </label>
  );
}