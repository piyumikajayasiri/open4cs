"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { resolveAppBack } from "@/lib/app-navigation";

const HISTORY_KEY = "open4cs_app_navigation_history";

function hasDedicatedBackControl(pathname: string): boolean {
  return (
    pathname.startsWith("/evaluate") ||
    /^\/admin\/users\/[^/]+$/.test(pathname) ||
    /^\/admin\/gemstones\/[^/]+$/.test(pathname) ||
    pathname === "/admin/reference-gemstones/new" ||
    /^\/evaluations\/[^/]+\/history$/.test(pathname) ||
    /^\/reports\/[^/]+$/.test(pathname)
  );
}

function isAlwaysSidebarRoute(pathname: string): boolean {
  return (
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/admin") ||
    pathname.startsWith("/evaluations") ||
    pathname.startsWith("/compare") ||
    pathname.startsWith("/settings") ||
    pathname.startsWith("/history") ||
    pathname.startsWith("/reports") ||
    pathname.startsWith("/catalogue")
  );
}

type AppBackButtonProps = {
  inline?: boolean;
};

export default function AppBackButton({ inline = false }: AppBackButtonProps) {
  const pathname = usePathname();
  const router = useRouter();
  const historyRef = useRef<string[]>([]);
  const initializedRef = useRef(false);
  const [hasGuideSidebar, setHasGuideSidebar] = useState(false);

  const isGuideRoute = pathname.startsWith("/guide") || pathname.startsWith("/learn");

  useEffect(() => {
    if (inline || !isGuideRoute) return;
    let cancelled = false;
    fetch("/api/auth/me")
      .then((res) => {
        if (!cancelled) setHasGuideSidebar(res.ok);
      })
      .catch(() => {
        if (!cancelled) setHasGuideSidebar(false);
      });
    return () => {
      cancelled = true;
    };
  }, [inline, isGuideRoute, pathname]);

  useEffect(() => {
    let history = historyRef.current;

    if (!initializedRef.current) {
      initializedRef.current = true;
      const navigationEntry = performance.getEntriesByType("navigation")[0] as
        | PerformanceNavigationTiming
        | undefined;
      if (navigationEntry?.type !== "reload") history = [];
      else {
        try {
          const savedHistory: unknown = JSON.parse(sessionStorage.getItem(HISTORY_KEY) ?? "[]");
          if (Array.isArray(savedHistory)) {
            history = savedHistory.filter(
              (route): route is string =>
                typeof route === "string" && route.startsWith("/") && !route.startsWith("//") && !route.includes("\\"),
            );
          }
        } catch {
          history = [];
        }
      }
    }

    if (history.at(-1) !== pathname) {
      const priorIndex = history.lastIndexOf(pathname);
      history = priorIndex >= 0 ? history.slice(0, priorIndex + 1) : [...history, pathname];
    }

    historyRef.current = history.slice(-30);
    try {
      sessionStorage.setItem(HISTORY_KEY, JSON.stringify(historyRef.current));
    } catch {
      // The button still works with route fallbacks when storage is unavailable.
    }
  }, [pathname]);

  if (pathname === "/" || hasDedicatedBackControl(pathname)) return null;
  if (!inline && (isAlwaysSidebarRoute(pathname) || (isGuideRoute && hasGuideSidebar))) {
    return null;
  }

  function handleBack() {
    const { destination, remainingHistory } = resolveAppBack(historyRef.current, pathname);
    historyRef.current = remainingHistory;
    try {
      sessionStorage.setItem(HISTORY_KEY, JSON.stringify(remainingHistory));
    } catch {
      // Navigation falls back to the known parent route.
    }
    router.push(destination);
  }

  const button = (
    <button
      type="button"
      onClick={handleBack}
      className="inline-flex items-center gap-2 rounded-xl border border-[#D6CEC0] bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#3B4252] shadow-2xs transition hover:bg-[#F4F0E8] hover:text-[#0E1A2B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#183B74] cursor-pointer"
      aria-label="Go back to the previous page"
    >
      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
      <span>Back</span>
    </button>
  );

  if (inline) {
    return <div>{button}</div>;
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-4 pt-3 sm:px-6 lg:px-8">
      {button}
    </div>
  );
}
