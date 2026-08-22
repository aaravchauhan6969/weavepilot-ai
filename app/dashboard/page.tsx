"use client";

import {
  ArrowUpRight,
  Package,
  ShoppingBag,
  Users,
  IndianRupee,
  TrendingUp,
  AlertTriangle,
  Sparkles,
  MessageCircleMore,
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

const products = [
  {
    name: "Banarasi Silk Saree",
    price: "₹5,999",
    stock: 12,
    status: "In Stock",
  },
  {
    name: "Cotton Dupatta",
    price: "₹1,299",
    stock: 25,
    status: "In Stock",
  },
  {
    name: "Handwoven Scarf",
    price: "₹699",
    stock: 40,
    status: "In Stock",
  },
  {
    name: "Linen Dupatta",
    price: "₹1,499",
    stock: 8,
    status: "Low Stock",
  },
];

const insights = [
  {
    icon: TrendingUp,
    title: "Silk Saree demand is expected to increase 23%",
    type: "positive",
  },
  {
    icon: AlertTriangle,
    title: "Blue Cotton Dupatta inventory is running low",
    type: "warning",
  },
  {
    icon: IndianRupee,
    title: "Banarasi Silk Sarees may support a higher selling price",
    type: "money",
  },
  {
    icon: Users,
    title: "3 buyers have not been contacted recently",
    type: "info",
  },
];

const stats = [
  {
    title: "Revenue",
    value: "₹1,24,500",
    change: "+12.5%",
    description: "this month",
    icon: IndianRupee,
  },
  {
    title: "Orders",
    value: "78",
    change: "+8.2%",
    description: "this month",
    icon: ShoppingBag,
  },
  {
    title: "Products",
    value: "146",
    change: "+5",
    description: "new this month",
    icon: Package,
  },
  {
    title: "Active Buyers",
    value: "32",
    change: "+4",
    description: "this month",
    icon: Users,
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Page introduction */}
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-indigo-950 sm:text-3xl">
          Good morning, Meera 👋
        </h1>

        <p className="mt-1 text-sm text-stone-500">
          Here&apos;s what&apos;s happening with your business today.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-900">
                  <Icon className="h-5 w-5" />
                </div>

                <span className="flex items-center gap-1 text-xs font-semibold text-emerald-600">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                  {stat.change}
                </span>
              </div>

              <p className="mt-4 text-sm text-stone-500">{stat.title}</p>

              <p className="mt-1 text-2xl font-bold tracking-tight text-indigo-950">
                {stat.value}
              </p>

              <p className="mt-1 text-xs text-stone-400">
                {stat.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Sales Chart + Business Health */}
      <div className="grid gap-6 xl:grid-cols-3">
        {/* Sales Overview */}
        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm xl:col-span-2">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="font-semibold text-indigo-950">
                Sales Overview
              </h2>
              <p className="mt-1 text-sm text-stone-500">
                Your sales performance over the last 7 days.
              </p>
            </div>

            <div className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
              +18.4%
            </div>
          </div>

          <div className="mt-6 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesData}>
                <defs>
                  <linearGradient
                    id="salesGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="5%"
                      stopColor="#312e81"
                      stopOpacity={0.18}
                    />
                    <stop
                      offset="95%"
                      stopColor="#312e81"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>

                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#78716c", fontSize: 12 }}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#78716c", fontSize: 12 }}
                  tickFormatter={(value) => `₹${value / 1000}k`}
                />

                <Tooltip
                  formatter={(value) => [
                    `₹${Number(value).toLocaleString("en-IN")}`,
                    "Sales",
                  ]}
                  contentStyle={{
                    borderRadius: "12px",
                    border: "1px solid #e7e5e4",
                    boxShadow: "0 8px 30px rgba(0,0,0,0.08)",
                  }}
                />

                <Area
                  type="monotone"
                  dataKey="sales"
                  stroke="#312e81"
                  strokeWidth={3}
                  fill="url(#salesGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Business Health */}
        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
          <div>
            <h2 className="font-semibold text-indigo-950">
              Business Health
            </h2>

            <p className="mt-1 text-sm text-stone-500">
              Overall business performance.
            </p>
          </div>

          <div className="mt-6 flex items-center justify-center">
            <div className="flex h-36 w-36 flex-col items-center justify-center rounded-full border-[12px] border-indigo-100">
              <span className="text-3xl font-bold text-indigo-950">82</span>
              <span className="text-xs font-medium text-stone-500">
                out of 100
              </span>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <HealthBar label="Inventory Health" value={78} />
            <HealthBar label="Buyer Activity" value={85} />
            <HealthBar label="Sales Performance" value={88} />
            <HealthBar label="Product Performance" value={77} />
          </div>
        </div>
      </div>

      {/* AI Insights */}
      <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-6">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-950 text-amber-400">
            <Sparkles className="h-5 w-5" />
          </div>

          <div>
            <h2 className="font-semibold text-indigo-950">
              AI Business Insights
            </h2>

            <p className="mt-1 text-sm text-stone-600">
              Smart observations from your business data.
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {insights.map((insight) => {
            const Icon = insight.icon;

            return (
              <div
                key={insight.title}
                className="flex items-start gap-3 rounded-xl border border-stone-200 bg-white p-4"
              >
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-indigo-900" />

                <p className="text-sm leading-relaxed text-stone-700">
                  {insight.title}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Top Products */}
      <div className="rounded-2xl border border-stone-200 bg-white shadow-sm">
        <div className="border-b border-stone-200 p-6">
          <h2 className="font-semibold text-indigo-950">Top Products</h2>

          <p className="mt-1 text-sm text-stone-500">
            Your best-performing products and current stock.
          </p>
        </div>

        <div className="divide-y divide-stone-100">
          {products.map((product) => (
            <div
              key={product.name}
              className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-stone-100">
                  <Package className="h-5 w-5 text-indigo-900" />
                </div>

                <div>
                  <p className="text-sm font-semibold text-indigo-950">
                    {product.name}
                  </p>

                  <p className="mt-1 text-xs text-stone-500">
                    {product.price}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-sm text-stone-600">
                  {product.stock} in stock
                </span>

                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                    product.status === "Low Stock"
                      ? "bg-amber-50 text-amber-700"
                      : "bg-emerald-50 text-emerald-700"
                  }`}
                >
                  {product.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI CTA */}
      <div className="overflow-hidden rounded-2xl bg-indigo-950 p-6 text-stone-50 shadow-sm sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 text-amber-400">
              <Sparkles className="h-5 w-5" />
              <span className="text-sm font-semibold">
                WeavePilot AI
              </span>
            </div>

            <h2 className="mt-3 text-xl font-semibold sm:text-2xl">
              Have a business question?
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-indigo-100">
              Ask WeavePilot AI for pricing advice, buyer suggestions,
              product ideas and more.
            </p>
          </div>

          <a
            href="/dashboard/ai-sales"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-semibold text-indigo-950 transition-colors hover:bg-amber-400"
          >
            <MessageCircleMore className="h-4 w-4" />
            Ask WeavePilot AI
          </a>
        </div>
      </div>
    </div>
  );
}

function HealthBar({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-xs">
        <span className="text-stone-600">{label}</span>
        <span className="font-semibold text-indigo-950">{value}%</span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-stone-100">
        <div
          className="h-full rounded-full bg-indigo-900"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}