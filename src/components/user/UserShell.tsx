"use client";
import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Gem, LayoutDashboard, Plus, History, BookOpen, ShieldCheck, LogOut, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface UserIdentity { id: string; name: string; email: string; category: string; role: string }
export default function UserShell({ user, children, currentPage }: { user: UserIdentity; children: ReactNode; currentPage?: string }) {
  const pathname = usePathname();
  const router = useRouter();
  async function handleLogout() {
    const response = await fetch("/api/auth/logout", { method: "POST" });
    if (response.ok) {
      router.replace("/login");
      router.refresh();
    }
  }
  const navigation = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/evaluate", label: "New Evaluation", icon: Plus },
    { href: "/dashboard?tab=evaluations", label: "My Evaluations", icon: FileText },
    { href: "/dashboard?tab=history", label: "Evaluation History", icon: History },
    { href: "/compare", label: "Compare Gemstones", icon: Gem },
    { href: "/reports", label: "Reports", icon: FileText },
    { href: "/catalogue", label: "Gemstone Catalogue", icon: BookOpen },
  ];
  return (
    <div className="flex min-h-screen bg-[#FAF8F4] text-[#121824]">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-[#1F314A] bg-[#0E1A2B] p-4 text-white lg:flex">
        <Link href="/dashboard" className="mb-6 flex items-center gap-3 px-2 pt-2 pb-4 border-b border-white/10">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E5C271]/30 bg-[#13233A]">
            <Gem className="size-4 text-[#E5C271]" />
          </div>
          <div>
            <strong className="font-display text-lg font-bold block leading-none">Open 4Cs</strong>
            <span className="text-[10px] uppercase tracking-[0.18em] text-[#9AA6B8]">Appraisal Studio</span>
          </div>
        </Link>
        <nav className="flex-1 space-y-1.5">
          {navigation.map((item) => {
            const active = (currentPage || (pathname.startsWith("/evaluations/") ? "/dashboard?tab=evaluations" : pathname)) === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition ${
                  active ? "bg-[#FAF8F4] text-[#0E1A2B]" : "text-[#C5CEDB] hover:bg-white/8 hover:text-white"
                }`}
              >
                <item.icon className={`size-4 ${active ? "text-[#183B74]" : "text-[#8D99AC]"}`} />
                {item.label}
              </Link>
            );
          })}
          {(user.role === "ADMIN" || user.role === "CAGS_ADMIN") && (
            <Link href="/admin/dashboard" className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-[#E5C271] hover:bg-white/8">
              <ShieldCheck className="size-4" />
              Administration
            </Link>
          )}
        </nav>
        <div className="border-t border-white/10 pt-4">
          <p className="truncate text-sm font-medium text-white">{user.name}</p>
          <p className="mt-0.5 truncate text-xs text-[#9AA6B8]">{user.email}</p>
          <Button variant="ghost" className="mt-3 text-[#C5CEDB] hover:bg-white/10 hover:text-white" onClick={handleLogout}>
            <LogOut className="mr-1.5 size-4" />Sign out
          </Button>
        </div>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="border-b border-[#E4DDD1] bg-white p-4 text-sm lg:hidden">
          <div className="flex items-center justify-between">
            <Link href="/dashboard" className="font-display text-lg font-bold text-[#0E1A2B]">Open 4Cs</Link>
            <Button variant="ghost" onClick={handleLogout}>Sign out</Button>
          </div>
          <nav aria-label="Account navigation" className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium text-[#5B6474]">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-[#0E1A2B]">{item.label}</Link>
            ))}
          </nav>
        </header>
        <main className="mx-auto max-w-7xl space-y-6 p-5 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
