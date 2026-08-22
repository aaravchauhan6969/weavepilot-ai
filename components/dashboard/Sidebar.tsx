"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Package, Bot, X, CircleDollarSign , FileText ,Users} from "lucide-react";

// Shared list of dashboard nav items. Exported so DashboardHeader can
// reuse it to look up the current page's title — one source of truth,
// no duplication between the sidebar and the header.
export const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/products", label: "Products & Inventory", icon: Package },
  { href: "/dashboard/ai-sales", label: "AI Business Assistant", icon: Bot },
  { label: "Smart Pricing", href: "/dashboard/pricing", icon: CircleDollarSign},
  {
  label: "Buyer Matching",
  href: "/dashboard/buyers",
  icon: Users,
},
{
  label: "AI Product Description",
  href: "/dashboard/descriptions",
  icon: FileText,
},
{
  label: "Quotations",
  href: "/dashboard/quotations",
  icon: FileText,
},
];

type SidebarProps = {
  // Whether the mobile drawer is open. Ignored on desktop (lg breakpoint
  // and up), where the sidebar is always visible.
  open: boolean;
  onClose: () => void;
};

export default function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Dark overlay behind the drawer on mobile. Clicking it closes the menu. */}
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-30 bg-stone-950/40 lg:hidden"
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 transform flex-col border-r border-stone-200 bg-white transition-transform duration-200 ease-in-out lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand */}
        <div className="flex items-center justify-between px-5 py-5">
          <div className="flex items-center gap-2.5">
            <WeaveMark className="h-7 w-7 text-indigo-900" />
            <span className="text-base font-semibold tracking-tight text-indigo-950">
              WeavePilot <span className="text-amber-600">AI</span>
            </span>
          </div>
          {/* Close button, mobile only */}
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-stone-500 hover:bg-stone-100 lg:hidden"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Nav links */}
        <nav className="flex-1 space-y-1 px-3 py-2">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                onClick={onClose}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-indigo-950 text-stone-50"
                    : "text-stone-600 hover:bg-stone-100 hover:text-indigo-950"
                }`}
              >
                <Icon
                  className={`h-4.5 w-4.5 ${isActive ? "text-amber-400" : "text-stone-400"}`}
                />
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Footer note */}
        <div className="border-t border-stone-200 px-5 py-4">
          <p className="text-xs text-stone-400">Handmade, powered by AI.</p>
        </div>
      </aside>
    </>
  );
}

// Same logomark used on the landing page, kept small and local here so
// this component has no external dependency on the marketing page.
function WeaveMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 3 L27 16 L16 29 L5 16 Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M16 3 V29 M5 16 H27" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}