"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  Bot,
  X,
  CircleDollarSign,
  FileText,
  Users,
  Sparkles,
  BarChart3,
  WalletCards,
  ShoppingBag,
  TrendingUp,
} from "lucide-react";

export const NAV_ITEMS = [
  {
    href: "/dashboard",
    label: "Overview",
    icon: LayoutDashboard,
  },
  {
    href: "/dashboard/ai-sales",
    label: "AI Copilot",
    icon: Bot,
    ai: true,
  },
  {
    href: "/dashboard/products",
    label: "Products",
    icon: Package,
  },
  {
    href: "/dashboard/buyers",
    label: "Buyers",
    icon: Users,
  },
  {
    href: "/dashboard/quotations",
    label: "Quotations",
    icon: FileText,
  },
  {
    href: "/dashboard/pricing",
    label: "Smart Pricing",
    icon: CircleDollarSign,
  },
  {
    href: "/dashboard/descriptions",
    label: "Product Content",
    icon: FileText,
  },
  {
  href: "/dashboard/demand",
  label: "Demand Insights",
  icon: TrendingUp,
},
{
  href: "/dashboard/finance",
  label: "Finance & Health",
  icon: WalletCards,
},
];

type SidebarProps = {
  open: boolean;
  onClose: () => void;
};

export default function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-30 bg-black/30 backdrop-blur-sm lg:hidden"
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[270px] transform flex-col border-r border-[#e8e4dc] bg-[#fbfaf7] transition-transform duration-300 ease-out lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* ─────────────────────────────
            BRAND
        ───────────────────────────── */}

        <div className="flex items-center justify-between px-6 py-6">
          <Link
            href="/dashboard"
            onClick={onClose}
            className="group flex items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-[13px] bg-[#5b4bb7] shadow-[0_6px_18px_rgba(91,75,183,0.22)] transition-transform duration-200 group-hover:scale-105">
              <WeaveMark className="h-6 w-6 text-white" />
            </div>

            <div className="leading-none">
              <div className="text-[15px] font-bold tracking-[-0.02em] text-[#211d2b]">
                WeavePilot
              </div>

              <div className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8a8492]">
                AI Business Copilot
              </div>
            </div>
          </Link>

          {/* Mobile close */}
          <button
            onClick={onClose}
            className="rounded-xl p-2 text-[#8f8994] transition-colors hover:bg-[#eeeae4] hover:text-[#292431] lg:hidden"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* ─────────────────────────────
            AI COPILOT CTA
        ───────────────────────────── */}

        <div className="px-4 pb-5">
          <Link
            href="/dashboard/ai-sales"
            onClick={onClose}
            className="group relative block overflow-hidden rounded-2xl bg-[#211d2b] p-4 shadow-[0_10px_30px_rgba(33,29,43,0.12)] transition-all duration-200 hover:-translate-y-[1px] hover:shadow-[0_14px_35px_rgba(33,29,43,0.17)]"
          >
            {/* Decorative glow */}
            <div className="absolute -right-7 -top-7 h-24 w-24 rounded-full bg-[#7d6bd4]/30 blur-2xl" />

            <div className="relative flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#6d5bc7] text-white">
                <Sparkles className="h-4.5 w-4.5" />
              </div>

              <div>
                <div className="text-sm font-semibold text-white">
                  Ask WeavePilot
                </div>

                <p className="mt-1 text-[11px] leading-4 text-[#b9b4c1]">
                  Talk to your AI business copilot
                </p>
              </div>
            </div>

            <div className="relative mt-3 flex items-center gap-1.5 text-[10px] font-medium text-[#aaa3b4]">
              <Bot className="h-3.5 w-3.5" />
              Voice & text supported
            </div>
          </Link>
        </div>

        {/* ─────────────────────────────
            NAVIGATION
        ───────────────────────────── */}

        <nav className="flex-1 overflow-y-auto px-3 pb-5">
          <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#aaa4ae]">
            Workspace
          </p>

          <div className="space-y-1">
            {NAV_ITEMS.map(({ href, label, icon: Icon, ai }) => {
              const isActive =
                href === "/dashboard"
                  ? pathname === "/dashboard"
                  : pathname === href || pathname.startsWith(`${href}/`);

              return (
                <Link
                  key={href}
                  href={href}
                  onClick={onClose}
                  className={`group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium transition-all duration-150 ${
                    isActive
                      ? "bg-[#eeeaff] text-[#4c3da0]"
                      : "text-[#68636e] hover:bg-[#f0ede8] hover:text-[#292431]"
                  }`}
                >
                  {/* Active indicator */}
                  {isActive && (
                    <span className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-[#5b4bb7]" />
                  )}

                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                      isActive
                        ? "bg-white text-[#5b4bb7] shadow-sm"
                        : "text-[#96909a] group-hover:text-[#5b4bb7]"
                    }`}
                  >
                    <Icon className="h-[17px] w-[17px]" />
                  </span>

                  <span className="flex-1">{label}</span>

                  {ai && (
                    <span className="rounded-full bg-[#e5dfff] px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide text-[#5b4bb7]">
                      AI
                    </span>
                  )}
                </Link>
              );
            })}
          </div>

          {/* Coming soon / business section */}
          <div className="mt-7">
            <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#aaa4ae]">
              Business
            </p>

            <div className="space-y-1">
              <SidebarPlaceholder
                icon={ShoppingBag}
                label="Orders"
              />

              <SidebarPlaceholder
                icon={WalletCards}
                label="Finance"
              />

              <SidebarPlaceholder
                icon={BarChart3}
                label="Analytics"
              />
            </div>
          </div>
        </nav>

        {/* ─────────────────────────────
            BOTTOM
        ───────────────────────────── */}

        <div className="border-t border-[#e8e4dc] p-4">
          <div className="rounded-xl bg-[#f0ede8] px-3 py-3">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-white">
                <Sparkles className="h-3.5 w-3.5 text-[#5b4bb7]" />
              </div>

              <div>
                <p className="text-[11px] font-semibold text-[#3a3541]">
                  Built for artisans
                </p>
                <p className="text-[9px] text-[#918b95]">
                  Powered by AI
                </p>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

/* ─────────────────────────────────────
   PLACEHOLDER NAV ITEM
   ───────────────────────────────────── */

function SidebarPlaceholder({
  icon: Icon,
  label,
}: {
  icon: typeof ShoppingBag;
  label: string;
}) {
  return (
    <div className="flex cursor-default items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium text-[#aaa5ad]">
      <span className="flex h-8 w-8 items-center justify-center rounded-lg text-[#aaa5ad]">
        <Icon className="h-[17px] w-[17px]" />
      </span>

      <span>{label}</span>

      <span className="ml-auto rounded-full bg-[#e9e5df] px-1.5 py-0.5 text-[8px] font-semibold text-[#9b959e]">
        Soon
      </span>
    </div>
  );
}

/* ─────────────────────────────────────
   WEAVEPILOT LOGO
   ───────────────────────────────────── */

function WeaveMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 3 L27 16 L16 29 L5 16 Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      <path
        d="M16 3 V29 M5 16 H27"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  );
}