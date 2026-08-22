"use client";

import { useState } from "react";
import Sidebar from "./Sidebar";
import DashboardHeader from "./DashboardHeader";

type DashboardShellProps = {
  children: React.ReactNode;
};

// Reusable shell shared by every /dashboard/* page. Handles the
// sidebar + header layout and mobile menu state in one place, so
// individual pages only need to render their own content.
export default function DashboardShell({ children }: DashboardShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-stone-50">
      <Sidebar open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

      {/* lg:pl-64 leaves room for the fixed sidebar on desktop */}
      <div className="flex min-h-screen flex-col lg:pl-64">
        <DashboardHeader onMenuClick={() => setMobileMenuOpen(true)} />
        <main className="flex-1 px-4 py-6 sm:px-8 sm:py-8">{children}</main>
      </div>
    </div>
  );
}