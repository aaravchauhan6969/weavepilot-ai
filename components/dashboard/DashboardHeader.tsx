"use client";

import { usePathname } from "next/navigation";
import { Menu, Bell } from "lucide-react";
import { NAV_ITEMS } from "./Sidebar";

type DashboardHeaderProps = {
  onMenuClick: () => void;
};

export default function DashboardHeader({ onMenuClick }: DashboardHeaderProps) {
  const pathname = usePathname();

  // Look up the current page's label from the shared nav list, so the
  // header title always matches the sidebar without repeating strings.
  const currentPage = NAV_ITEMS.find((item) => item.href === pathname);
  const title = currentPage?.label ?? "Dashboard";

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between border-b border-stone-200 bg-stone-50/90 px-4 py-4 backdrop-blur sm:px-8">
      <div className="flex items-center gap-3">
        {/* Mobile menu button, hidden on desktop where the sidebar is always visible */}
        <button
          onClick={onMenuClick}
          className="rounded-lg p-1.5 text-stone-600 hover:bg-stone-100 lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        <h1 className="text-lg font-semibold tracking-tight text-indigo-950 sm:text-xl">
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-4 sm:gap-5">
        <button
          className="relative rounded-full p-2 text-stone-500 hover:bg-stone-100"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-amber-500" />
        </button>

        {/* Simple profile area — no auth, just placeholder identity for now */}
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-950 text-sm font-semibold text-amber-400">
            M
          </div>
          <div className="hidden leading-tight sm:block">
            <p className="text-sm font-semibold text-indigo-950">Meera</p>
            <p className="text-xs text-stone-500">Artisan Business</p>
          </div>
        </div>
      </div>
    </header>
  );
}