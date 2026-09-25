"use client";

import { usePathname } from "next/navigation";
import {
  Menu,
  Bell,
  Mic,
  ChevronDown,
  Search,
} from "lucide-react";
import { NAV_ITEMS } from "./Sidebar";

type DashboardHeaderProps = {
  onMenuClick: () => void;
};

export default function DashboardHeader({
  onMenuClick,
}: DashboardHeaderProps) {
  const pathname = usePathname();

  const currentPage = NAV_ITEMS.find(
    (item) =>
      pathname === item.href ||
      (item.href !== "/dashboard" && pathname.startsWith(`${item.href}/`))
  );

  const title = currentPage?.label ?? "Overview";

  return (
    <header className="sticky top-0 z-20 border-b border-[#e8e4dc]/80 bg-[#f7f5f0]/90 backdrop-blur-xl">
      <div className="flex h-[76px] items-center justify-between px-4 sm:px-7 lg:px-9">

        {/* LEFT */}
        <div className="flex items-center gap-4">

          {/* Mobile menu */}
          <button
            onClick={onMenuClick}
            className="flex h-10 w-10 items-center justify-center rounded-xl text-[#68636e] transition-all hover:bg-white hover:text-[#292431] lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div>
            <p className="hidden text-[11px] font-semibold uppercase tracking-[0.16em] text-[#aaa4ae] sm:block">
              Workspace
            </p>

            <h1 className="mt-0.5 text-xl font-bold tracking-[-0.025em] text-[#292431] sm:text-[22px]">
              {title}
            </h1>
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-2 sm:gap-3">

          {/* Search */}
          <button
            className="hidden h-10 items-center gap-2 rounded-xl border border-[#e4dfd7] bg-white px-3.5 text-[#918b95] transition-all hover:border-[#d4cec5] hover:text-[#5b4bb7] md:flex"
            aria-label="Search"
          >
            <Search className="h-4 w-4" />

            <span className="text-xs font-medium">
              Search
            </span>

            <span className="ml-5 rounded-md bg-[#f1eee9] px-1.5 py-0.5 text-[9px] font-semibold text-[#aaa4ae]">
              ⌘ K
            </span>
          </button>

          {/* Voice AI */}
          <button
            className="group relative flex h-10 items-center gap-2 overflow-hidden rounded-xl bg-[#5b4bb7] px-3.5 text-white shadow-[0_5px_18px_rgba(91,75,183,0.20)] transition-all duration-200 hover:-translate-y-[1px] hover:bg-[#4f41a5] hover:shadow-[0_8px_24px_rgba(91,75,183,0.28)]"
            aria-label="Talk to WeavePilot AI"
          >
            <span className="absolute inset-0 bg-white/10 opacity-0 transition-opacity group-hover:opacity-100" />

            <span className="relative flex h-6 w-6 items-center justify-center rounded-lg bg-white/15">
              <Mic className="h-3.5 w-3.5" />
            </span>

            <span className="relative hidden text-xs font-semibold sm:block">
              Talk to AI
            </span>
          </button>

          {/* Notification */}
          <button
            className="relative flex h-10 w-10 items-center justify-center rounded-xl text-[#68636e] transition-all hover:bg-white hover:text-[#292431]"
            aria-label="Notifications"
          >
            <Bell className="h-[18px] w-[18px]" />

            <span className="absolute right-[9px] top-[8px] h-2 w-2 rounded-full border-2 border-[#f7f5f0] bg-[#e7a84b]" />
          </button>

          {/* Divider */}
          <div className="mx-1 hidden h-8 w-px bg-[#e4dfd7] sm:block" />

          {/* Profile */}
          <button className="group flex items-center gap-2.5 rounded-xl p-1.5 pr-2 transition-all hover:bg-white">

            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#211d2b] text-sm font-bold text-[#e7a84b] shadow-sm">
              M
            </div>

            <div className="hidden text-left leading-tight sm:block">
              <p className="text-[13px] font-semibold text-[#292431]">
                Meera
              </p>

              <p className="mt-0.5 text-[10px] text-[#918b95]">
                Artisan Business
              </p>
            </div>

            <ChevronDown className="hidden h-3.5 w-3.5 text-[#aaa4ae] transition-transform group-hover:translate-y-0.5 sm:block" />
          </button>
        </div>
      </div>
    </header>
  );
}