"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  Columns2,
  Gem,
  LayoutDashboard,
  LogOut,
  Plus,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Star,
  UserCog,
  Users,
} from "lucide-react";

type AdminSidebarProps = {
  pathname: string;
  user: {
    name: string;
    email: string;
  };
};

const navigation = [
  {
    label: "Dashboard",
    href: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Gemstone Catalogue",
    href: "/admin/gemstones",
    icon: Gem,
  },
  {
    label: "Market Evidence",
    href: "/admin/reference-gemstones",
    icon: Star,
  },
  {
    label: "Rules & Versions",
    href: "/admin/evaluation-rules",
    icon: SlidersHorizontal,
  },
  {
    label: "Users & Access",
    href: "/admin/users",
    icon: Users,
  },
];

const evaluatorNavigation = [
  {
    label: "New Evaluation",
    href: "/evaluate/gemstone",
    icon: Plus,
  },
  {
    label: "My Evaluations",
    href: "/evaluations",
    icon: CheckCircle2,
  },
  {
    label: "Compare Stones",
    href: "/compare",
    icon: Columns2,
  },
  {
    label: "Gemstone Guide",
    href: "/guide",
    icon: BookOpen,
  },
  {
    label: "Personal Settings",
    href: "/settings",
    icon: UserCog,
  },
];

export default function AdminSidebar({ pathname, user }: AdminSidebarProps) {
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      const response = await fetch("/api/auth/logout", { method: "POST" });
      if (response.ok) {
        router.replace("/login");
        router.refresh();
      } else {
        setLoggingOut(false);
      }
    } catch {
      setLoggingOut(false);
    }
  }

  function isActive(href: string) {
    if (href === "/admin" || href === "/admin/dashboard") {
      return pathname === "/admin" || pathname === "/admin/dashboard";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  }

  const initials =
    user?.name
      ?.trim()
      ?.split(/\s+/)
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "AD";

  return (
    <aside className="fixed inset-y-0 left-0 z-30 w-64 bg-[#0E1A2B] text-[#E6E2D8] flex flex-col shrink-0 border-r border-[#1F314A] h-screen">
      {/* Brand Header */}
      <div className="p-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#13233A] border border-[#E5C271]/30 flex items-center justify-center text-[#E5C271]">
            <Gem className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h1 className="font-display text-lg font-bold text-white tracking-tight truncate leading-none">
              Open 4Cs
            </h1>
            <p className="text-[10px] uppercase tracking-[0.16em] text-[#9AA6B8] truncate mt-1">
              CAGS Administration
            </p>
          </div>
        </div>

        <div className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#16654B]/20 border border-[#34D399]/25 text-[11px] font-medium text-[#6EE7B7]">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Administrator Console</span>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {navigation.map((item) => {
          const active = isActive(item.href);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition ${
                active
                  ? "bg-[#FAF8F4] text-[#0E1A2B] shadow-xs"
                  : "text-[#B8C2D1] hover:text-white hover:bg-white/8"
              }`}
            >
              <Icon
                className={`w-4 h-4 shrink-0 ${
                  active ? "text-[#183B74]" : "text-[#8D99AC]"
                }`}
              />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}

        <div className="pt-3 mt-3 border-t border-white/10 space-y-1">
          {evaluatorNavigation.map((item) => {
            const active = isActive(item.href);
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold transition ${
                  active
                    ? "bg-[#FAF8F4] text-[#0E1A2B] shadow-xs"
                    : "text-[#B8C2D1] hover:text-white hover:bg-white/8"
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    active ? "text-[#183B74]" : "text-[#8D99AC]"
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Secondary Action: Organisation Settings */}
      <div className="px-3 pb-2 pt-2 border-t border-white/10">
        <Link
          href="/admin/settings"
          className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold transition ${
            isActive("/admin/settings")
              ? "bg-[#FAF8F4] text-[#0E1A2B]"
              : "text-[#B8C2D1] hover:text-white hover:bg-white/8"
          }`}
        >
          <Settings className="w-4 h-4 shrink-0" />
          <span className="truncate">Organisation Settings</span>
        </Link>
      </div>

      {/* User Footer Profile */}
      <div className="p-3 border-t border-white/10">
        <div className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-[#13233A] border border-white/10">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-full bg-[#E5C271] text-[#0E1A2B] font-bold text-xs flex items-center justify-center shrink-0">
              {initials}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-white truncate">
                {user.name || "CAGS Admin"}
              </p>
              <p className="text-[10px] text-[#9AA6B8] truncate">
                {user.email || "admin@cags.lk"}
              </p>
            </div>
          </div>

          <button
            type="button"
            title="Sign out"
            onClick={handleLogout}
            disabled={loggingOut}
            className="p-1.5 rounded-lg text-[#9AA6B8] hover:text-white hover:bg-white/10 transition cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
