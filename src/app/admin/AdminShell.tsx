"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import AdminSidebar from "./AdminSidebar";
import AdminFooter from "./AdminFooter";

type AdminShellProps = {
  children: React.ReactNode;
  user: {
    name: string;
    email: string;
  };
};

export default function AdminShell({ children, user }: AdminShellProps) {
  const pathname = usePathname();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#121824]">
      {/* Desktop Rail */}
      <div className="hidden lg:block">
        <AdminSidebar pathname={pathname} user={user} />
      </div>

      {/* Mobile Top Bar & Slide-over Rail */}
      <header className="lg:hidden sticky top-0 z-40 flex items-center justify-between border-b border-[#E4DDD1] bg-[#0E1A2B] px-4 py-3 text-white">
        <div className="flex items-center gap-2.5">
          <span className="font-display text-lg font-bold text-[#E5C271]">Open 4Cs</span>
          <span className="text-[10px] uppercase tracking-[0.16em] text-[#9AA6B8]">Administration</span>
        </div>
        <button
          type="button"
          onClick={() => setMobileNavOpen((open) => !open)}
          aria-label="Toggle admin navigation"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white"
        >
          {mobileNavOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </header>

      {mobileNavOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-[#0E1A2B]/60 backdrop-blur-xs"
          onClick={() => setMobileNavOpen(false)}
        >
          <div onClick={(e) => e.stopPropagation()}>
            <AdminSidebar pathname={pathname} user={user} />
          </div>
        </div>
      )}

      <div className="flex min-h-screen flex-col lg:pl-64">
        <main className="flex-1">{children}</main>
        <AdminFooter />
      </div>
    </div>
  );
}
