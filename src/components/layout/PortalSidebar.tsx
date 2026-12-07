"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export type PortalSidebarItem =
  | "dashboard"
  | "new_evaluation"
  | "my_evaluations"
  | "guide"
  | "history"
  | "compare"
  | "reports"
  | "catalogue"
  | "learn"
  | "settings"
  | "none";

type UserProfile = {
  id: string;
  name: string;
  email: string;
  category: string;
  role: "USER" | "CAGS_ADMIN";
};

type PortalSidebarProps = {
  activeItem?: PortalSidebarItem;
  initialUser?: UserProfile | null;
};

export default function PortalSidebar({
  activeItem = "my_evaluations",
  initialUser = null,
}: PortalSidebarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<UserProfile | null>(initialUser);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    async function loadUser() {
      try {
        const res = await fetch("/api/auth/me");
        if (res.ok) {
          const data = await res.json();
          setUser(data.user);
        }
      } catch {
        // ignore
      }
    }
    loadUser();
  }, []);

  async function handleLogout() {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/login");
      router.refresh();
    } catch {
      router.push("/login");
    }
  }

  const userInitials = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "NP";

  const navItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      href: "/dashboard",
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
        </svg>
      ),
    },
    {
      id: "new_evaluation",
      label: "New Evaluation",
      href: "/evaluate/gemstone",
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
        </svg>
      ),
    },
    {
      id: "my_evaluations",
      label: "My Evaluations",
      href: "/evaluations",
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      id: "compare",
      label: "Compare Stones",
      href: "/compare",
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7" />
        </svg>
      ),
    },
    {
      id: "guide",
      label: "Gemstone Guide",
      href: "/guide",
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
    },
    {
      id: "settings",
      label: "Settings",
      href: "/settings",
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
  ];

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between gap-3 p-4">
      <div className="flex-1 min-h-0 overflow-y-auto pr-0.5">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="mb-5 flex items-center gap-3 px-2 py-3 border-b border-white/10"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E5C271]/30 bg-[#13233A] text-white">
            <svg className="h-4 w-4 text-[#E5C271]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 4h12l4 5-10 11L2 9l4-5z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M2 9h20" />
            </svg>
          </div>
          <div>
            <span className="font-display text-lg font-bold text-white leading-none block">
              Open 4Cs
            </span>
            <span className="text-[9px] font-semibold tracking-[0.2em] text-[#9AA6B8] uppercase block mt-1">
              Appraisal Studio
            </span>
          </div>
        </Link>

        <nav className="space-y-1">
          {navItems.map((item) => {
            const isActive = !pathname?.startsWith("/admin") && activeItem === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition ${
                  isActive
                    ? "bg-[#FAF8F4] text-[#0E1A2B] shadow-xs"
                    : "text-[#C5CEDB] hover:bg-white/8 hover:text-white"
                }`}
              >
                <span className={isActive ? "text-[#183B74]" : "text-[#8D99AC]"}>
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </Link>
            );
          })}

          {user?.role === "CAGS_ADMIN" && (
            <div className="pt-3 mt-3 border-t border-white/10 space-y-1">
              {[
                { label: "Gemstone Catalogue", href: "/admin/gemstones", aliases: [] },
                { label: "Reference Register", href: "/admin/reference-gemstones", aliases: ["/admin/market-references"] },
                { label: "Rules & Versions", href: "/admin/evaluation-rules", aliases: ["/admin/rule-versions", "/admin/approved-rules"] },
                { label: "Users & Access", href: "/admin/users", aliases: ["/admin/administrators"] },
                { label: "Organisation Settings", href: "/admin/settings", aliases: [] },
              ].map((adminItem) => {
                const isAdminActive =
                  pathname === adminItem.href ||
                  pathname?.startsWith(`${adminItem.href}/`) ||
                  adminItem.aliases.some((alias) => pathname === alias || pathname?.startsWith(`${alias}/`));

                return (
                  <Link
                    key={adminItem.href}
                    href={adminItem.href}
                    onClick={() => setMobileOpen(false)}
                    className={`w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                      isAdminActive
                        ? "bg-[#FAF8F4] text-[#0E1A2B] shadow-xs"
                        : "text-[#CBD2DE] hover:bg-white/8 hover:text-white"
                    }`}
                  >
                    <span className={isAdminActive ? "text-[#183B74]" : "text-[#E5C271]"}>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                      </svg>
                    </span>
                    <span>{adminItem.label}</span>
                  </Link>
                );
              })}
            </div>
          )}
        </nav>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#13233A] p-3 flex items-center justify-between gap-2">
        {user ? (
          <>
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-full bg-[#E5C271] text-[#0E1A2B] font-bold text-xs flex items-center justify-center shrink-0">
                {userInitials}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-white truncate">
                  {user.name}
                </p>
                <p className="text-[10px] text-[#9AA6B8] truncate">
                  {user.email}
                </p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="text-[#9AA6B8] hover:text-rose-300 p-1.5 rounded-lg transition cursor-pointer"
              title="Sign out"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                />
              </svg>
            </button>
          </>
        ) : (
          <div className="flex items-center justify-between gap-2 w-full">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-white truncate">Guest Visitor</p>
              <p className="text-[10px] text-[#9AA6B8] truncate">Public reference mode</p>
            </div>
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg bg-[#E5C271] hover:bg-[#DFB759] px-2.5 py-1 text-[11px] font-bold text-[#0E1A2B] transition shrink-0"
            >
              Sign In
            </Link>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 bg-[#0E1A2B] text-white flex-col flex-shrink-0 min-h-screen sticky top-0 h-screen border-r border-[#1F314A]">
        {sidebarContent}
      </aside>

      {/* Mobile Top Studio Bar (in normal flow above content so it never overlaps cards) */}
      <div className="md:hidden sticky top-0 z-30 flex items-center justify-between border-b border-[#1F314A] bg-[#0E1A2B] px-4 py-3 text-white w-full">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5C271]/35 bg-[#13233A]">
            <svg className="h-4 w-4 text-[#E5C271]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 4h12l4 5-10 11L2 9l4-5z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M2 9h20" />
            </svg>
          </div>
          <span className="font-display text-base font-bold text-white">Open 4Cs Studio</span>
        </Link>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Open portal navigation"
          className="flex items-center gap-2 rounded-lg border border-[#E5C271]/40 bg-[#13233A] px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
        >
          <span>{mobileOpen ? "Close" : "Menu"}</span>
        </button>
      </div>

      {mobileOpen && (
        <div
          className="md:hidden fixed inset-0 z-50 flex bg-[#0E1A2B]/60 backdrop-blur-xs"
          onClick={() => setMobileOpen(false)}
        >
          <aside
            className="w-64 bg-[#0E1A2B] text-white h-full border-r border-[#1F314A]"
            onClick={(e) => e.stopPropagation()}
          >
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
